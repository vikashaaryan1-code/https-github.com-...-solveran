import { MOCK_PROPERTIES } from '@/data/mockProperties';
import { getSession, type UserRole } from '@/lib/auth';

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
export const AI_BASE = process.env.NEXT_PUBLIC_AI_URL || 'http://localhost:8000';

export type PropertyCategory = 'RESIDENTIAL' | 'LUXURY_VILLA' | 'OFF_PLAN' | 'COMMERCIAL' | 'PLOTS_LAND';
export type ApprovalStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';

function authHeaders(): Record<string, string> {
  const session = getSession();
  return session?.token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${session.token}` }
    : { 'Content-Type': 'application/json' };
}

async function fetchWithTimeout(url: string, init?: RequestInit, timeoutMs = 1500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export interface SubmissionDTO {
  id: string;
  createdByUserId?: string;
  developerName: string;
  reraNumber?: string;
  franchiseId?: string;
  franchiseName?: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  city: string;
  locality: string;
  title: string;
  category: PropertyCategory;
  transactionType: 'SALE' | 'RENT' | 'OFF_PLAN' | 'AUCTION';
  priceAmount: number;
  currency: 'INR' | 'AED' | 'GBP' | 'USD';
  areaValue: number;
  areaUnit: 'SQ_FT' | 'SQ_M';
  bedrooms: number;
  bathrooms: number;
  description: string;
  assets: {
    bannerUrl: string;
    images: string[];
    brochureUrl: string;
    pptUrl: string;
    digitalTwinUrl?: string;
  };
  aiSummary: string;
  aiEstimatedValue: number;
  aiValuationConfidence: number;
  approvalStatus: ApprovalStatus;
  rejectionReason?: string;
  availabilityStatus: string;
  constructionStatus: string;
  verificationStatus: string;
  ownershipStatus: string;
  completionPercentage: number;
  updatedAt: string;
}

export interface PartnerUserDTO {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  territory: string;
  commissionPct: number;
  status: 'ACTIVE' | 'SUSPENDED';
  createdByUserId?: string;
}

export interface CommissionDealDTO {
  id: string;
  dealTitle: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  currency: 'INR' | 'AED' | 'GBP' | 'USD';
  dealValue: number;
  grossCommission: number;
  splits: Array<{
    recipientUserId: string;
    recipientName: string;
    recipientRole: UserRole;
    sharePct: number;
    amount: number;
    payoutStatus: 'PENDING' | 'APPROVED' | 'PAID';
  }>;
  createdAt: string;
}

export interface FranchiseDTO {
  id: string;
  name: string;
  tier: 'COUNTRY_MASTER' | 'REGIONAL' | 'CITY_AREA' | 'AGENCY';
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  territory: string;
  commissionSharePct: number;
  kycVerified: boolean;
  status: 'ACTIVE' | 'PENDING' | 'SUSPENDED';
  activeListings: number;
  createdAt: string;
}

export interface LeadDTO {
  id: string;
  name: string;
  contact: string;
  countryCode: string;
  propertyId?: string;
  propertyTitle?: string;
  budget_max?: number;
  ai_score: number;
  stage: 'NEW_LEAD' | 'QUALIFIED' | 'SITE_VISIT_SCHEDULED' | 'OFFER_SUBMITTED' | 'CLOSED_WON';
  notes?: string;
  created_at: string;
}

export interface BookingDTO {
  id: string;
  property_id: string;
  property_title?: string;
  buyer_name?: string;
  booking_amount: number;
  currency: string;
  status: string;
  created_at: string;
}

export const FALLBACK_SUBMISSIONS: SubmissionDTO[] = MOCK_PROPERTIES.map((p) => ({
  id: p.id,
  developerName: 'Verified Partner Developer',
  reraNumber: p.localPropertyId,
  countryCode: p.countryCode,
  city: p.city,
  locality: p.locality,
  title: p.title,
  category: p.isOffPlan ? 'OFF_PLAN' : p.propertyType === 'VILLA' ? 'LUXURY_VILLA' : 'RESIDENTIAL',
  transactionType: p.transactionType,
  priceAmount: p.priceAmount,
  currency: p.currency,
  areaValue: p.areaValue,
  areaUnit: p.areaUnit,
  bedrooms: p.bedrooms,
  bathrooms: p.bathrooms,
  description: `${p.bedrooms} Bed • ${p.areaValue} ${p.areaUnit} in ${p.locality}, ${p.city}.`,
  assets: {
    bannerUrl: p.imageUrl,
    images: [p.imageUrl],
    brochureUrl: `${API_BASE}/collateral/${p.id}/brochure`,
    pptUrl: `${API_BASE}/collateral/${p.id}/deck`,
    digitalTwinUrl: p.hasDigitalTwin ? `${API_BASE}/collateral/${p.id}/deck` : undefined,
  },
  aiSummary: p.authorityBadgeLabel,
  aiEstimatedValue: p.aiEstimatedValue,
  aiValuationConfidence: p.aiValuationConfidence,
  approvalStatus: 'APPROVED',
  availabilityStatus: p.availabilityStatus,
  constructionStatus: p.constructionStatus,
  verificationStatus: p.verificationStatus,
  ownershipStatus: p.ownershipStatus,
  completionPercentage: p.completionPercentage,
  updatedAt: p.lastStatusConfirmedAt,
}));

export async function fetchApprovedProperties(params?: {
  country?: string;
  category?: string;
  q?: string;
}): Promise<{ items: SubmissionDTO[]; live: boolean }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const sp = new URLSearchParams();
    if (params?.country && params.country !== 'ALL') sp.set('country_code', params.country);
    if (params?.category && params.category !== 'ALL') sp.set('category', params.category);
    if (params?.q) sp.set('q', params.q);
    const res = await fetch(`${API_BASE}/properties?${sp.toString()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error('API error');
    const json = (await res.json()) as { data: SubmissionDTO[] };
    return { items: json.data, live: true };
  } catch {
    clearTimeout(timer);
    return { items: FALLBACK_SUBMISSIONS, live: false };
  }
}

export async function fetchSubmissions(status = 'ALL'): Promise<{ items: SubmissionDTO[]; live: boolean }> {
  const res = await fetchWithTimeout(`${API_BASE}/submissions?status=${encodeURIComponent(status)}`, {
    headers: authHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to fetch submissions');
  }
  const json = (await res.json()) as { data: SubmissionDTO[] };
  return { items: json.data, live: true };
}

export async function createSubmission(payload: Partial<SubmissionDTO>): Promise<SubmissionDTO> {
  const res = await fetch(`${API_BASE}/submissions`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to submit project');
  }
  return res.json();
}

export async function updateSubmission(id: string, payload: Partial<SubmissionDTO>): Promise<SubmissionDTO> {
  const res = await fetch(`${API_BASE}/submissions/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to update submission');
  }
  return res.json();
}

export async function approveSubmission(
  id: string,
  decision: 'APPROVED' | 'REJECTED',
  rejectionReason?: string
): Promise<SubmissionDTO> {
  const res = await fetch(`${API_BASE}/submissions/${id}/approve`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ decision, rejectionReason }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Only Master Admin can approve or reject');
  }
  return res.json();
}

export async function updateReraNumber(id: string, reraNumber: string): Promise<SubmissionDTO> {
  const res = await fetch(`${API_BASE}/submissions/${id}/rera`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ reraNumber }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to update RERA number');
  }
  return res.json();
}

export async function uploadFile(file: File): Promise<{ url: string; fileName: string; size: number }> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });

  try {
    const res = await fetch(`${API_BASE}/uploads`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ fileName: file.name, mimeType: file.type, dataUrl: base64 }),
    });
    if (res.ok) return res.json();
  } catch {
    // fallback to dataUrl
  }
  return { url: base64, fileName: file.name, size: file.size };
}

export async function analyzeSubmissionAi(payload: {
  title: string;
  city: string;
  locality: string;
  countryCode: string;
  areaValue: number;
  priceAmount: number;
  brochureName?: string;
  pptName?: string;
}): Promise<{
  suggestedCategory: PropertyCategory;
  description: string;
  complianceChecklist: string[];
}> {
  const res = await fetch(`${API_BASE}/ai/analyze-submission`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('AI analyze failed');
  return res.json();
}

export async function fetchPartners(): Promise<PartnerUserDTO[]> {
  const res = await fetchWithTimeout(`${API_BASE}/partners`, { headers: authHeaders(), cache: 'no-store' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to fetch partners');
  }
  const json = (await res.json()) as { data: PartnerUserDTO[] };
  return json.data;
}

export async function createPartner(payload: {
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  territory: string;
  commissionPct: number;
}): Promise<PartnerUserDTO> {
  const res = await fetch(`${API_BASE}/partners`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to create partner/broker');
  }
  return res.json();
}

export async function updatePartner(
  id: string,
  payload: Partial<Pick<PartnerUserDTO, 'commissionPct' | 'territory' | 'status' | 'fullName'>>
): Promise<PartnerUserDTO> {
  const res = await fetch(`${API_BASE}/partners/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to update partner');
  }
  return res.json();
}

export async function fetchCommissions(): Promise<CommissionDealDTO[]> {
  const res = await fetchWithTimeout(`${API_BASE}/commissions`, { headers: authHeaders(), cache: 'no-store' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to load commissions');
  }
  const json = (await res.json()) as { data: CommissionDealDTO[] };
  return json.data;
}

export async function fetchFranchises(): Promise<{ items: FranchiseDTO[]; live: boolean }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/franchises`, { headers: authHeaders(), cache: 'no-store' });
    if (!res.ok) throw new Error('API error');
    const json = (await res.json()) as { data: FranchiseDTO[] };
    return { items: json.data, live: true };
  } catch {
    return { items: [], live: false };
  }
}

export async function createFranchise(payload: Partial<FranchiseDTO>): Promise<FranchiseDTO> {
  const res = await fetch(`${API_BASE}/franchises`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create franchise');
  return res.json();
}

export async function updateFranchiseStatus(
  id: string,
  payload: { status?: FranchiseDTO['status']; kycVerified?: boolean }
): Promise<FranchiseDTO> {
  const res = await fetch(`${API_BASE}/franchises/${id}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update franchise');
  return res.json();
}

export async function createLead(payload: {
  name: string;
  contact: string;
  countryCode: string;
  propertyId?: string;
  propertyTitle?: string;
  budget_max?: number;
  notes?: string;
}): Promise<LeadDTO> {
  const res = await fetch(`${API_BASE}/leads`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create lead');
  return res.json();
}

export async function fetchLeads(): Promise<LeadDTO[]> {
  try {
    const res = await fetch(`${API_BASE}/leads`, { headers: authHeaders(), cache: 'no-store' });
    if (!res.ok) return [];
    const json = (await res.json()) as { data: LeadDTO[] };
    return json.data || [];
  } catch {
    return [];
  }
}

export async function updateLeadStage(id: string, stage: LeadDTO['stage']): Promise<LeadDTO> {
  const res = await fetch(`${API_BASE}/leads/${id}/stage`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ stage }),
  });
  if (!res.ok) throw new Error('Failed to update lead stage');
  return res.json();
}

export async function createBooking(payload: {
  property_id: string;
  property_title?: string;
  buyer_name?: string;
  booking_amount: number;
  currency: string;
}): Promise<BookingDTO> {
  const key = `bk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { ...authHeaders(), 'Idempotency-Key': key },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Booking failed');
  }
  return res.json();
}

export async function fetchBookings(): Promise<BookingDTO[]> {
  try {
    const res = await fetch(`${API_BASE}/bookings`, { headers: authHeaders(), cache: 'no-store' });
    if (!res.ok) return [];
    const json = (await res.json()) as { data: BookingDTO[] };
    return json.data || [];
  } catch {
    return [];
  }
}

export type OutreachChannel = 'EMAIL' | 'WHATSAPP' | 'VOICE_CALL' | 'LEAD_TO_MARKETING';

export interface OutreachLogDTO {
  id: string;
  channel: OutreachChannel;
  recipientName: string;
  recipientContact: string;
  subjectOrScript: string;
  propertyTitle?: string;
  countryCode: string;
  status: 'SENT' | 'DELIVERED' | 'CALL_COMPLETED' | 'CAMPAIGN_LAUNCHED';
  leadId?: string;
  createdAt: string;
}

const FALLBACK_OUTREACH: OutreachLogDTO[] = [
  {
    id: 'out-demo-01',
    channel: 'EMAIL',
    recipientName: 'Zayd Al Harbi',
    recipientContact: 'zayd.alharbi@example.ae',
    subjectOrScript: 'SOLVÉRAN® Private Dossier & 4D Glass Tour: Dubai Hills 3BR Pool Villa',
    propertyTitle: 'Dubai Hills Ready 3BR Pool Villa',
    countryCode: 'AE',
    status: 'DELIVERED',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'out-demo-02',
    channel: 'VOICE_CALL',
    recipientName: 'Ananya Sharma',
    recipientContact: '+91 98201 44510',
    subjectOrScript: 'AI Voice Qualification: Confirmed INR 14.5 Cr budget & scheduled Worli Penthouse tour.',
    propertyTitle: 'Worli Sea-View Penthouse',
    countryCode: 'IN',
    status: 'CALL_COMPLETED',
    createdAt: new Date().toISOString(),
  },
];

export async function fetchOutreachLogs(): Promise<OutreachLogDTO[]> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/outreach`, { cache: 'no-store' });
    if (!res.ok) return FALLBACK_OUTREACH;
    const json = (await res.json()) as { data: OutreachLogDTO[] };
    return json.data || FALLBACK_OUTREACH;
  } catch {
    return FALLBACK_OUTREACH;
  }
}

export async function dispatchOutreach(payload: {
  channel: OutreachChannel;
  recipientName: string;
  recipientContact: string;
  subjectOrScript?: string;
  propertyTitle?: string;
  countryCode?: string;
  leadId?: string;
}): Promise<OutreachLogDTO> {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/outreach/dispatch`,
      {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(payload),
      },
      2000
    );
    if (res.ok) return res.json();
  } catch {
    // offline graceful simulation
  }
  const statusMap: Record<OutreachChannel, OutreachLogDTO['status']> = {
    EMAIL: 'DELIVERED',
    WHATSAPP: 'SENT',
    VOICE_CALL: 'CALL_COMPLETED',
    LEAD_TO_MARKETING: 'CAMPAIGN_LAUNCHED',
  };
  return {
    id: `out-local-${Date.now()}`,
    channel: payload.channel,
    recipientName: payload.recipientName,
    recipientContact: payload.recipientContact,
    subjectOrScript:
      payload.subjectOrScript ||
      `Dispatched ${payload.channel} to ${payload.recipientName} (${payload.recipientContact})`,
    propertyTitle: payload.propertyTitle || 'SOLVÉRAN® Private Estates',
    countryCode: payload.countryCode || 'AE',
    status: statusMap[payload.channel],
    leadId: payload.leadId,
    createdAt: new Date().toISOString(),
  };
}
