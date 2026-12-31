'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getSession, logoutUser, type AuthSession, type UserRole } from '@/lib/auth';
import { syncOfflineOrders } from '@/lib/offlineQueue';
import { SolveranLogo } from '@/components/SolveranLogo';
import { LogIn, LogOut, Menu, X, Wifi, WifiOff } from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
  roles: 'PUBLIC' | UserRole[];
}

const NAV_ITEMS: NavLink[] = [
  { href: '/', label: 'Marketplace', roles: 'PUBLIC' },
  { href: '/buy', label: 'Buy', roles: 'PUBLIC' },
  { href: '/rent', label: 'Rent', roles: 'PUBLIC' },
  { href: '/projects', label: 'Projects', roles: 'PUBLIC' },
  { href: '/valuation', label: 'Valuation', roles: 'PUBLIC' },
  { href: '/mortgage', label: 'Mortgage', roles: 'PUBLIC' },
  { href: '/seo-geo', label: 'SEO & GEO', roles: 'PUBLIC' },
  { href: '/compliance/rera', label: 'RERA & Legal', roles: 'PUBLIC' },
  { href: '/map', label: 'Map', roles: 'PUBLIC' },
  { href: '/certificates', label: 'Letters & Certs', roles: ['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE', 'BUYER'] },
  { href: '/wealth-ai', label: 'Wealth CA AI', roles: ['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE', 'BUYER'] },
  { href: '/ai-architecture', label: '3D AI OS', roles: ['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE'] },
  { href: '/video-studio', label: 'Video Reels', roles: ['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE'] },
  { href: '/company-os', label: '7-Agent OS', roles: ['MASTER_ADMIN', 'FRANCHISE'] },
  { href: '/developer', label: 'Developer OS', roles: ['MASTER_ADMIN', 'DEVELOPER'] },
  { href: '/documents', label: 'Document AI', roles: ['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE'] },
  { href: '/partners', label: 'Channel Partners', roles: ['MASTER_ADMIN', 'CHANNEL_PARTNER'] },
  { href: '/broker', label: 'Broker Panel', roles: ['MASTER_ADMIN', 'BROKER'] },
  { href: '/franchise', label: 'Franchise', roles: ['MASTER_ADMIN', 'FRANCHISE'] },
  { href: '/enterprise', label: 'Enterprise OS', roles: ['MASTER_ADMIN', 'FRANCHISE'] },
  { href: '/admin', label: 'Master Admin', roles: ['MASTER_ADMIN'] },
  { href: '/command-center', label: 'AI Command', roles: ['MASTER_ADMIN'] },
  { href: '/portal', label: 'Buyer / Seller', roles: ['MASTER_ADMIN', 'BUYER'] },
];

export function TopNav({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setSession(getSession());
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsOnline(navigator.onLine);
    if ('serviceWorker' in navigator) {
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (isLocal) {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => undefined);
      } else {
        navigator.serviceWorker.register('/sw.js').catch(() => undefined);
      }
    }
    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineOrders().catch(() => undefined);
    };
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (item.roles === 'PUBLIC') return true;
    if (!session) return false;
    return item.roles.includes(session.user.role);
  });

  const handleLogout = () => {
    logoutUser();
    setSession(null);
    router.push('/login');
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
        dark
          ? 'border-[#C89B3C]/25 bg-[#0D0F14]/94 text-white'
          : 'border-[#C89B3C]/30 bg-[#FAF8F4]/92 text-[#0D0F14]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <SolveranLogo dark={dark} compact />

        {/* Desktop Role-Scoped Nav (no ugly scrollbar, clean fit) */}
        <nav className="hidden items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:flex">
          {visibleItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-medium whitespace-nowrap transition ${
                  active
                    ? 'bg-[#C89B3C] font-bold text-[#0D0F14]'
                    : dark
                    ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                    : 'text-slate-700 hover:bg-[#C89B3C]/15 hover:text-[#0D0F14]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className={`hidden items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline-flex ${
              isOnline ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/20 text-amber-400'
            }`}
            title={isOnline ? 'Online & Auto-Syncing' : 'Offline Mode — Orders saved locally'}
          >
            {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            {isOnline ? 'Online' : 'Offline'}
          </span>
          {session ? (
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold text-[#D4AF37] sm:inline-block">
                {session.user.role.replace('_', ' ')}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-full bg-rose-600/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 rounded-full bg-[#0B132B] px-4 py-1.5 text-xs font-semibold text-[#D4AF37] ring-1 ring-[#D4AF37]/40 hover:bg-slate-800"
            >
              <LogIn className="h-3.5 w-3.5" />
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`rounded-lg p-2 lg:hidden ${
              dark ? 'text-white hover:bg-white/10' : 'text-[#0B132B] hover:bg-slate-100'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`border-t px-4 py-3 lg:hidden ${
            dark ? 'border-white/10 bg-[#0B132B]' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {visibleItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#D4AF37] text-[#0B132B]'
                      : dark
                      ? 'bg-white/5 text-slate-200 hover:bg-white/10'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
