import fs from 'node:fs';
import path from 'node:path';

export type UserRole =
  | 'MASTER_ADMIN'
  | 'DEVELOPER'
  | 'CHANNEL_PARTNER'
  | 'BROKER'
  | 'FRANCHISE'
  | 'BUYER';

export type ApprovalStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';
export type PropertyCategory = 'RESIDENTIAL' | 'LUXURY_VILLA' | 'OFF_PLAN' | 'COMMERCIAL' | 'PLOTS_LAND';

export interface UserAccount {
  id: string;
  email: string;
  password: string; // Demo/MVP plaintext; use bcrypt/argon2 in production DB
  fullName: string;
  role: UserRole;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  territory: string;
  commissionPct: number;
  status: 'ACTIVE' | 'SUSPENDED';
  createdByUserId?: string;
}

export interface CommissionBreakdownItem {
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

export interface DeveloperSubmission {
  id: string;
  createdByUserId: string;
  developerName: string;
  reraNumber?: string;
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

export interface FranchisePartner {
  id: string;
  ownerUserId: string;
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

export type DocumentStage =
  | 'UPLOADED'
  | 'AI_EXTRACTED'
  | 'STRUCTURALLY_VALID'
  | 'SOURCE_VERIFIED'
  | 'LEGALLY_REVIEWED';

export interface DocumentRecord {
  id: string;
  uploadedByUserId: string;
  propertyTitle: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  stateProvince: string;
  documentType: string;
  documentNumber: string;
  sourceAuthority: string;
  privacyClassification: 'PUBLIC' | 'INTERNAL' | 'CONFIDENTIAL' | 'RESTRICTED';
  verificationStage: DocumentStage;
  version: number;
  createdAt: string;
}

export interface BranchRecord {
  id: string;
  branchCode: string;
  name: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  city: string;
  managerName: string;
  headcount: number;
  activeStockCount: number;
  status: 'ACTIVE' | 'SUSPENDED';
}

export interface OutreachLog {
  id: string;
  channel: 'EMAIL' | 'WHATSAPP' | 'VOICE_CALL' | 'LEAD_TO_MARKETING';
  recipientName: string;
  recipientContact: string;
  subjectOrScript: string;
  propertyTitle?: string;
  countryCode: string;
  status: 'SENT' | 'DELIVERED' | 'CALL_COMPLETED' | 'CAMPAIGN_LAUNCHED';
  leadId?: string;
  createdAt: string;
}

export interface PersistedStore {
  users: UserAccount[];
  submissions: DeveloperSubmission[];
  franchises: FranchisePartner[];
  commissions: CommissionBreakdownItem[];
  documents: DocumentRecord[];
  branches: BranchRecord[];
  leads: Array<Record<string, unknown>>;
  bookings: Array<Record<string, unknown>>;
  outreachLogs: OutreachLog[];
}

const DATA_DIR = path.resolve(__dirname, '../data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

const SEED_STORE: PersistedStore = {
  users: [
    {
      id: 'usr-admin-01',
      email: 'admin@solveran.akuldravin.com',
      password: 'Admin@2027',
      fullName: 'Akul Dravin (Master Admin)',
      role: 'MASTER_ADMIN',
      countryCode: 'IN',
      territory: 'Global Headquarters (Noida Sector 15)',
      commissionPct: 30,
      status: 'ACTIVE',
    },
    {
      id: 'usr-dev-01',
      email: 'developer@solveran.akuldravin.com',
      password: 'Dev@2027',
      fullName: 'Emaar Signature Builders',
      role: 'DEVELOPER',
      countryCode: 'AE',
      territory: 'Dubai & Abu Dhabi',
      commissionPct: 0,
      status: 'ACTIVE',
    },
    {
      id: 'usr-cp-01',
      email: 'partner@solveran.akuldravin.com',
      password: 'Partner@2027',
      fullName: 'Horizon Global Channel Partners',
      role: 'CHANNEL_PARTNER',
      countryCode: 'AE',
      territory: 'Dubai Marina & Hills',
      commissionPct: 20,
      status: 'ACTIVE',
    },
    {
      id: 'usr-brk-01',
      email: 'broker@solveran.akuldravin.com',
      password: 'Broker@2027',
      fullName: 'Aarav Mehta (Senior Broker)',
      role: 'BROKER',
      countryCode: 'IN',
      territory: 'Noida Sector 15 & Mumbai South',
      commissionPct: 15,
      status: 'ACTIVE',
    },
    {
      id: 'usr-fr-01',
      email: 'franchise@solveran.akuldravin.com',
      password: 'Franchise@2027',
      fullName: 'SOLVÉRAN® India Master Franchise',
      role: 'FRANCHISE',
      countryCode: 'IN',
      territory: 'All India (HQ: F1-01 Noida Sector 15)',
      commissionPct: 20,
      status: 'ACTIVE',
    },
    {
      id: 'usr-buy-01',
      email: 'buyer@solveran.akuldravin.com',
      password: 'Buyer@2027',
      fullName: 'Zayd Al Harbi (VIP Client)',
      role: 'BUYER',
      countryCode: 'AE',
      territory: 'Dubai',
      commissionPct: 0,
      status: 'ACTIVE',
    },
  ],
  submissions: [
    {
      id: '22222222-2222-2222-2222-222222222202',
      createdByUserId: 'usr-dev-01',
      developerName: 'Emaar Signature Developments',
      reraNumber: 'DLD-TRK-994821',
      countryCode: 'AE',
      city: 'Dubai',
      locality: 'Dubai Hills Estate',
      title: '3BR Signature Villa with Private Pool, Dubai Hills Estate',
      category: 'LUXURY_VILLA',
      transactionType: 'SALE',
      priceAmount: 2850000,
      currency: 'AED',
      areaValue: 3450,
      areaUnit: 'SQ_FT',
      bedrooms: 3,
      bathrooms: 4,
      description: 'Turnkey luxury villa with private pool, smart home automation, and golf course views.',
      assets: {
        bannerUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
        images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'],
        brochureUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/brochure',
        pptUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/deck',
        digitalTwinUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/deck',
      },
      aiSummary: 'AI Audit Passed: DLD Trakheesi QR matched; 7.8% gross yield est.',
      aiEstimatedValue: 2890000,
      aiValuationConfidence: 0.94,
      approvalStatus: 'APPROVED',
      availabilityStatus: 'AVAILABLE',
      constructionStatus: 'READY_TO_MOVE',
      verificationStatus: 'FULLY_VERIFIED',
      ownershipStatus: 'FREEHOLD',
      completionPercentage: 100,
      updatedAt: '2026-12-29T09:30:00Z',
    },
    {
      id: '22222222-2222-2222-2222-222222222201',
      createdByUserId: 'usr-dev-02',
      developerName: 'Oberoi Coastal Towers',
      reraNumber: 'P51900018421',
      countryCode: 'IN',
      city: 'Mumbai',
      locality: 'Worli Sea Face',
      title: 'Sea-View Sky Penthouse, Worli Sea Face, Mumbai',
      category: 'RESIDENTIAL',
      transactionType: 'SALE',
      priceAmount: 185000000,
      currency: 'INR',
      areaValue: 4200,
      areaUnit: 'SQ_FT',
      bedrooms: 4,
      bathrooms: 5,
      description: 'Panoramic Arabian Sea penthouse with private deck, concierge, and MahaRERA compliance.',
      assets: {
        bannerUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
        images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'],
        brochureUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222201/brochure',
        pptUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222201/deck',
      },
      aiSummary: 'AI Audit Passed: MahaRERA ID verified.',
      aiEstimatedValue: 182000000,
      aiValuationConfidence: 0.91,
      approvalStatus: 'APPROVED',
      availabilityStatus: 'AVAILABLE',
      constructionStatus: 'READY_TO_MOVE',
      verificationStatus: 'AUTHORITY_VERIFIED',
      ownershipStatus: 'FREEHOLD',
      completionPercentage: 100,
      updatedAt: '2026-12-29T08:15:00Z',
    },
    {
      id: '22222222-2222-2222-2222-222222222205',
      createdByUserId: 'usr-dev-01',
      developerName: 'Emaar Signature Builders',
      reraNumber: 'RERA-DXB-77410',
      countryCode: 'AE',
      city: 'Dubai',
      locality: 'Creek Harbour',
      title: 'Creek Glass Tower Residence - Pending Review',
      category: 'OFF_PLAN',
      transactionType: 'OFF_PLAN',
      priceAmount: 3200000,
      currency: 'AED',
      areaValue: 2250,
      areaUnit: 'SQ_FT',
      bedrooms: 3,
      bathrooms: 3,
      description: '4D Glass waterfront tower awaiting Master Admin approval.',
      assets: {
        bannerUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80',
        images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'],
        brochureUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222205/brochure',
        pptUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222205/deck',
        digitalTwinUrl: 'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222205/deck',
      },
      aiSummary: 'AI Audit: Ready for Master Admin approval.',
      aiEstimatedValue: 3310000,
      aiValuationConfidence: 0.89,
      approvalStatus: 'PENDING_APPROVAL',
      availabilityStatus: 'AVAILABLE',
      constructionStatus: 'SUPERSTRUCTURE',
      verificationStatus: 'SUBMITTED',
      ownershipStatus: 'DEVELOPER_OWNED',
      completionPercentage: 65,
      updatedAt: '2026-12-29T10:15:00Z',
    },
  ],
  franchises: [
    {
      id: 'fr-01',
      ownerUserId: 'usr-fr-01',
      name: 'Akul Dravin India Master Franchise',
      tier: 'COUNTRY_MASTER',
      countryCode: 'IN',
      territory: 'All India (Mumbai, Delhi NCR, Bengaluru)',
      commissionSharePct: 20,
      kycVerified: true,
      status: 'ACTIVE',
      activeListings: 148,
      createdAt: '2026-11-01T00:00:00Z',
    },
    {
      id: 'fr-02',
      ownerUserId: 'usr-fr-02',
      name: 'SOLVÉRAN® Emirates Luxury Partners',
      tier: 'COUNTRY_MASTER',
      countryCode: 'AE',
      territory: 'Dubai & Abu Dhabi',
      commissionSharePct: 20,
      kycVerified: true,
      status: 'ACTIVE',
      activeListings: 94,
      createdAt: '2026-11-10T00:00:00Z',
    },
  ],
  commissions: [
    {
      id: 'com-01',
      dealTitle: '3BR Signature Villa, Dubai Hills Estate',
      countryCode: 'AE',
      currency: 'AED',
      dealValue: 2850000,
      grossCommission: 142500, // 5% total commission pool
      splits: [
        { recipientUserId: 'usr-admin-01', recipientName: 'SOLVÉRAN® Platform', recipientRole: 'MASTER_ADMIN', sharePct: 30, amount: 42750, payoutStatus: 'PAID' },
        { recipientUserId: 'usr-fr-01', recipientName: 'Emirates Master Franchise', recipientRole: 'FRANCHISE', sharePct: 20, amount: 28500, payoutStatus: 'APPROVED' },
        { recipientUserId: 'usr-cp-01', recipientName: 'Horizon Global Channel Partners', recipientRole: 'CHANNEL_PARTNER', sharePct: 25, amount: 35625, payoutStatus: 'APPROVED' },
        { recipientUserId: 'usr-brk-01', recipientName: 'Aarav Mehta (Closing Broker)', recipientRole: 'BROKER', sharePct: 25, amount: 35625, payoutStatus: 'PENDING' },
      ],
      createdAt: '2026-12-28T14:00:00Z',
    },
    {
      id: 'com-02',
      dealTitle: 'Sea-View Sky Penthouse, Worli, Mumbai',
      countryCode: 'IN',
      currency: 'INR',
      dealValue: 185000000,
      grossCommission: 3700000, // 2% total commission pool
      splits: [
        { recipientUserId: 'usr-admin-01', recipientName: 'SOLVÉRAN® Platform', recipientRole: 'MASTER_ADMIN', sharePct: 30, amount: 1110000, payoutStatus: 'APPROVED' },
        { recipientUserId: 'usr-fr-01', recipientName: 'Akul Dravin India Master Franchise', recipientRole: 'FRANCHISE', sharePct: 20, amount: 740000, payoutStatus: 'APPROVED' },
        { recipientUserId: 'usr-cp-01', recipientName: 'Horizon Global Channel Partners', recipientRole: 'CHANNEL_PARTNER', sharePct: 25, amount: 925000, payoutStatus: 'PENDING' },
        { recipientUserId: 'usr-brk-01', recipientName: 'Aarav Mehta (Senior Broker)', recipientRole: 'BROKER', sharePct: 25, amount: 925000, payoutStatus: 'PAID' },
      ],
      createdAt: '2026-12-29T09:00:00Z',
    },
  ],
  documents: [
    {
      id: 'doc-01',
      uploadedByUserId: 'usr-dev-01',
      propertyTitle: '3BR Signature Villa, Dubai Hills Estate',
      countryCode: 'AE',
      stateProvince: 'Dubai',
      documentType: 'DLD_CONTRACT_A_AND_TRAKHEESI',
      documentNumber: 'DLD-TRK-994821',
      sourceAuthority: 'Dubai Land Department',
      privacyClassification: 'CONFIDENTIAL',
      verificationStage: 'SOURCE_VERIFIED',
      version: 1,
      createdAt: '2026-12-29T08:00:00Z',
    },
    {
      id: 'doc-02',
      uploadedByUserId: 'usr-dev-01',
      propertyTitle: 'Sea-View Sky Penthouse, Worli, Mumbai',
      countryCode: 'IN',
      stateProvince: 'Maharashtra / Bihar RERA Ref',
      documentType: 'RERA_PROJECT_REGISTRATION_FORM_B',
      documentNumber: 'P51900018421',
      sourceAuthority: 'MahaRERA / State RERA',
      privacyClassification: 'PUBLIC',
      verificationStage: 'LEGALLY_REVIEWED',
      version: 2,
      createdAt: '2026-12-29T09:15:00Z',
    },
  ],
  branches: [
    {
      id: 'br-01',
      branchCode: 'IN-MUM-01',
      name: 'Mumbai South & Worli Flagship Branch',
      countryCode: 'IN',
      city: 'Mumbai',
      managerName: 'Aarav Mehta',
      headcount: 24,
      activeStockCount: 68,
      status: 'ACTIVE',
    },
    {
      id: 'br-02',
      branchCode: 'AE-DXB-01',
      name: 'Dubai Downtown & Hills Branch',
      countryCode: 'AE',
      city: 'Dubai',
      managerName: 'Layla Al Mansoor',
      headcount: 31,
      activeStockCount: 94,
      status: 'ACTIVE',
    },
    {
      id: 'br-03',
      branchCode: 'IN-PAT-01',
      name: 'Patna Bihar RERA Compliance Branch',
      countryCode: 'IN',
      city: 'Patna',
      managerName: 'Vikram Singh',
      headcount: 14,
      activeStockCount: 41,
      status: 'ACTIVE',
    },
  ],
  leads: [
    {
      id: 'ld-seed-01',
      name: 'Zayd Al Harbi',
      contact: 'zayd.alharbi@example.ae',
      countryCode: 'AE',
      propertyTitle: 'Dubai Hills Ready 3BR Pool Villa',
      budget_max: 2950000,
      ai_score: 94,
      stage: 'SITE_VISIT_SCHEDULED',
      notes: 'Requested 4D Glass Tour & Golden Visa DLD breakdown',
      created_at: '2026-12-28T10:00:00.000Z',
    },
    {
      id: 'ld-seed-02',
      name: 'Ananya Sharma',
      contact: '+91 98201 44510',
      countryCode: 'IN',
      propertyTitle: 'Worli Sea-View Penthouse',
      budget_max: 145000000,
      ai_score: 88,
      stage: 'QUALIFIED',
      notes: 'Interested in MahaRERA verified ready-to-move inventory',
      created_at: '2026-12-29T12:30:00.000Z',
    },
  ],
  bookings: [],
  outreachLogs: [
    {
      id: 'out-seed-01',
      channel: 'EMAIL',
      recipientName: 'Zayd Al Harbi',
      recipientContact: 'zayd.alharbi@example.ae',
      subjectOrScript: 'SOLVÉRAN® Private Dossier & 4D Glass Tour: Dubai Hills 3BR Pool Villa',
      propertyTitle: 'Dubai Hills Ready 3BR Pool Villa',
      countryCode: 'AE',
      status: 'DELIVERED',
      leadId: 'ld-seed-01',
      createdAt: '2026-12-28T10:02:00.000Z',
    },
    {
      id: 'out-seed-02',
      channel: 'VOICE_CALL',
      recipientName: 'Ananya Sharma',
      recipientContact: '+91 98201 44510',
      subjectOrScript: 'AI Voice Qualification: Confirmed INR 14.5 Cr budget & scheduled Worli Penthouse tour.',
      propertyTitle: 'Worli Sea-View Penthouse',
      countryCode: 'IN',
      status: 'CALL_COMPLETED',
      leadId: 'ld-seed-02',
      createdAt: '2026-12-29T12:35:00.000Z',
    },
  ],
};

export function readStore(): PersistedStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      fs.writeFileSync(STORE_FILE, JSON.stringify(SEED_STORE, null, 2), 'utf-8');
      return JSON.parse(JSON.stringify(SEED_STORE));
    }
    const parsed = JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8')) as Partial<PersistedStore>;
    const rawSubs = parsed.submissions ?? SEED_STORE.submissions;
    const migratedSubs = rawSubs.map((s) => ({
      ...s,
      assets: {
        ...s.assets,
        brochureUrl: s.assets?.brochureUrl?.includes('aurelion.global')
          ? `http://localhost:4000/api/v1/collateral/${s.id}/brochure`
          : s.assets?.brochureUrl,
        pptUrl: s.assets?.pptUrl?.includes('aurelion.global')
          ? `http://localhost:4000/api/v1/collateral/${s.id}/deck`
          : s.assets?.pptUrl,
        digitalTwinUrl: s.assets?.digitalTwinUrl?.includes('aurelion.global')
          ? `http://localhost:4000/api/v1/collateral/${s.id}/deck`
          : s.assets?.digitalTwinUrl,
      },
    }));
    const migratedUsers = (parsed.users ?? SEED_STORE.users).map((u) => ({
      ...u,
      email: u.email.replace('@aurelion.global', '@solveran.akuldravin.com'),
    }));
    return {
      users: migratedUsers,
      submissions: migratedSubs,
      franchises: parsed.franchises ?? SEED_STORE.franchises,
      commissions: parsed.commissions ?? SEED_STORE.commissions,
      documents: parsed.documents ?? SEED_STORE.documents,
      branches: parsed.branches ?? SEED_STORE.branches,
      leads: parsed.leads ?? SEED_STORE.leads,
      bookings: parsed.bookings ?? [],
      outreachLogs: parsed.outreachLogs ?? SEED_STORE.outreachLogs,
    };
  } catch {
    return JSON.parse(JSON.stringify(SEED_STORE));
  }
}

export function writeStore(store: PersistedStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
}
