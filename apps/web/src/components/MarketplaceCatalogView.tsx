'use client';

import { useEffect, useMemo, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { PropertyStatusBar } from '@/components/PropertyStatusBar';
import { PropertyDetailModal } from '@/components/PropertyDetailModal';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { fetchApprovedProperties, FALLBACK_SUBMISSIONS, type PropertyCategory, type SubmissionDTO } from '@/lib/api';
import { formatCurrency } from '@/data/mockProperties';
import type { PropertyListing } from '@aurelion/shared';
import { Box, Building2, CheckCircle2, FileText, MapPin, Presentation, Sparkles } from 'lucide-react';

function toListing(s: SubmissionDTO): PropertyListing {
  return {
    id: s.id,
    localPropertyId: s.reraNumber || s.id.slice(0, 12).toUpperCase(),
    countryCode: s.countryCode,
    city: s.city,
    locality: s.locality,
    title: s.title,
    transactionType: s.transactionType,
    propertyType: s.category === 'LUXURY_VILLA' ? 'VILLA' : s.category === 'COMMERCIAL' ? 'COMMERCIAL' : 'APARTMENT',
    availabilityStatus: s.availabilityStatus as PropertyListing['availabilityStatus'],
    constructionStatus: s.constructionStatus as PropertyListing['constructionStatus'],
    verificationStatus: s.verificationStatus as PropertyListing['verificationStatus'],
    ownershipStatus: s.ownershipStatus as PropertyListing['ownershipStatus'],
    authorityBadgeLabel: s.reraNumber ? `RERA / Permit: ${s.reraNumber}` : s.aiSummary,
    priceAmount: s.priceAmount,
    currency: s.currency,
    areaValue: s.areaValue,
    areaUnit: s.areaUnit,
    bedrooms: s.bedrooms,
    bathrooms: s.bathrooms,
    amenities: ['AI Verified', 'Brochure & PPT'],
    aiEstimatedValue: s.aiEstimatedValue,
    aiValuationConfidence: s.aiValuationConfidence,
    estimatedMonthlyRent: Math.round(s.priceAmount * 0.0055),
    completionPercentage: s.completionPercentage,
    hasDigitalTwin: Boolean(s.assets.digitalTwinUrl) || true,
    isOffPlan: s.category === 'OFF_PLAN',
    lastStatusConfirmedAt: s.updatedAt,
    imageUrl: s.assets.bannerUrl,
  };
}

export function MarketplaceCatalogView({
  title,
  subtitle,
  defaultCategory = 'ALL',
  defaultTransaction = 'ALL',
}: {
  title: string;
  subtitle: string;
  defaultCategory?: PropertyCategory | 'ALL';
  defaultTransaction?: 'ALL' | 'SALE' | 'RENT' | 'OFF_PLAN';
}) {
  const [items, setItems] = useState<SubmissionDTO[]>(FALLBACK_SUBMISSIONS);
  const [country, setCountry] = useState('ALL');
  const [readyOnly, setReadyOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<SubmissionDTO | null>(null);

  useEffect(() => {
    fetchApprovedProperties({ country, category: defaultCategory, q: query }).then((res) => {
      setItems(res.items);
    });
  }, [country, defaultCategory, query]);

  const filtered = useMemo(() => {
    return items.filter((p) => {
      if (country !== 'ALL' && p.countryCode !== country) return false;
      if (defaultCategory !== 'ALL' && p.category !== defaultCategory) return false;
      if (defaultTransaction !== 'ALL' && p.transactionType !== defaultTransaction) return false;
      if (readyOnly && p.constructionStatus !== 'READY_TO_MOVE') return false;
      if (query.trim()) {
        const hay = `${p.title} ${p.city} ${p.locality} ${p.reraNumber || ''}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [items, country, defaultCategory, defaultTransaction, readyOnly, query]);

  const heroBanner =
    defaultCategory === 'OFF_PLAN'
      ? '/api/brand/launch-banner'
      : defaultCategory === 'LUXURY_VILLA' || defaultTransaction === 'SALE'
      ? '/api/brand/advisory-scene'
      : '/api/brand/4d-poster';

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />

      <section className="relative overflow-hidden bg-[#0D0F14] px-4 py-14 text-white sm:px-6">
        <img
          src={heroBanner}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F14] via-[#0D0F14]/85 to-[#0D0F14]/55" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" /> SOLVÉRAN® PRIVATE COLLECTION
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#0B132B]"
            >
              <option value="ALL">All Countries</option>
              <option value="AE">UAE (AED)</option>
              <option value="IN">India (INR)</option>
              <option value="GB">UK (GBP)</option>
              <option value="US">USA (USD)</option>
            </select>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by city, project, or RERA #..."
              className="w-full max-w-xs rounded-xl bg-white px-3.5 py-2 text-xs text-[#0B132B]"
            />
            <button
              onClick={() => setReadyOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-bold ${
                readyOnly ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Ready to Move
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((sub) => {
            const listing = toListing(sub);
            return (
              <article
                key={sub.id}
                onClick={() => setSelected(sub)}
                className="glass-3d-card group cursor-pointer overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-white shadow-sm"
              >
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <img
                    src={sub.assets.bannerUrl}
                    alt={sub.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className="rounded-full bg-[#0B132B]/90 px-3 py-1 text-[11px] font-semibold text-white">
                      {sub.countryCode} • {sub.category.replace('_', ' ')}
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-[#2563EB]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Box className="h-3 w-3" /> 4D Glass
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-1.5 text-sm font-bold text-[#0B132B] shadow">
                    {formatCurrency(sub.priceAmount, sub.currency)}
                  </div>
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium text-[#0B132B]">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" /> {sub.locality}, {sub.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" /> {sub.reraNumber || sub.developerName}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0B132B] group-hover:text-[#2563EB]">{sub.title}</h3>
                  <PropertyStatusBar property={listing} />
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5 text-[#D4AF37]" /> Brochure
                      <Presentation className="h-3.5 w-3.5 text-[#2563EB]" /> PPT
                    </span>
                    <span className="font-semibold text-[#2563EB]">Open 4D & Valuation →</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <CinematicBannerTemplates />
        </div>
      </main>

      {selected && (
        <PropertyDetailModal
          property={toListing(selected)}
          assets={selected.assets}
          developerName={selected.developerName}
          onClose={() => setSelected(null)}
        />
      )}
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
