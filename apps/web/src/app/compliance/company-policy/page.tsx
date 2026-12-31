import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { FileText, Shield } from 'lucide-react';

export default function CompanyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />
      <section className="bg-[#060913] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#F3E5AB]">
            <FileText className="h-3.5 w-3.5 text-[#D4AF37]" /> COMPANY &amp; PRIVACY GOVERNANCE
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            Aurelion (Akul Dravin Realty Group) Policies
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Data Privacy (DPDP Act 2023, UAE PDPL, UK GDPR), AI Ethics, and Strict Role Isolation Policy.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <div className="glass-light space-y-4 rounded-3xl p-6 text-xs leading-relaxed text-slate-700">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#060913]">
            <Shield className="h-5 w-5 text-[#D4AF37]" /> 1. Data Privacy &amp; Consent
          </h2>
          <p>
            All WhatsApp, Voice AI, and marketing outreach requires recorded opt-in consent in compliance with India&apos;s Digital Personal Data Protection (DPDP) Act 2023, UAE PDPL, and UK GDPR.
          </p>
          <h2 className="pt-2 text-base font-bold text-[#060913]">2. Strict Role &amp; Partner Isolation</h2>
          <p>
            Developers, Channel Partners, Brokers, and Franchisees operate in isolated workspaces. No partner can view or review another partner&apos;s private leads, submissions, or commission payouts.
          </p>
          <h2 className="pt-2 text-base font-bold text-[#060913]">3. AI Transparency &amp; 4D Visual Labeling</h2>
          <p>
            AI valuations carry explicit confidence scores and are never presented as certified appraisals. Off-plan 3D/4D renders are always labeled separately from actual site construction progress.
          </p>
        </div>
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
