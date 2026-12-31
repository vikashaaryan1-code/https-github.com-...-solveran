import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { FounderLeadershipSection } from '@/components/FounderLeadershipSection';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { HelpCircle, ShieldCheck, Mail, MapPin } from 'lucide-react';

const OFFICIAL_MAILBOXES = [
  { dept: 'General & Concierge', email: 'info@solveran.akuldravin.com' },
  { dept: 'Global Sales & Bookings', email: 'sales@solveran.akuldravin.com' },
  { dept: 'RERA, Legal & Certificates', email: 'legal@solveran.akuldravin.com' },
  { dept: '24x7 Client Support', email: 'support@solveran.akuldravin.com' },
  { dept: 'Channel Partners & Brokers', email: 'partner@solveran.akuldravin.com' },
  { dept: 'Developer & Builder Desk', email: 'developer@solveran.akuldravin.com' },
  { dept: 'Franchise & Expansion', email: 'franchise@solveran.akuldravin.com' },
  { dept: 'Master Admin & Compliance', email: 'admin@solveran.akuldravin.com' },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#C89B3C]/30 bg-[#0D0F14] p-8 text-white">
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-bold text-[#E8C97A]">
            <HelpCircle className="h-7 w-7 text-[#C89B3C]" />
            SOLVÉRAN® Help, Support &amp; Corporate Desk
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            24×7 AI Concierge + Human Compliance Support across India, UAE, UK &amp; USA.
          </p>
        </div>

        {/* Registered Head Office & Official Subdomain Emails */}
        <div className="grid gap-6 md:grid-cols-12">
          <div className="glass-light rounded-3xl p-6 md:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0D0F14]">
              <MapPin className="h-5 w-5 text-[#C89B3C]" /> Registered Head Office
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-700">
              <strong>SOLVÉRAN® Global Realty Group</strong>
              <br />
              <span className="font-semibold text-[#9A7020]">Powered by Akul Dravin Group</span>
              <br />
              F1-01, Noida Sector 15,
              <br />
              Noida, Uttar Pradesh, India — 201301
            </p>
            <div className="mt-4 rounded-xl bg-[#0D0F14] p-3 text-xs text-[#E8C97A]">
              Primary Desk: <span className="font-mono">info@solveran.akuldravin.com</span>
            </div>
          </div>

          <div className="glass-light rounded-3xl p-6 md:col-span-7">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0D0F14]">
              <Mail className="h-5 w-5 text-[#C89B3C]" /> Official Subdomain Mail Directory
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {OFFICIAL_MAILBOXES.map((m) => (
                <a
                  key={m.email}
                  href={`mailto:${m.email}`}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs transition hover:border-[#C89B3C]"
                >
                  <div className="font-bold text-[#0D0F14]">{m.dept}</div>
                  <div className="font-mono text-[11px] text-[#9A7020]">{m.email}</div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-base font-bold">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            How Verification &amp; Role Isolation Work
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-xs text-slate-600">
            <li>Every developer submission enters an Admin Approval Gate before appearing on the public marketplace.</li>
            <li>RERA / DLD Trakheesi / EPC registration numbers can be updated by the owning Developer or Master Admin.</li>
            <li>Each role (Admin, Developer, Channel Partner, Broker, Franchise, Buyer) has an isolated login and private commission ledger.</li>
            <li>Privacy compliance follows India DPDP Act 2023, UAE PDPL, UK GDPR, and US Fair Housing Act rules.</li>
          </ul>
        </div>

        <FounderLeadershipSection />
        <CinematicBannerTemplates />
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
