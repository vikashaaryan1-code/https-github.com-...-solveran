'use client';

import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { SevenAgentCompanyOS } from '@/components/SevenAgentCompanyOS';
import { RoleGuard } from '@/components/RoleGuard';
import { Crown } from 'lucide-react';

export default function CompanyOsPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'FRANCHISE']}>
      <div className="min-h-screen bg-[#0D0F14] text-white">
        <TopNav dark />
        <section className="border-b border-[#C89B3C]/20 bg-[#0D0F14] px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
              <Crown className="h-3.5 w-3.5 text-[#C89B3C]" /> 7-AGENT AUTONOMOUS REALTY COMPANY
            </div>
            <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
              SOLVÉRAN® 7-Agent Company &amp; Brokerage OS
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              CEO, Product Manager, Designer, Developer, Tester, Marketer &amp; Support AI Agents draft everything — You (the Boss) hold final approval.
            </p>
          </div>
        </section>

        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <SevenAgentCompanyOS />
        </main>

        <WhatsAppAgentWidget />
        <LuxuryFooter />
      </div>
    </RoleGuard>
  );
}
