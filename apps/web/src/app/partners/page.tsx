'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import {
  createPartner,
  fetchCommissions,
  fetchPartners,
  updatePartner,
  type CommissionDealDTO,
  type PartnerUserDTO,
} from '@/lib/api';
import { getSession, type UserRole } from '@/lib/auth';
import { Users, PlusCircle, Coins, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function ChannelPartnersPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'CHANNEL_PARTNER']}>
      <PartnersInner />
    </RoleGuard>
  );
}

function PartnersInner() {
  const session = getSession();
  const isAdmin = session?.user.role === 'MASTER_ADMIN';

  const [partners, setPartners] = useState<PartnerUserDTO[]>([]);
  const [commissions, setCommissions] = useState<CommissionDealDTO[]>([]);
  const [error, setError] = useState('');

  // Add Partner / Broker form
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('Partner@2027');
  const [role, setRole] = useState<UserRole>('BROKER');
  const [countryCode, setCountryCode] = useState<'IN' | 'AE' | 'GB' | 'US'>('IN');
  const [territory, setTerritory] = useState('');
  const [commissionPct, setCommissionPct] = useState(15);

  const loadAll = async () => {
    try {
      const [pList, cList] = await Promise.all([fetchPartners(), fetchCommissions()]);
      setPartners(pList);
      setCommissions(cList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load partner workspace');
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await createPartner({
        fullName,
        email,
        password,
        role: isAdmin ? role : 'BROKER',
        countryCode,
        territory,
        commissionPct,
      });
      setFullName('');
      setEmail('');
      setTerritory('');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating account');
    }
  };

  const toggleStatus = async (p: PartnerUserDTO) => {
    await updatePartner(p.id, { status: p.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' });
    await loadAll();
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-semibold text-white">
            <Users className="h-6 w-6 text-[#C89B3C]" />
            {isAdmin ? 'SOLVÉRAN® Channel Partners & Brokers Directory' : 'My Channel Partner & Sub-Broker Network'}
          </h1>
          <p className="text-xs text-slate-400">
            Signed in as <strong>{session?.user.fullName}</strong> ({session?.user.role}) • Isolated data & commission ledger
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-300">
            {error}
          </div>
        )}

        {/* Add Multiple Channel Partners / Brokers */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#D4AF37]">
            <PlusCircle className="h-4 w-4" />
            {isAdmin ? 'Add Channel Partner, Broker, or Developer Login' : 'Add Sub-Broker Under My Network'}
          </h2>
          <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Partner / Broker Name"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Unique Login Email / ID"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Assign Password"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <select
              value={isAdmin ? role : 'BROKER'}
              disabled={!isAdmin}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white disabled:opacity-60"
            >
              <option value="BROKER">Broker / Agency</option>
              {isAdmin && <option value="CHANNEL_PARTNER">Channel Partner</option>}
              {isAdmin && <option value="DEVELOPER">Developer / Builder</option>}
              {isAdmin && <option value="FRANCHISE">Franchise Partner</option>}
            </select>
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value as 'IN' | 'AE' | 'GB' | 'US')}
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
              placeholder="Territory (e.g., South Mumbai)"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <input
              type="number"
              value={commissionPct}
              onChange={(e) => setCommissionPct(Number(e.target.value))}
              placeholder="Commission %"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0B132B] hover:bg-[#c59f2c]"
            >
              Create Account & Set Commission
            </button>
          </form>
        </section>

        {/* Partner / Broker Accounts */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 text-lg font-bold">
            {isAdmin ? `All Partner & Broker Accounts (${partners.length})` : `My Sub-Brokers (${partners.length})`}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {partners.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <div className="text-xs font-bold text-[#D4AF37]">
                    {p.role} • {p.countryCode} • {p.commissionPct}% Commission
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-white">{p.fullName}</div>
                  <div className="font-mono text-[11px] text-slate-300">{p.email}</div>
                  <div className="text-[11px] text-slate-400">Territory: {p.territory}</div>
                </div>
                <button
                  onClick={() => toggleStatus(p)}
                  className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    p.status === 'ACTIVE'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {p.status === 'ACTIVE' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  )}
                  {p.status}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Isolated Commission Breakdown Ledger */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Coins className="h-5 w-5 text-[#D4AF37]" />
            {isAdmin ? 'Global Deal Commission Breakdown' : 'My Commission Payout Ledger'}
          </h2>
          <div className="space-y-4">
            {commissions.map((deal) => (
              <div key={deal.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <div>
                    <div className="text-sm font-bold text-white">{deal.dealTitle}</div>
                    <div className="text-xs text-slate-400">
                      Deal Value: {deal.currency} {deal.dealValue.toLocaleString()} • Gross Pool: {deal.currency}{' '}
                      {deal.grossCommission.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {deal.splits.map((sp, i) => (
                    <div key={i} className="rounded-lg bg-slate-900/80 p-3 text-xs">
                      <div className="font-bold text-[#D4AF37]">{sp.recipientRole}</div>
                      <div className="text-white">{sp.recipientName}</div>
                      <div className="mt-1 font-mono text-sm font-bold text-emerald-400">
                        {deal.currency} {sp.amount.toLocaleString()} ({sp.sharePct}%)
                      </div>
                      <div className="mt-1 text-[10px] font-bold text-slate-300">
                        Status: {sp.payoutStatus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
