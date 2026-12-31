'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import {
  createFranchise,
  fetchFranchises,
  updateFranchiseStatus,
  type FranchiseDTO,
} from '@/lib/api';
import { Network, Coins, PlusCircle, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';

const TIERS = [
  { role: 'Platform (SOLVÉRAN®)', pct: 30 },
  { role: 'Country Master Partner', pct: 20 },
  { role: 'Regional Partner', pct: 15 },
  { role: 'Agency / Brokerage', pct: 20 },
  { role: 'Closing Agent', pct: 15 },
];

export default function FranchisePortalPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'FRANCHISE']}>
      <FranchisePortalInner />
    </RoleGuard>
  );
}

function FranchisePortalInner() {
  const [franchises, setFranchises] = useState<FranchiseDTO[]>([]);
  const [grossCommission, setGrossCommission] = useState(100000);
  const [currency, setCurrency] = useState<'AED' | 'INR' | 'GBP' | 'USD'>('AED');
  const [toast, setToast] = useState('');

  // New Franchise form
  const [name, setName] = useState('');
  const [tier, setTier] = useState<FranchiseDTO['tier']>('REGIONAL');
  const [countryCode, setCountryCode] = useState<FranchiseDTO['countryCode']>('IN');
  const [territory, setTerritory] = useState('');
  const [commissionSharePct, setCommissionSharePct] = useState(15);

  const load = async () => {
    const res = await fetchFranchises();
    setFranchises(res.items);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !territory.trim()) return;
    try {
      await createFranchise({
        name: name.trim(),
        tier,
        countryCode,
        territory: territory.trim(),
        commissionSharePct,
        kycVerified: false,
      });
      setName('');
      setTerritory('');
      setToast('Franchise partner onboarded! Click status badge to activate & verify KYC.');
      await load();
    } catch {
      setToast('Could not reach Core API on port 4000.');
    }
  };

  const toggleActive = async (f: FranchiseDTO) => {
    const nextStatus = f.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await updateFranchiseStatus(f.id, { status: nextStatus, kycVerified: true });
    await load();
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-luxury flex items-center gap-2 text-3xl font-semibold text-white">
              <Network className="h-6 w-6 text-[#C89B3C]" />
              SOLVÉRAN® Multiple Franchise &amp; Partner Network OS
            </h1>
            <p className="text-xs text-slate-400">
              Country Master, Regional, City & Agency Franchises • Territory Allocation, KYC & Commission Splits
            </p>
          </div>
          {toast && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs text-emerald-300">
              {toast}
            </div>
          )}
        </div>

        {/* Add Franchise */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#D4AF37]">
            <PlusCircle className="h-4 w-4" />
            Onboard New Franchise Partner
          </h2>
          <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Franchise / Agency Name"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value as FranchiseDTO['tier'])}
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            >
              <option value="COUNTRY_MASTER">Country Master</option>
              <option value="REGIONAL">Regional Franchise</option>
              <option value="CITY_AREA">City / Area Partner</option>
              <option value="AGENCY">Brokerage Agency</option>
            </select>
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value as FranchiseDTO['countryCode'])}
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            >
              <option value="IN">India (IN)</option>
              <option value="AE">UAE (AE)</option>
              <option value="GB">UK (GB)</option>
              <option value="US">USA (US)</option>
            </select>
            <input
              required
              value={territory}
              onChange={(e) => setTerritory(e.target.value)}
              placeholder="Territory (e.g. Delhi NCR)"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={commissionSharePct}
                onChange={(e) => setCommissionSharePct(Number(e.target.value))}
                className="w-20 rounded-lg border border-white/15 bg-slate-900 px-2 py-2 text-xs text-white"
                title="Commission %"
              />
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-bold text-[#0B132B] hover:bg-[#c59f2c]"
              >
                Add Franchise
              </button>
            </div>
          </form>
        </section>

        {/* Franchise Network List */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 text-lg font-bold">Active & Pending Franchises ({franchises.length})</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {franchises.map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    {f.tier.replace('_', ' ')} • {f.countryCode} • {f.commissionSharePct}% Share
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-white">{f.name}</div>
                  <div className="text-xs text-slate-400">
                    Territory: {f.territory} • {f.linkedSubmissions ?? f.activeListings} Projects
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-300">
                    <ShieldCheck className={`h-3.5 w-3.5 ${f.kycVerified ? 'text-emerald-400' : 'text-amber-400'}`} />
                    {f.kycVerified ? 'KYC Verified' : 'KYC Pending'}
                  </div>
                </div>
                <button
                  onClick={() => toggleActive(f)}
                  className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    f.status === 'ACTIVE'
                      ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30'
                  }`}
                >
                  {f.status === 'ACTIVE' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  )}
                  {f.status}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Commission Split Simulator */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Coins className="h-5 w-5 text-[#D4AF37]" />
              Commission Split Simulator
            </h2>
            <div className="flex items-center gap-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as 'AED' | 'INR' | 'GBP' | 'USD')}
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs text-white"
              >
                <option value="AED">AED</option>
                <option value="INR">INR</option>
                <option value="GBP">GBP</option>
                <option value="USD">USD</option>
              </select>
              <input
                type="number"
                value={grossCommission}
                onChange={(e) => setGrossCommission(Number(e.target.value) || 0)}
                className="w-36 rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TIERS.map((t) => (
              <div key={t.role} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs text-slate-400">{t.role}</div>
                <div className="mt-1 text-xl font-bold text-[#D4AF37]">{t.pct}%</div>
                <div className="mt-1 font-mono text-sm text-white">
                  {currency} {Math.round((grossCommission * t.pct) / 100).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
