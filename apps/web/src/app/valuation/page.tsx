'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { getSession, type AuthSession } from '@/lib/auth';
import { Sparkles, TrendingUp, AlertCircle, Award, Lock } from 'lucide-react';
import { formatCurrency } from '@/data/mockProperties';

export default function ValuationPage() {
  const [country, setCountry] = useState<'AE' | 'IN' | 'GB' | 'US'>('AE');
  const [area, setArea] = useState(2500);
  const [bedrooms, setBedrooms] = useState(3);
  const [estimated, setEstimated] = useState<number | null>(2850000);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(getSession());
  }, []);

  const currency = country === 'IN' ? 'INR' : country === 'AE' ? 'AED' : country === 'GB' ? 'GBP' : 'USD';

  const runEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    const baseRate = country === 'IN' ? 42000 : country === 'AE' ? 1150 : country === 'GB' ? 1550 : 980;
    setEstimated(Math.round(area * baseRate * (1 + bedrooms * 0.04)));
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />
      <section className="bg-[#060913] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#F3E5AB]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" /> AI VALUATION ENGINE
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">Instant AI Property Valuation</h1>
          <p className="mt-1 text-sm text-slate-300">
            Data-driven market estimate using comparable sales, locality demand, and area benchmarks across UAE, India, UK &amp; USA.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <form onSubmit={runEstimate} className="glass-light glass-3d-card grid gap-4 rounded-3xl p-6 sm:grid-cols-3">
          <div>
            <label className="text-xs font-bold text-slate-600">Market</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value as 'AE' | 'IN' | 'GB' | 'US')}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold"
            >
              <option value="AE">Dubai, UAE (AED)</option>
              <option value="IN">Mumbai, India (INR)</option>
              <option value="GB">London, UK (GBP)</option>
              <option value="US">Miami, USA (USD)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600">Area (SQ FT)</label>
            <input
              type="number"
              min={100}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600">Bedrooms</label>
            <input
              type="number"
              min={1}
              value={bedrooms}
              onChange={(e) => setBedrooms(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="btn-luxury-gold sm:col-span-3 rounded-xl py-3 text-xs font-bold"
          >
            Compute AI Estimated Market Value
          </button>
        </form>

        {estimated && (
          <div className="glass-3d-card rounded-3xl border border-[#D4AF37]/40 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                <TrendingUp className="h-4 w-4" /> AI Estimated Value Range (89% Confidence)
              </div>
              {session ? (
                <Link
                  href="/certificates"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0F14] px-3.5 py-1.5 text-[11px] font-bold text-[#E8C97A] hover:bg-[#151922]"
                >
                  <Award className="h-3.5 w-3.5 text-[#C89B3C]" /> Generate Title / Valuation Cert
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/60 bg-[#0D0F14] px-3.5 py-1.5 text-[11px] font-bold text-[#E8C97A] hover:bg-[#151922]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#C89B3C]" /> Login to Download Certificate
                </Link>
              )}
            </div>
            <div className="font-luxury mt-3 text-4xl font-bold text-[#060913]">
              {formatCurrency(estimated, currency)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Range: {formatCurrency(Math.round(estimated * 0.95), currency)} –{' '}
              {formatCurrency(Math.round(estimated * 1.05), currency)}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              Disclaimer: AI Estimated Market Value is for informational purposes only and is not a certified legal appraisal.
            </p>
          </div>
        )}

        <CinematicBannerTemplates />
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
