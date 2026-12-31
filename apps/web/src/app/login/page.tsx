'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TopNav } from '@/components/TopNav';
import { SolveranLogo } from '@/components/SolveranLogo';
import { getHomeRouteForRole, getSession, loginWithCredentials } from '@/lib/auth';
import { Lock, KeyRound, ShieldCheck, ArrowRight } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { role: 'Master Admin', email: 'admin@solveran.akuldravin.com', pass: 'Admin@2027', desc: 'Full approvals, partners & all commissions' },
  { role: 'Developer / Builder', email: 'developer@solveran.akuldravin.com', pass: 'Dev@2027', desc: 'Upload own projects, PPT, brochures & units' },
  { role: 'Channel Partner', email: 'partner@solveran.akuldravin.com', pass: 'Partner@2027', desc: 'Add sub-brokers & view own commissions' },
  { role: 'Broker / Agency', email: 'broker@solveran.akuldravin.com', pass: 'Broker@2027', desc: 'Manage own leads, deals & closing payout' },
  { role: 'Franchise Owner', email: 'franchise@solveran.akuldravin.com', pass: 'Franchise@2027', desc: 'Own territory & royalty ledger' },
  { role: 'Buyer / Client', email: 'buyer@solveran.akuldravin.com', pass: 'Buyer@2027', desc: 'Saved shortlist, certificates & portal' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const existing = getSession();
    if (existing) {
      router.replace(getHomeRouteForRole(existing.user.role));
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const session = await loginWithCredentials(email, password);
      router.push(getHomeRouteForRole(session.user.role));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Ensure Core API is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12">
        {/* Login Form */}
        <section className="glass-dark rounded-3xl p-8 lg:col-span-5">
          <div className="mb-5">
            <SolveranLogo dark href="" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#C89B3C]/10 px-3 py-1 text-[11px] font-bold text-[#E8C97A]">
            <Lock className="h-3.5 w-3.5" />
            SOLVÉRAN® ROLE-ISOLATED ACCESS
          </div>
          <h1 className="font-luxury mt-4 text-3xl font-bold text-white">Multi-Role Portal Login</h1>
          <p className="mt-1 text-xs text-slate-400">
            Every role has a separate ID, password, and private dashboard. Nobody can view or review another user&apos;s workspace.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300">Login ID / Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., info@solveran.akuldravin.com"
                className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-sm text-white focus:border-[#C89B3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your role password"
                className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-sm text-white focus:border-[#C89B3C] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-luxury-gold flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition disabled:opacity-50"
            >
              <KeyRound className="h-4 w-4" />
              {loading ? 'Signing In...' : 'Sign In to Isolated Dashboard'}
            </button>
          </form>
        </section>

        {/* Role Credential Directory (for testing each isolated dashboard) */}
        <section className="glass-dark rounded-3xl p-8 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#E8C97A]">
            <ShieldCheck className="h-5 w-5" />
            Role-Wise Separate IDs & Passwords
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Click any role card below to auto-fill its unique ID & password, then sign in to test data isolation.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword(acc.pass);
                }}
                className="group rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-[#D4AF37] hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D4AF37]">{acc.role}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                </div>
                <div className="mt-1 font-mono text-[11px] text-white">{acc.email}</div>
                <div className="font-mono text-[11px] text-[#06B6D4]">Pass: {acc.pass}</div>
                <div className="mt-1.5 text-[11px] text-slate-400">{acc.desc}</div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
