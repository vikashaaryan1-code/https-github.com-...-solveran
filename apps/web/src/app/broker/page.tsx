'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import { fetchCommissions, type CommissionDealDTO } from '@/lib/api';
import { getSession } from '@/lib/auth';
import { Briefcase, Coins, CheckCircle2 } from 'lucide-react';

export default function BrokerDashboardPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'BROKER']}>
      <BrokerInner />
    </RoleGuard>
  );
}

function BrokerInner() {
  const session = getSession();
  const [commissions, setCommissions] = useState<CommissionDealDTO[]>([]);

  useEffect(() => {
    fetchCommissions().then(setCommissions).catch(() => setCommissions([]));
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-semibold text-white">
            <Briefcase className="h-6 w-6 text-[#C89B3C]" />
            SOLVÉRAN® Broker Isolated Dashboard
          </h1>
          <p className="text-xs text-slate-400">
            Signed in as <strong>{session?.user.fullName}</strong> • Territory: {session?.user.territory} •
            Commission Rate: {session?.user.commissionPct}%
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">My Territory</div>
            <div className="mt-1 text-lg font-bold text-white">{session?.user.territory}</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">My Commission Split Rate</div>
            <div className="mt-1 text-2xl font-bold text-[#D4AF37]">{session?.user.commissionPct}%</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">My Closed Deals</div>
            <div className="mt-1 text-2xl font-bold text-emerald-400">{commissions.length}</div>
          </div>
        </section>

        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Coins className="h-5 w-5 text-[#D4AF37]" />
            My Broker Commission Payouts (Private Ledger)
          </h2>
          {commissions.length === 0 ? (
            <p className="text-xs text-slate-400">No closed deal commissions recorded for your account yet.</p>
          ) : (
            <div className="space-y-3">
              {commissions.map((deal) => (
                <div key={deal.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-bold text-white">{deal.dealTitle}</div>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {deal.splits.map((sp, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg bg-slate-900/80 p-3 text-xs">
                        <div>
                          <div className="font-bold text-[#D4AF37]">My Share ({sp.sharePct}%)</div>
                          <div className="font-mono text-base font-bold text-emerald-400">
                            {deal.currency} {sp.amount.toLocaleString()}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold">
                          <CheckCircle2 className="h-3 w-3 text-[#D4AF37]" /> {sp.payoutStatus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
