'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Smartphone, Download, Lock } from 'lucide-react';
import { SolveranLogo } from '@/components/SolveranLogo';
import { getSession, type AuthSession } from '@/lib/auth';

export function LuxuryFooter() {
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(getSession());
  }, []);
  return (
    <footer className="border-t border-[#C89B3C]/30 bg-[#0D0F14] px-4 pt-14 pb-28 text-slate-300 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand & Compliance */}
        <div className="space-y-3 lg:col-span-4">
          <SolveranLogo dark />
          <div className="font-luxury text-sm font-bold tracking-[0.16em] text-[#E8C97A]">
            SOLVÉRAN® • GRAND LAUNCH 1 JAN 2027
          </div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C89B3C]">
            Powered by Akul Dravin Group
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            A New Standard in Real Estate (Buy • Sell • Rent • Invest • Manage) • Compliant with
            India RERA &amp; DPDP Act 2023, UAE DLD/PDPL, UK HMRC AML/GDPR, and US Fair Housing
            &amp; RESO.
          </p>
          <div className="space-y-1 rounded-2xl border border-[#C89B3C]/25 bg-white/5 p-3 text-[11px] text-slate-300">
            <div className="font-bold text-[#E8C97A]">Registered Head Office</div>
            <div>F1-01, Noida Sector 15, Noida, Uttar Pradesh, India - 201301</div>
            <div className="pt-1 text-[#C89B3C]">
              info@solveran.akuldravin.com • sales@solveran.akuldravin.com • legal@solveran.akuldravin.com
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/35 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#E8C97A]">
            <Smartphone className="h-3.5 w-3.5 text-[#C89B3C]" />
            Offline-First PWA &amp; Native Mobile OS
          </div>
        </div>

        {/* Marketplace Pages */}
        <div className="space-y-2.5 text-xs lg:col-span-2">
          <div className="font-bold uppercase tracking-wider text-white">Marketplace</div>
          <div className="flex flex-col gap-1.5">
            <Link href="/buy" className="hover:text-[#D4AF37]">Buy Property</Link>
            <Link href="/rent" className="hover:text-[#D4AF37]">Rent Property</Link>
            <Link href="/projects" className="hover:text-[#D4AF37]">New Projects</Link>
            <Link href="/luxury" className="hover:text-[#D4AF37]">Luxury Villas</Link>
            <Link href="/commercial" className="hover:text-[#D4AF37]">Commercial</Link>
            <Link href="/investment" className="hover:text-[#D4AF37]">Investment</Link>
          </div>
        </div>

        {/* Governance & Tools */}
        <div className="space-y-2.5 text-xs lg:col-span-3">
          <div className="font-bold uppercase tracking-wider text-white">RERA, Banking &amp; Tools</div>
          <div className="grid grid-cols-2 gap-1.5">
            <Link href="/compliance/rera" className="hover:text-[#D4AF37]">RERA &amp; Govt Rules</Link>
            <Link href="/compliance/banking" className="hover:text-[#D4AF37]">Banking &amp; Escrow</Link>
            <Link href="/compliance/company-policy" className="hover:text-[#D4AF37]">Company Policy</Link>
            <Link href="/valuation" className="hover:text-[#D4AF37]">AI Valuation</Link>
            <Link href="/mortgage" className="hover:text-[#D4AF37]">Mortgage Calc</Link>
            <Link href="/directory" className="hover:text-[#D4AF37]">Directory</Link>
            <Link href="/insights" className="hover:text-[#D4AF37]">News &amp; Guides</Link>
            <Link href="/seo-geo" className="hover:text-[#D4AF37]">Global SEO &amp; GEO</Link>
            <Link href="/brand-kit" className="hover:text-[#D4AF37]">Brand Kit</Link>
            {session ? (
              <>
                <Link href="/certificates" className="text-[#E8C97A] hover:underline">Letters &amp; Certificates</Link>
                <Link href="/wealth-ai" className="text-[#E8C97A] hover:underline">Wealth CA AI</Link>
                <Link href="/ai-architecture" className="text-[#E8C97A] hover:underline">3D AI Architecture</Link>
                <Link href="/video-studio" className="text-[#E8C97A] hover:underline">AI Video Reels</Link>
              </>
            ) : (
              <Link href="/login" className="col-span-2 mt-1 inline-flex items-center gap-1 font-semibold text-[#E8C97A] hover:underline">
                <Lock className="h-3 w-3" /> Login to Unlock Certificates &amp; AI Services
              </Link>
            )}
          </div>
        </div>

        {/* Mobile App Download (Android & iOS) */}
        <div className="space-y-3 lg:col-span-3">
          <div className="text-xs font-bold uppercase tracking-wider text-white">
            Download Mobile App
          </div>
          <p className="text-[11px] text-slate-400">
            Access 4D Glass Tours, AI Concierge &amp; Offline Booking on Android &amp; iOS.
          </p>
          <div className="flex flex-col gap-2.5">
            <Link
              href="/download?platform=android"
              className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-white/5 px-4 py-2.5 transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🤖</span>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">Download for</div>
                  <div className="text-xs font-bold text-white">Android App (APK / Play)</div>
                </div>
              </div>
              <Download className="h-4 w-4 text-[#D4AF37]" />
            </Link>

            <Link
              href="/download?platform=ios"
              className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-white/5 px-4 py-2.5 transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🍎</span>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">Download for</div>
                  <div className="text-xs font-bold text-white">iOS App (App Store / TestFlight)</div>
                </div>
              </div>
              <Download className="h-4 w-4 text-[#D4AF37]" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
