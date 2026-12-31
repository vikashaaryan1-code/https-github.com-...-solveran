'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getHomeRouteForRole, getSession, type AuthSession, type UserRole } from '@/lib/auth';
import { TopNav } from './TopNav';
import { ShieldAlert, Lock } from 'lucide-react';

export function RoleGuard({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null | undefined>(undefined);

  useEffect(() => {
    const current = getSession();
    setSession(current);
    if (!current) {
      router.replace('/login');
    } else if (!allowedRoles.includes(current.user.role)) {
      router.replace(getHomeRouteForRole(current.user.role));
    }
  }, [allowedRoles, router]);

  if (session === undefined) {
    return (
      <div className="min-h-screen bg-[#060913] text-white">
        <TopNav dark />
        <div className="flex items-center justify-center p-16">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#D4AF37] border-t-transparent" />
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#060913] text-white">
        <TopNav dark />
        <div className="mx-auto mt-16 max-w-md rounded-2xl border border-[#D4AF37]/30 bg-white/5 p-8 text-center backdrop-blur-xl">
          <Lock className="mx-auto h-10 w-10 text-[#D4AF37]" />
          <h1 className="mt-4 text-xl font-bold">Redirecting to Multi-Role Login...</h1>
          <p className="mt-2 text-xs text-slate-300">
            Every role has a separate ID, password, and isolated dashboard.
          </p>
          <Link
            href="/login"
            className="btn-luxury-gold mt-6 inline-block rounded-xl px-6 py-2.5 text-xs font-bold"
          >
            Open Login Panel →
          </Link>
        </div>
      </div>
    );
  }

  if (!allowedRoles.includes(session.user.role)) {
    const home = getHomeRouteForRole(session.user.role);
    return (
      <div className="min-h-screen bg-[#060913] text-white">
        <TopNav dark />
        <div className="mx-auto mt-16 max-w-lg rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center backdrop-blur-xl">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" />
          <h1 className="mt-4 text-xl font-bold text-white">Redirecting to Your Isolated Dashboard...</h1>
          <p className="mt-2 text-xs text-slate-300">
            Signed in as <strong>{session.user.fullName}</strong> ({session.user.role}). Role isolation prevents viewing another workspace.
          </p>
          <Link
            href={home}
            className="btn-luxury-gold mt-6 inline-block rounded-xl px-6 py-2.5 text-xs font-bold"
          >
            Go to My Dashboard →
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
