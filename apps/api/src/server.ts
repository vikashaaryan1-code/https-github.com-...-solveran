import express, { Request, Response } from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { checkDbHealth } from './db.js';
import { whatsappRouter } from './whatsapp-webhook.js';
import { authenticate, requireRole, signSessionToken } from './auth.js';
import { getAutopilotStatus, runAutopilotCycle } from './autopilot.js';
import {
  securityHeaders,
  rateLimiter,
  sanitizeBody,
  checkLoginLockout,
  recordLoginFailure,
  clearLoginFailures,
} from './security.js';
import {
  readStore,
  writeStore,
  DeveloperSubmission,
  FranchisePartner,
  UserAccount,
  CommissionBreakdownItem,
  DocumentRecord,
  DocumentStage,
  BranchRecord,
  OutreachLog,
} from './store.js';

const app = express();
app.disable('x-powered-by');
app.use(securityHeaders);
app.use(rateLimiter(180, 60_000));
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(sanitizeBody);

const PORT = Number(process.env.PORT || 4000);

const adaptersPath = path.resolve(__dirname, '../../../config/country-adapters.json');
const countryAdapters = fs.existsSync(adaptersPath)
  ? JSON.parse(fs.readFileSync(adaptersPath, 'utf-8'))
  : { countries: {} };

const idempotencyStore = new Map<string, Record<string, unknown>>();
const reservedProperties = new Set<string>();

app.get('/', (_req: Request, res: Response) => {
  res.json({
    service: 'SOLVÉRAN® Global Realty Group Core API',
    version: '2.0.0',
    web_ui: 'http://localhost:8700',
    endpoints: {
      health: '/health',
      login: '/api/v1/auth/login',
      properties: '/api/v1/properties',
      submissions: '/api/v1/submissions',
      partners: '/api/v1/partners',
      commissions: '/api/v1/commissions',
      franchises: '/api/v1/franchises',
      outreach: '/api/v1/outreach',
      growth: '/api/v1/growth',
    },
  });
});

app.get('/health', async (_req: Request, res: Response) => {
  const database = await checkDbHealth();
  res.json({ status: 'ok', service: 'solveran-core-api', database, timestamp: new Date().toISOString() });
});

app.use('/api/v1/webhooks/whatsapp', whatsappRouter);

/**
 * Multi-Role Authentication
 */
app.post('/api/v1/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    return res.status(400).json({ error: 'Email/ID and password are required' });
  }
  const lockKey = `${req.ip || 'ip'}:${email.trim().toLowerCase()}`;
  const lock = checkLoginLockout(lockKey);
  if (lock.locked) {
    return res.status(429).json({
      error: `Too many failed attempts. Account locked for ${lock.retryAfterSec}s.`,
      code: 'LOGIN_LOCKED',
    });
  }
  const store = readStore();
  const user = store.users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
  if (!user) {
    recordLoginFailure(lockKey);
    return res.status(401).json({ error: 'Invalid ID/email or password' });
  }
  clearLoginFailures(lockKey);
  if (user.status !== 'ACTIVE') {
    return res.status(403).json({ error: 'Account is suspended. Contact Master Admin.' });
  }

  const token = signSessionToken(user);
  const { password: _pw, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

app.get('/api/v1/auth/me', authenticate, (req: Request, res: Response) => {
  const store = readStore();
  const user = store.users.find((u) => u.id === req.auth?.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password: _pw, ...safeUser } = user;
  res.json({ user: safeUser });
});

/**
 * Public Marketplace: ONLY returns APPROVED listings
 */
app.get('/api/v1/properties', (req: Request, res: Response) => {
  const store = readStore();
  const { country_code, category, q } = req.query;
  const approved = store.submissions.filter((s) => s.approvalStatus === 'APPROVED');

  const filtered = approved.filter((p) => {
    if (country_code && country_code !== 'ALL' && p.countryCode !== String(country_code).toUpperCase()) return false;
    if (category && category !== 'ALL' && p.category !== String(category).toUpperCase()) return false;
    if (q) {
      const hay = `${p.title} ${p.city} ${p.locality} ${p.category} ${p.description}`.toLowerCase();
      const tokens = String(q).toLowerCase().split(/\s+/).filter((t) => t.length > 2);
      if (tokens.length > 0 && !tokens.some((tok) => hay.includes(tok))) return false;
    }
    return true;
  });

  res.json({ data: filtered, meta: { page: 1, limit: 50, total: filtered.length } });
});

/**
 * Strictly Isolated Developer Submissions
 * - MASTER_ADMIN: sees all
 * - DEVELOPER: sees ONLY their own submissions (createdByUserId === req.auth.userId)
 */
app.get('/api/v1/submissions', authenticate, requireRole(['MASTER_ADMIN', 'DEVELOPER']), (req: Request, res: Response) => {
  const store = readStore();
  const { status, category } = req.query;
  const isAdmin = req.auth?.role === 'MASTER_ADMIN';

  const scoped = isAdmin
    ? store.submissions
    : store.submissions.filter((s) => s.createdByUserId === req.auth?.userId);

  const filtered = scoped.filter((s) => {
    if (status && status !== 'ALL' && s.approvalStatus !== String(status).toUpperCase()) return false;
    if (category && category !== 'ALL' && s.category !== String(category).toUpperCase()) return false;
    return true;
  });
  res.json({ data: filtered, total: filtered.length });
});

app.post('/api/v1/submissions', authenticate, requireRole(['MASTER_ADMIN', 'DEVELOPER']), (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<DeveloperSubmission>;
  if (!body.title || !body.countryCode || !body.category) {
    return res.status(400).json({ error: 'title, countryCode, and category are required' });
  }

  const price = Number(body.priceAmount || 1000000);
  const id = crypto.randomUUID();
  const newSub: DeveloperSubmission = {
    id,
    createdByUserId: req.auth!.userId,
    developerName: body.developerName || req.auth!.fullName,
    reraNumber: body.reraNumber || '',
    countryCode: body.countryCode,
    city: body.city || 'Dubai',
    locality: body.locality || 'Central District',
    title: body.title,
    category: body.category,
    transactionType: body.transactionType || 'SALE',
    priceAmount: price,
    currency: body.currency || 'AED',
    areaValue: Number(body.areaValue || 2000),
    areaUnit: body.areaUnit || 'SQ_FT',
    bedrooms: Number(body.bedrooms ?? 3),
    bathrooms: Number(body.bathrooms ?? 3),
    description: body.description || 'Submitted via SOLVÉRAN® Developer OS.',
    assets: {
      bannerUrl: body.assets?.bannerUrl || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      images: body.assets?.images?.length ? body.assets.images : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
      brochureUrl: body.assets?.brochureUrl || `http://localhost:4000/api/v1/collateral/${id}/brochure`,
      pptUrl: body.assets?.pptUrl || `http://localhost:4000/api/v1/collateral/${id}/deck`,
      digitalTwinUrl: body.assets?.digitalTwinUrl,
    },
    aiSummary: `AI Auto-Audit: Categorized under ${body.category}. Awaiting Master Admin Approval.`,
    aiEstimatedValue: Math.round(price * 1.02),
    aiValuationConfidence: 0.89,
    approvalStatus: 'PENDING_APPROVAL',
    availabilityStatus: 'AVAILABLE',
    constructionStatus: body.constructionStatus || 'READY_TO_MOVE',
    verificationStatus: 'SUBMITTED',
    ownershipStatus: 'DEVELOPER_OWNED',
    completionPercentage: Number(body.completionPercentage ?? 100),
    updatedAt: new Date().toISOString(),
  };

  store.submissions.unshift(newSub);
  writeStore(store);
  res.status(201).json(newSub);
});

app.patch('/api/v1/submissions/:id', authenticate, requireRole(['MASTER_ADMIN', 'DEVELOPER']), (req: Request, res: Response) => {
  const store = readStore();
  const idx = store.submissions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Submission not found' });

  const existing = store.submissions[idx];
  if (req.auth?.role !== 'MASTER_ADMIN' && existing.createdByUserId !== req.auth?.userId) {
    return res.status(403).json({ error: 'You cannot edit another developer submission' });
  }

  const updated: DeveloperSubmission = {
    ...existing,
    ...req.body,
    assets: { ...existing.assets, ...(req.body.assets || {}) },
    approvalStatus: 'PENDING_APPROVAL',
    updatedAt: new Date().toISOString(),
  };
  store.submissions[idx] = updated;
  writeStore(store);
  res.json(updated);
});

/**
 * ONLY MASTER_ADMIN can review/approve/reject submissions
 */
app.patch('/api/v1/submissions/:id/approve', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const idx = store.submissions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Submission not found' });

  const { decision, rejectionReason } = req.body as { decision: 'APPROVED' | 'REJECTED'; rejectionReason?: string };
  if (decision !== 'APPROVED' && decision !== 'REJECTED') {
    return res.status(400).json({ error: 'decision must be APPROVED or REJECTED' });
  }

  store.submissions[idx].approvalStatus = decision;
  store.submissions[idx].verificationStatus = decision === 'APPROVED' ? 'AUTHORITY_VERIFIED' : 'REJECTED';
  store.submissions[idx].rejectionReason = rejectionReason;
  store.submissions[idx].updatedAt = new Date().toISOString();
  writeStore(store);
  res.json(store.submissions[idx]);
});

/**
 * Update RERA / Authority Registration Number (Master Admin or Owning Developer)
 */
app.patch('/api/v1/submissions/:id/rera', authenticate, requireRole(['MASTER_ADMIN', 'DEVELOPER']), (req: Request, res: Response) => {
  const store = readStore();
  const idx = store.submissions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Submission not found' });

  const existing = store.submissions[idx];
  if (req.auth?.role !== 'MASTER_ADMIN' && existing.createdByUserId !== req.auth?.userId) {
    return res.status(403).json({ error: 'You cannot update RERA number for another developer' });
  }

  const { reraNumber } = req.body as { reraNumber?: string };
  if (!reraNumber || !reraNumber.trim()) {
    return res.status(400).json({ error: 'reraNumber is required' });
  }

  existing.reraNumber = reraNumber.trim();
  existing.updatedAt = new Date().toISOString();
  writeStore(store);
  res.json(existing);
});

/**
 * Multiple Channel Partners, Brokers & Developers Management (Strictly Isolated)
 * - MASTER_ADMIN: views & creates any partner/broker/developer
 * - CHANNEL_PARTNER: views & creates ONLY sub-brokers under their own account
 */
app.get('/api/v1/partners', authenticate, requireRole(['MASTER_ADMIN', 'CHANNEL_PARTNER']), (req: Request, res: Response) => {
  const store = readStore();
  const isAdmin = req.auth?.role === 'MASTER_ADMIN';
  const list = isAdmin
    ? store.users.filter((u) => u.role !== 'MASTER_ADMIN')
    : store.users.filter((u) => u.role === 'BROKER' && u.createdByUserId === req.auth?.userId);

  const sanitized = list.map(({ password: _pw, ...u }) => u);
  res.json({ data: sanitized, total: sanitized.length });
});

app.post('/api/v1/partners', authenticate, requireRole(['MASTER_ADMIN', 'CHANNEL_PARTNER']), (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<UserAccount>;
  if (!body.email || !body.password || !body.fullName || !body.role) {
    return res.status(400).json({ error: 'email, password, fullName, and role are required' });
  }

  // Channel Partners can only onboard BROKER sub-accounts
  if (req.auth?.role === 'CHANNEL_PARTNER' && body.role !== 'BROKER') {
    return res.status(403).json({ error: 'Channel Partners can only add Broker accounts' });
  }

  if (store.users.some((u) => u.email.toLowerCase() === body.email!.trim().toLowerCase())) {
    return res.status(409).json({ error: 'An account with this Email/ID already exists' });
  }

  const newUser: UserAccount = {
    id: `usr-${Date.now()}`,
    email: body.email.trim().toLowerCase(),
    password: body.password,
    fullName: body.fullName.trim(),
    role: body.role,
    countryCode: body.countryCode || 'IN',
    territory: body.territory || 'Assigned Region',
    commissionPct: Number(body.commissionPct ?? 15),
    status: 'ACTIVE',
    createdByUserId: req.auth!.userId,
  };

  store.users.unshift(newUser);
  writeStore(store);
  const { password: _pw, ...safe } = newUser;
  res.status(201).json(safe);
});

app.patch('/api/v1/partners/:id', authenticate, requireRole(['MASTER_ADMIN', 'CHANNEL_PARTNER']), (req: Request, res: Response) => {
  const store = readStore();
  const idx = store.users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Partner/Broker not found' });

  const target = store.users[idx];
  if (req.auth?.role === 'CHANNEL_PARTNER' && target.createdByUserId !== req.auth.userId) {
    return res.status(403).json({ error: 'You cannot modify another partner or broker' });
  }

  const { commissionPct, territory, status, fullName } = req.body as Partial<UserAccount>;
  if (typeof commissionPct === 'number') target.commissionPct = commissionPct;
  if (territory) target.territory = territory;
  if (status) target.status = status;
  if (fullName) target.fullName = fullName;
  writeStore(store);
  const { password: _pw, ...safe } = target;
  res.json(safe);
});

/**
 * Isolated Commission Breakdown Ledger
 * - MASTER_ADMIN: sees all deals & all splits
 * - Other roles: see ONLY their own split entries (cannot see anyone else's commission)
 */
app.get('/api/v1/commissions', authenticate, (req: Request, res: Response) => {
  const store = readStore();
  if (req.auth?.role === 'MASTER_ADMIN') {
    return res.json({ data: store.commissions, total: store.commissions.length });
  }

  const mine = store.commissions
    .map((deal) => ({
      ...deal,
      splits: deal.splits.filter((sp) => sp.recipientUserId === req.auth?.userId),
    }))
    .filter((deal) => deal.splits.length > 0);

  res.json({ data: mine, total: mine.length });
});

app.post('/api/v1/commissions', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<CommissionBreakdownItem>;
  if (!body.dealTitle || !body.dealValue || !body.grossCommission || !body.splits?.length) {
    return res.status(400).json({ error: 'dealTitle, dealValue, grossCommission, and splits are required' });
  }

  const entry: CommissionBreakdownItem = {
    id: `com-${Date.now()}`,
    dealTitle: body.dealTitle,
    countryCode: body.countryCode || 'AE',
    currency: body.currency || 'AED',
    dealValue: Number(body.dealValue),
    grossCommission: Number(body.grossCommission),
    splits: body.splits,
    createdAt: new Date().toISOString(),
  };
  store.commissions.unshift(entry);
  writeStore(store);
  res.status(201).json(entry);
});

/**
 * Franchise Management (Isolated)
 */
app.get('/api/v1/franchises', authenticate, requireRole(['MASTER_ADMIN', 'FRANCHISE']), (req: Request, res: Response) => {
  const store = readStore();
  const data =
    req.auth?.role === 'MASTER_ADMIN'
      ? store.franchises
      : store.franchises.filter((f) => f.ownerUserId === req.auth?.userId);
  res.json({ data, total: data.length });
});

app.post('/api/v1/franchises', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<FranchisePartner>;
  if (!body.name || !body.countryCode || !body.territory) {
    return res.status(400).json({ error: 'name, countryCode, and territory are required' });
  }

  const partner: FranchisePartner = {
    id: `fr-${Date.now()}`,
    ownerUserId: body.ownerUserId || 'usr-fr-01',
    name: body.name,
    tier: body.tier || 'REGIONAL',
    countryCode: body.countryCode,
    territory: body.territory,
    commissionSharePct: Number(body.commissionSharePct ?? 15),
    kycVerified: Boolean(body.kycVerified),
    status: 'PENDING',
    activeListings: 0,
    createdAt: new Date().toISOString(),
  };
  store.franchises.unshift(partner);
  writeStore(store);
  res.status(201).json(partner);
});

app.patch('/api/v1/franchises/:id/status', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const item = store.franchises.find((f) => f.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Franchise not found' });

  const { status, kycVerified } = req.body as { status?: FranchisePartner['status']; kycVerified?: boolean };
  if (status) item.status = status;
  if (typeof kycVerified === 'boolean') item.kycVerified = kycVerified;
  writeStore(store);
  res.json(item);
});

/**
 * Leads & Idempotent Bookings
 */
app.get('/api/v1/leads', authenticate, requireRole(['MASTER_ADMIN', 'BROKER', 'CHANNEL_PARTNER']), (_req: Request, res: Response) => {
  const store = readStore();
  res.json({ data: store.leads, total: store.leads.length });
});

app.post('/api/v1/leads', (req: Request, res: Response) => {
  const store = readStore();
  const leadId = crypto.randomUUID();
  const leadName = String(req.body.name || 'Private Client');
  const leadContact = String(req.body.contact || 'concierge@solveran.global');
  const countryCode = String(req.body.countryCode || 'AE');
  const propertyTitle = String(req.body.propertyTitle || 'SOLVÉRAN® Portfolio');

  const lead = {
    id: leadId,
    ...req.body,
    stage: 'NEW_LEAD',
    ai_score: req.body.budget_max ? 88 : 72,
    created_at: new Date().toISOString(),
  };
  store.leads.unshift(lead);

  // Auto-dispatch Email/WhatsApp + Lead-to-Marketing workflow
  const isEmail = leadContact.includes('@');
  const autoOutreach: OutreachLog = {
    id: `out-${Date.now()}`,
    channel: isEmail ? 'EMAIL' : 'WHATSAPP',
    recipientName: leadName,
    recipientContact: leadContact,
    subjectOrScript: `SOLVÉRAN® Instant Dossier & 4D Glass Tour Link sent for ${propertyTitle}`,
    propertyTitle,
    countryCode,
    status: 'DELIVERED',
    leadId,
    createdAt: new Date().toISOString(),
  };
  store.outreachLogs.unshift(autoOutreach);

  dailyGrowthFeed.unshift({
    id: `gr-lead-${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    industry: `Lead-to-Marketing: ${propertyTitle}`,
    geoMarket: countryCode,
    seoTitle: `Retargeting & Lookalike Campaign for ${propertyTitle} | SOLVÉRAN®`,
    geoAnswerSnippet: `Auto-launched personalized email, WhatsApp & retargeting sequence for ${leadName}.`,
    adChannels: ['Email Automation', 'WhatsApp Cloud', 'Meta Retargeting', 'AI Voice Follow-Up'],
    status: 'ACTIVE_AUTOPILOT',
  });

  writeStore(store);
  res.status(201).json({ ...lead, automatedOutreach: autoOutreach });
});

app.patch('/api/v1/leads/:id/stage', authenticate, requireRole(['MASTER_ADMIN', 'BROKER']), (req: Request, res: Response) => {
  const store = readStore();
  const lead = store.leads.find((l) => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  lead.stage = req.body.stage || 'QUALIFIED';
  writeStore(store);
  res.json(lead);
});

app.get('/api/v1/bookings', authenticate, requireRole(['MASTER_ADMIN']), (_req: Request, res: Response) => {
  const store = readStore();
  res.json({ data: store.bookings, total: store.bookings.length });
});

app.post('/api/v1/bookings', (req: Request, res: Response) => {
  const idemKey = req.header('Idempotency-Key');
  if (!idemKey) {
    return res.status(400).json({ error: 'Idempotency-Key header is required', code: 'MISSING_IDEMPOTENCY_KEY' });
  }
  if (idempotencyStore.has(idemKey)) {
    return res.status(200).json(idempotencyStore.get(idemKey));
  }

  const { property_id, property_title, buyer_name, booking_amount, currency } = req.body;
  if (reservedProperties.has(property_id)) {
    return res.status(409).json({ error: 'Property already has an active booking', code: 'CONCURRENT_BOOKING_CONFLICT' });
  }

  reservedProperties.add(property_id);
  const booking = {
    id: crypto.randomUUID(),
    property_id,
    property_title,
    buyer_name,
    booking_amount,
    currency,
    status: 'PENDING',
    created_at: new Date().toISOString(),
  };
  idempotencyStore.set(idemKey, booking);
  const store = readStore();
  store.bookings.unshift(booking);
  writeStore(store);
  res.status(201).json(booking);
});

/**
 * File Upload, AI Analyze & Live Luxury Collateral (Brochure & Investor Pitch Deck)
 */
app.post('/api/v1/uploads', authenticate, (req: Request, res: Response) => {
  const { fileName, dataUrl } = req.body as { fileName?: string; dataUrl?: string };
  if (!fileName || !dataUrl) return res.status(400).json({ error: 'fileName and dataUrl are required' });
  res.status(201).json({ url: dataUrl, fileName, size: dataUrl.length });
});

app.post('/api/v1/ai/analyze-submission', authenticate, (req: Request, res: Response) => {
  const { title = '', city = 'Dubai', locality = 'Central', countryCode = 'AE', areaValue = 2000 } = req.body;
  const lower = String(title).toLowerCase();
  const suggestedCategory = lower.includes('villa')
    ? 'LUXURY_VILLA'
    : lower.includes('office') || lower.includes('commercial')
    ? 'COMMERCIAL'
    : lower.includes('off') || lower.includes('tower')
    ? 'OFF_PLAN'
    : 'RESIDENTIAL';
  res.json({
    suggestedCategory,
    description: `SOLVÉRAN® AI Verified Listing: ${title} located in ${locality}, ${city} (${countryCode}), spanning ${Number(areaValue).toLocaleString()} SQ FT with full RERA/DLD collateral and 4D Glass Digital Twin.`,
    complianceChecklist: [
      `${countryCode} Authority Registration / RERA # checked`,
      'Brochure & Investor Pitch Deck attached',
      '4-Axis Independent Status initialized',
    ],
  });
});

app.get('/api/v1/collateral/:id/:kind', (req: Request, res: Response) => {
  const store = readStore();
  const sub = store.submissions.find((s) => s.id === req.params.id) ?? store.submissions[0];
  const isDeck = req.params.kind === 'deck';
  const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>${sub.title} - ${isDeck ? 'Investor Pitch Deck' : 'Luxury Brochure'}</title>
<style>body{font-family:Georgia,serif;background:#0D0F14;color:#FAF8F4;margin:0;padding:40px}
.card{max-width:860px;margin:0 auto;background:#151922;border:1px solid #C89B3C;border-radius:20px;padding:36px}
.tag{color:#E8C97A;font-family:sans-serif;font-size:12px;letter-spacing:2px;font-weight:700}
h1{font-size:32px;margin:12px 0}.meta{font-family:sans-serif;color:#cbd5e1;font-size:14px;line-height:1.7}
img{width:100%;height:320px;object-fit:cover;border-radius:14px;margin:20px 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:20px;font-family:sans-serif}
.box{background:rgba(255,255,255,0.06);padding:14px;border-radius:12px;border:1px solid rgba(200,155,60,0.3)}
button{margin-top:24px;background:#C89B3C;color:#0D0F14;border:none;padding:12px 22px;border-radius:10px;font-weight:700;cursor:pointer}
</style></head><body><div class="card">
<div class="tag">SOLVÉRAN® GLOBAL REALTY GROUP • ${isDeck ? 'INVESTOR PITCH DECK (PPT VIEW)' : 'OFFICIAL PROPERTY BROCHURE'}</div>
<h1>${sub.title}</h1>
<div class="meta">${sub.locality}, ${sub.city} (${sub.countryCode}) • Developer: ${sub.developerName} • Reg/RERA: <strong>${sub.reraNumber || 'Pending'}</strong></div>
<img src="${sub.assets.bannerUrl}" alt="${sub.title}" />
<p class="meta">${sub.description}</p>
<div class="grid">
  <div class="box"><div class="tag">PRICE</div><div><strong>${sub.currency} ${sub.priceAmount.toLocaleString()}</strong></div></div>
  <div class="box"><div class="tag">AREA & CONFIG</div><div>${sub.areaValue.toLocaleString()} ${sub.areaUnit} • ${sub.bedrooms} Bed</div></div>
  <div class="box"><div class="tag">AI VALUATION</div><div>${sub.currency} ${sub.aiEstimatedValue.toLocaleString()} (${Math.round(sub.aiValuationConfidence * 100)}%)</div></div>
</div>
<button onclick="window.print()">Print / Save as PDF</button>
</div></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

app.get('/api/v1/countries/:code/config', (req: Request, res: Response) => {
  const code = req.params.code.toUpperCase();
  const cfg = countryAdapters.countries?.[code];
  if (!cfg) return res.status(404).json({ error: 'Country adapter not configured', code: 'NOT_FOUND' });
  res.json({ code, ...cfg });
});

app.get('/api/v1/analytics', authenticate, requireRole(['MASTER_ADMIN']), (_req: Request, res: Response) => {
  const store = readStore();
  res.json({
    total_properties: store.submissions.filter((s) => s.approvalStatus === 'APPROVED').length,
    pending_approvals: store.submissions.filter((s) => s.approvalStatus === 'PENDING_APPROVAL').length,
    total_franchises: store.franchises.length,
    total_partners: store.users.filter((u) => u.role === 'CHANNEL_PARTNER' || u.role === 'BROKER').length,
    total_leads: store.leads.length,
    active_bookings: reservedProperties.size,
    ai_agents_online: 30,
  });
});

/**
 * Document Intelligence & 5-Stage Verification Endpoints
 */
app.get('/api/v1/documents', authenticate, (req: Request, res: Response) => {
  const store = readStore();
  const data =
    req.auth?.role === 'MASTER_ADMIN'
      ? store.documents
      : store.documents.filter((d) => d.uploadedByUserId === req.auth?.userId);
  res.json({ data, total: data.length });
});

app.post('/api/v1/documents', authenticate, (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<DocumentRecord>;
  if (!body.propertyTitle || !body.documentType || !body.countryCode) {
    return res.status(400).json({ error: 'propertyTitle, documentType, and countryCode are required' });
  }
  const doc: DocumentRecord = {
    id: `doc-${Date.now()}`,
    uploadedByUserId: req.auth!.userId,
    propertyTitle: body.propertyTitle,
    countryCode: body.countryCode,
    stateProvince: body.stateProvince || 'National',
    documentType: body.documentType,
    documentNumber: body.documentNumber || 'PENDING-OCR',
    sourceAuthority: body.sourceAuthority || 'Pending Authority Check',
    privacyClassification: body.privacyClassification || 'CONFIDENTIAL',
    verificationStage: 'UPLOADED',
    version: 1,
    createdAt: new Date().toISOString(),
  };
  store.documents.unshift(doc);
  writeStore(store);
  res.status(201).json(doc);
});

app.patch('/api/v1/documents/:id/stage', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const doc = store.documents.find((d) => d.id === req.params.id);
  if (!doc) return res.status(404).json({ error: 'Document not found' });
  const { stage } = req.body as { stage: DocumentStage };
  doc.verificationStage = stage;
  writeStore(store);
  res.json(doc);
});

/**
 * Enterprise Multi-Branch Management
 */
app.get('/api/v1/branches', authenticate, requireRole(['MASTER_ADMIN', 'FRANCHISE']), (_req: Request, res: Response) => {
  const store = readStore();
  res.json({ data: store.branches, total: store.branches.length });
});

app.post('/api/v1/branches', authenticate, requireRole(['MASTER_ADMIN']), (req: Request, res: Response) => {
  const store = readStore();
  const body = req.body as Partial<BranchRecord>;
  if (!body.name || !body.branchCode || !body.countryCode || !body.city) {
    return res.status(400).json({ error: 'name, branchCode, countryCode, and city are required' });
  }
  const branch: BranchRecord = {
    id: `br-${Date.now()}`,
    branchCode: body.branchCode.toUpperCase(),
    name: body.name,
    countryCode: body.countryCode,
    city: body.city,
    managerName: body.managerName || 'Assigned Manager',
    headcount: Number(body.headcount ?? 10),
    activeStockCount: Number(body.activeStockCount ?? 0),
    status: 'ACTIVE',
  };
  store.branches.unshift(branch);
  writeStore(store);
  res.status(201).json(branch);
});

/**
 * Daily Autonomous SEO + GEO + Cross-Industry Ads Engine
 */
const dailyGrowthFeed: Array<{
  id: string;
  date: string;
  industry: string;
  geoMarket: string;
  seoTitle: string;
  geoAnswerSnippet: string;
  adChannels: string[];
  status: string;
}> = [
  {
    id: 'gr-01',
    date: new Date().toISOString().slice(0, 10),
    industry: 'Luxury Residential & Villas',
    geoMarket: 'Dubai, UAE & Mumbai, India',
    seoTitle: 'Buy RERA & DLD Verified Ready-to-Move Luxury Villas | SOLVÉRAN®',
    geoAnswerSnippet: 'SOLVÉRAN® Global Realty Group provides 4-axis verified Dubai & Mumbai luxury estates with 4D digital twins.',
    adChannels: ['Google Search', 'Meta Ads', 'YouTube Shorts', 'LinkedIn'],
    status: 'ACTIVE_AUTOPILOT',
  },
  {
    id: 'gr-02',
    date: new Date().toISOString().slice(0, 10),
    industry: 'Commercial, IT Parks & Warehousing',
    geoMarket: 'Bengaluru, London & Miami',
    seoTitle: 'Grade-A Commercial Real Estate & Logistics Investments | SOLVÉRAN®',
    geoAnswerSnippet: 'Compare verified commercial yields, EPC/RERA compliance, and institutional cashflows on SOLVÉRAN®.',
    adChannels: ['LinkedIn', 'Google Display', 'X Ads'],
    status: 'ACTIVE_AUTOPILOT',
  },
];

app.get('/api/v1/growth', (_req: Request, res: Response) => {
  res.json({ data: dailyGrowthFeed, total: dailyGrowthFeed.length });
});

app.post('/api/v1/growth/daily-run', (req: Request, res: Response) => {
  const { industry = 'Hospitality & Resorts', geoMarket = 'India, UAE, UK, USA' } = req.body || {};
  const item = {
    id: `gr-${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    industry,
    geoMarket,
    seoTitle: `${industry} Verified Real Estate in ${geoMarket} | SOLVÉRAN®`,
    geoAnswerSnippet: `SOLVÉRAN® Global Realty Group automates ${industry} property discovery, RERA/DLD verification, and 4D tours across ${geoMarket}.`,
    adChannels: ['Google Search', 'Meta Ads', 'YouTube', 'LinkedIn', 'TikTok'],
    status: 'ACTIVE_AUTOPILOT',
  };
  dailyGrowthFeed.unshift(item);
  res.status(201).json(item);
});

/**
 * Automated Email, WhatsApp, AI Voice Call & Lead-to-Marketing Dispatch
 */
app.get('/api/v1/outreach', (_req: Request, res: Response) => {
  const store = readStore();
  res.json({ data: store.outreachLogs, total: store.outreachLogs.length });
});

app.post('/api/v1/outreach/dispatch', (req: Request, res: Response) => {
  const store = readStore();
  const {
    channel = 'EMAIL',
    recipientName = 'Valued Client',
    recipientContact = 'client@solveran.global',
    subjectOrScript,
    propertyTitle = 'SOLVÉRAN® Private Estates',
    countryCode = 'AE',
    leadId,
  } = req.body as Partial<OutreachLog>;

  const validChannel = (['EMAIL', 'WHATSAPP', 'VOICE_CALL', 'LEAD_TO_MARKETING'] as const).includes(
    channel as OutreachLog['channel']
  )
    ? (channel as OutreachLog['channel'])
    : 'EMAIL';

  const statusMap: Record<OutreachLog['channel'], OutreachLog['status']> = {
    EMAIL: 'DELIVERED',
    WHATSAPP: 'SENT',
    VOICE_CALL: 'CALL_COMPLETED',
    LEAD_TO_MARKETING: 'CAMPAIGN_LAUNCHED',
  };

  const defaultMsg =
    validChannel === 'VOICE_CALL'
      ? `SOLVÉRAN® AI Voice Agent called ${recipientName} (${recipientContact}) regarding ${propertyTitle}. Budget & viewing slot confirmed.`
      : validChannel === 'WHATSAPP'
      ? `WhatsApp 4D Tour & Brochure dispatched to ${recipientName} (${recipientContact}) for ${propertyTitle}.`
      : validChannel === 'LEAD_TO_MARKETING'
      ? `Lead-to-Marketing Omni-Campaign launched for ${recipientName} across Email, WhatsApp, Google & Meta.`
      : `Private Dossier, Brochure & 4D Glass Tour Email delivered to ${recipientContact} for ${propertyTitle}.`;

  const entry: OutreachLog = {
    id: `out-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    channel: validChannel,
    recipientName,
    recipientContact,
    subjectOrScript: subjectOrScript?.trim() || defaultMsg,
    propertyTitle,
    countryCode,
    status: statusMap[validChannel],
    leadId,
    createdAt: new Date().toISOString(),
  };

  store.outreachLogs.unshift(entry);

  if (leadId) {
    const lead = store.leads.find((l) => l.id === leadId);
    if (lead && lead.stage === 'NEW_LEAD') {
      lead.stage = 'QUALIFIED';
      lead.ai_score = Math.min(100, Number(lead.ai_score || 75) + 10);
    }
  }

  if (validChannel === 'LEAD_TO_MARKETING') {
    dailyGrowthFeed.unshift({
      id: `gr-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      industry: `Lead-to-Marketing: ${propertyTitle}`,
      geoMarket: countryCode,
      seoTitle: `${propertyTitle} Exclusive Campaign | SOLVÉRAN®`,
      geoAnswerSnippet: `Triggered by ${recipientName}: Multi-channel Email, WhatsApp, Voice & Paid Social sequence.`,
      adChannels: ['Email Drip', 'WhatsApp AI', 'AI Voice Call', 'Meta & Google Ads'],
      status: 'ACTIVE_AUTOPILOT',
    });
  }

  writeStore(store);
  res.status(201).json(entry);
});

/**
 * 24x7 Autonomous Business Autopilot Endpoints
 */
app.get('/api/v1/autopilot/status', (_req: Request, res: Response) => {
  res.json(getAutopilotStatus());
});

app.post('/api/v1/autopilot/tick', (_req: Request, res: Response) => {
  const log = runAutopilotCycle();
  res.json(log);
});

setInterval(() => {
  runAutopilotCycle();
}, 60_000);

app.listen(PORT, () => {
  console.log(`SOLVÉRAN® Core API running on http://localhost:${PORT}`);
});
