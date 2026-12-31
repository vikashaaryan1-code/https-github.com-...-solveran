'use client';

import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { PropertyVideoAutomation } from '@/components/PropertyVideoAutomation';
import { RoleGuard } from '@/components/RoleGuard';
import { Video } from 'lucide-react';

export default function VideoStudioPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE']}>
      <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
        <TopNav />
        <section className="bg-[#0D0F14] px-4 py-12 text-white sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
              <Video className="h-3.5 w-3.5 text-[#C89B3C]" /> AUTOMATED PHOTOS-TO-REEL PIPELINE
            </div>
            <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
              SOLVÉRAN® Property Video &amp; RERA Automation Studio
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Drop real property photos → AI sorts Building-to-Bedroom order → Writes script &amp; captions → Checks RERA # → WhatsApp Approval → Auto-regenerates on price change.
            </p>
          </div>
        </section>

        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <PropertyVideoAutomation />
        </main>

        <WhatsAppAgentWidget />
        <LuxuryFooter />
      </div>
    </RoleGuard>
  );
}
