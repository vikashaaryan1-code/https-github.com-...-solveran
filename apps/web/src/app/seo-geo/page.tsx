import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { AutonomousSeoGeoEngine } from '@/components/AutonomousSeoGeoEngine';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { Globe } from 'lucide-react';

export default function SeoGeoPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <section className="relative overflow-hidden bg-[#0D0F14] px-4 py-14 text-white sm:px-6">
        <img
          src="/api/brand/launch-banner"
          alt="SOLVÉRAN® Global SEO & GEO Command"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F14] via-[#0D0F14]/85 to-[#0D0F14]/55" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
            <Globe className="h-3.5 w-3.5 text-[#C89B3C]" /> GLOBAL SEO, GEO &amp; TRANSPARENCY ENGINE
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            SOLVÉRAN® Autonomous International SEO &amp; AI-GEO Growth
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">
            How SOLVÉRAN® Global Realty Group (Powered by Akul Dravin Group) ranks across Google, ChatGPT Search, Perplexity, and Google AI Overviews while showing complete end-to-end company operations.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        <AutonomousSeoGeoEngine />
        <CinematicBannerTemplates />
      </main>

      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
