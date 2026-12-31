'use client';

import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { Interactive3DArchitecture } from '@/components/Interactive3DArchitecture';
import { RoleGuard } from '@/components/RoleGuard';

export default function AiArchitecturePage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE']}>
      <div className="min-h-screen bg-[#0D0F14] text-white">
        <TopNav dark />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <Interactive3DArchitecture />
        </main>
        <WhatsAppAgentWidget />
        <LuxuryFooter />
      </div>
    </RoleGuard>
  );
}
