export type UserRole =
  | 'MASTER_ADMIN'
  | 'DEVELOPER'
  | 'CHANNEL_PARTNER'
  | 'BROKER'
  | 'FRANCHISE'
  | 'BUYER';

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  territory: string;
  commissionPct: number;
}

export interface AuthSession {
  token: string;
  user: SessionUser;
}

const SESSION_KEY = 'aurelion_session';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export function getSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

export function getHomeRouteForRole(role: UserRole): string {
  switch (role) {
    case 'MASTER_ADMIN':
      return '/admin';
    case 'DEVELOPER':
      return '/developer';
    case 'CHANNEL_PARTNER':
      return '/partners';
    case 'BROKER':
      return '/broker';
    case 'FRANCHISE':
      return '/franchise';
    case 'BUYER':
    default:
      return '/portal';
  }
}

export async function loginWithCredentials(email: string, password: string): Promise<AuthSession> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Invalid credentials');
  }
  const session = data as AuthSession;
  saveSession(session);
  return session;
}
