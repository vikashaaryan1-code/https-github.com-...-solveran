import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { MortgageCalculatorWidget } from '@/components/MortgageCalculatorWidget';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { Landmark } from 'lucide-react';

export default function MortgagePage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />
      <section className="bg-[#060913] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#F3E5AB]">
            <Landmark className="h-3.5 w-3.5 text-[#D4AF37]" /> GLOBAL MORTGAGE &amp; ESCROW
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">Global Mortgage &amp; Finance Center</h1>
          <p className="mt-1 text-sm text-slate-300">
            Calculate monthly EMI, down-payment requirements, and cross-border affordability across AED, INR, GBP &amp; USD.
          </p>
        </div>
      </section>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <MortgageCalculatorWidget />
        <CinematicBannerTemplates />
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
