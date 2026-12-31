export type UserRole =
  | 'MASTER_ADMIN'
  | 'DEVELOPER'
  | 'CHANNEL_PARTNER'
  | 'BROKER'
  | 'FRANCHISE'
  | 'BUYER';

export interface MobileProperty {
  id: string;
  title: string;
  developerName: string;
  reraNumber?: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  city: string;
  locality: string;
  category: string;
  priceAmount: number;
  currency: string;
  areaValue: number;
  areaUnit: string;
  bedrooms: number;
  bathrooms: number;
  availabilityStatus: string;
  verificationStatus: string;
  constructionStatus: string;
  ownershipStatus: string;
  aiEstimatedValue: number;
  bannerUrl: string;
}

export interface MobileSession {
  token: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    role: UserRole;
    territory: string;
    commissionPct: number;
  };
}

// Use 10.0.2.2 for Android emulator or localhost for iOS/Web
export const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export const FALLBACK_PROPERTIES: MobileProperty[] = [
  {
    id: '22222222-2222-2222-2222-222222222202',
    title: '3BR Signature Villa with Private Pool, Dubai Hills Estate',
    developerName: 'Emaar Signature Developments',
    reraNumber: 'DLD-TRK-994821',
    countryCode: 'AE',
    city: 'Dubai',
    locality: 'Dubai Hills Estate',
    category: 'LUXURY_VILLA',
    priceAmount: 2850000,
    currency: 'AED',
    areaValue: 3450,
    areaUnit: 'SQ_FT',
    bedrooms: 3,
    bathrooms: 4,
    availabilityStatus: 'AVAILABLE',
    verificationStatus: 'FULLY_VERIFIED',
    constructionStatus: 'READY_TO_MOVE',
    ownershipStatus: 'FREEHOLD',
    aiEstimatedValue: 2890000,
    bannerUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '22222222-2222-2222-2222-222222222201',
    title: 'Sea-View Sky Penthouse, Worli Sea Face, Mumbai',
    developerName: 'Oberoi Coastal Towers',
    reraNumber: 'P51900018421',
    countryCode: 'IN',
    city: 'Mumbai',
    locality: 'Worli Sea Face',
    category: 'RESIDENTIAL',
    priceAmount: 185000000,
    currency: 'INR',
    areaValue: 4200,
    areaUnit: 'SQ_FT',
    bedrooms: 4,
    bathrooms: 5,
    availabilityStatus: 'AVAILABLE',
    verificationStatus: 'AUTHORITY_VERIFIED',
    constructionStatus: 'READY_TO_MOVE',
    ownershipStatus: 'FREEHOLD',
    aiEstimatedValue: 182000000,
    bannerUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '22222222-2222-2222-2222-222222222204',
    title: 'Brickell Bayfront Off-Plan Residence - Tower B',
    developerName: 'Brickell Bayfront Builders',
    reraNumber: 'RESO-MIA-88321',
    countryCode: 'US',
    city: 'Miami',
    locality: 'Brickell Bayfront',
    category: 'OFF_PLAN',
    priceAmount: 1950000,
    currency: 'USD',
    areaValue: 1980,
    areaUnit: 'SQ_FT',
    bedrooms: 3,
    bathrooms: 3,
    availabilityStatus: 'AVAILABLE',
    verificationStatus: 'VERIFICATION_PENDING',
    constructionStatus: 'SUPERSTRUCTURE',
    ownershipStatus: 'DEVELOPER_OWNED',
    aiEstimatedValue: 1985000,
    bannerUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
];

let memorySession: MobileSession | null = null;
const offlineOrders: Array<{ id: string; propertyTitle: string; amount: number; currency: string; status: string }> = [];

export function getMobileSession(): MobileSession | null {
  return memorySession;
}

export function setMobileSession(session: MobileSession | null): void {
  memorySession = session;
}

export function getOfflineMobileOrders() {
  return offlineOrders;
}

export async function fetchMobileProperties(): Promise<MobileProperty[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${API_BASE}/properties`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error('API error');
    const json = await res.json();
    return (json.data || []).map((s: Record<string, unknown>) => ({
      id: String(s.id),
      title: String(s.title),
      developerName: String(s.developerName || 'Partner Developer'),
      reraNumber: s.reraNumber ? String(s.reraNumber) : undefined,
      countryCode: (s.countryCode as MobileProperty['countryCode']) || 'AE',
      city: String(s.city || 'Dubai'),
      locality: String(s.locality || ''),
      category: String(s.category || 'RESIDENTIAL'),
      priceAmount: Number(s.priceAmount || 0),
      currency: String(s.currency || 'AED'),
      areaValue: Number(s.areaValue || 2000),
      areaUnit: String(s.areaUnit || 'SQ_FT'),
      bedrooms: Number(s.bedrooms || 3),
      bathrooms: Number(s.bathrooms || 3),
      availabilityStatus: String(s.availabilityStatus || 'AVAILABLE'),
      verificationStatus: String(s.verificationStatus || 'SUBMITTED'),
      constructionStatus: String(s.constructionStatus || 'READY_TO_MOVE'),
      ownershipStatus: String(s.ownershipStatus || 'FREEHOLD'),
      aiEstimatedValue: Number(s.aiEstimatedValue || s.priceAmount || 0),
      bannerUrl: String((s.assets as Record<string, unknown>)?.bannerUrl || FALLBACK_PROPERTIES[0].bannerUrl),
    }));
  } catch {
    return FALLBACK_PROPERTIES;
  }
}

export async function mobileLogin(email: string, password: string): Promise<MobileSession> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  memorySession = data as MobileSession;
  return memorySession;
}

export async function reserveMobileProperty(prop: MobileProperty): Promise<{ synced: boolean; id: string }> {
  const tokenAmount = Math.round(prop.priceAmount * 0.02);
  const key = `mob-${Date.now()}`;
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
      body: JSON.stringify({
        property_id: prop.id,
        property_title: prop.title,
        booking_amount: tokenAmount,
        currency: prop.currency,
      }),
    });
    if (res.ok) {
      offlineOrders.unshift({ id: key, propertyTitle: prop.title, amount: tokenAmount, currency: prop.currency, status: 'SYNCED' });
      return { synced: true, id: key };
    }
  } catch {
    // offline fallback
  }
  offlineOrders.unshift({ id: key, propertyTitle: prop.title, amount: tokenAmount, currency: prop.currency, status: 'QUEUED_OFFLINE' });
  return { synced: false, id: key };
}
