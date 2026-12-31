import { TopNav } from '@/components/TopNav';
import { BookOpen } from 'lucide-react';

const GUIDES = [
  {
    title: 'Dubai 2027 Off-Plan & Ready-to-Move Buyer Guide',
    tag: 'UAE • DLD & Trakheesi',
    summary: 'How DLD escrow accounts, Trakheesi QR verification, and freehold zones protect international buyers.',
  },
  {
    title: 'Mumbai & Bengaluru MahaRERA Compliance Checklist',
    tag: 'INDIA • RERA & DPDP 2023',
    summary: 'Verifying RERA project numbers, carpet area definitions, and title encumbrance certificates before booking.',
  },
  {
    title: 'London Leasehold vs Freehold & EPC A Standards',
    tag: 'UK • Land Registry',
    summary: 'Understanding ground rent, service charges, SDLT tiers, and energy efficiency ratings in Prime Central London.',
  },
  {
    title: 'US RESO Web API & Fair Housing Transparency',
    tag: 'USA • RESO 2.0',
    summary: 'How standardized MLS data feeds and non-discriminatory AI search ensure accurate property matching.',
  },
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
        <div>
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-bold">
            <BookOpen className="h-7 w-7 text-[#C89B3C]" />
            SOLVÉRAN® Global Market Intelligence &amp; AEO Buying Guides
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Country-specific real estate insights, regulatory explainers, and investment research.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <article key={g.title} className="glass-light glass-3d-card rounded-2xl p-6">
              <span className="rounded-full bg-[#0D0F14] px-3 py-1 text-[10px] font-bold text-[#E8C97A]">
                {g.tag}
              </span>
              <h2 className="mt-3 text-lg font-bold">{g.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{g.summary}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
