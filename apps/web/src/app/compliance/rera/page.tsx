import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { ShieldCheck, Scale, Building2, Award } from 'lucide-react';

export default function ReraCompliancePage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />
      <section className="bg-[#060913] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#F3E5AB]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" /> GOVERNMENT &amp; RERA REGULATIONS
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            RERA, DLD &amp; Global Real Estate Authority Rules
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Country-specific statutory compliance enforced across all listings, developers, and brokers.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="glass-light glass-3d-card rounded-3xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Building2 className="h-5 w-5 text-[#D4AF37]" /> India — RERA Act, 2016
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-slate-600">
              <li>Mandatory State RERA Registration Number for all projects &gt; 500 sq.m. or &gt; 8 units.</li>
              <li>Carpet-area-based pricing transparency and 70% project escrow compliance.</li>
              <li>Quarterly construction milestone &amp; completion date disclosures.</li>
            </ul>
          </div>

          <div className="glass-light glass-3d-card rounded-3xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Scale className="h-5 w-5 text-[#2563EB]" /> UAE — DLD &amp; RERA Dubai
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-slate-600">
              <li>Mandatory Trakheesi Advertising Permit QR validation on all Dubai listings.</li>
              <li>Licensed Broker ORN &amp; BRN verification before lead routing.</li>
              <li>Title Deed &amp; Off-Plan Escrow account verification via DLD guidelines.</li>
            </ul>
          </div>

          <div className="glass-light glass-3d-card rounded-3xl p-6">
            <h2 className="text-lg font-bold">UK — NTSELAT, EPC &amp; AML</h2>
            <p className="mt-2 text-xs text-slate-600">
              Material information disclosures, valid Energy Performance Certificate (EPC), and HMRC Anti-Money Laundering (AML) KYC checks for buyers and sellers.
            </p>
          </div>

          <div className="glass-light glass-3d-card rounded-3xl p-6">
            <h2 className="text-lg font-bold">USA — RESO &amp; Fair Housing Act</h2>
            <p className="mt-2 text-xs text-slate-600">
              Authorized RESO Web API 2.0 data provenance, State Real Estate Commission licensing, and strict Fair Housing non-discrimination in AI search.
            </p>
          </div>
        </div>

        <div className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 text-white">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              Official Statutory Proformas &amp; Certificates
            </div>
            <p className="mt-1 text-sm text-slate-300">
              Generate RERA Verification Certificates, Allotment Letters, and Agreements for Sale.
            </p>
          </div>
          <Link
            href="/certificates"
            className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            <Award className="h-4 w-4" /> Open Certificate Studio
          </Link>
        </div>

        <CinematicBannerTemplates />
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
