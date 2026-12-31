'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { PropertyListing } from '@aurelion/shared';
import { formatCurrency } from '@/data/mockProperties';
import { fetchApprovedProperties, FALLBACK_SUBMISSIONS, type SubmissionDTO, type PropertyCategory } from '@/lib/api';
import { TopNav } from '@/components/TopNav';
import { LaunchBannerSlider } from '@/components/LaunchBannerSlider';
import { PropertyStatusBar } from '@/components/PropertyStatusBar';
import { PropertyDetailModal } from '@/components/PropertyDetailModal';
import { CompareModal } from '@/components/CompareModal';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { MortgageCalculatorWidget } from '@/components/MortgageCalculatorWidget';
import { AdvisoryAndPostersSection } from '@/components/AdvisoryAndPostersSection';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { FounderLeadershipSection } from '@/components/FounderLeadershipSection';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import {
  Sparkles,
  Globe,
  Building2,
  MapPin,
  ArrowUpRight,
  Box,
  FileText,
  Presentation,
  Radio,
  Heart,
  Scale,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

const COUNTRIES = [
  { code: 'ALL', label: 'Global (All Markets)' },
  { code: 'AE', label: 'UAE (AED)' },
  { code: 'IN', label: 'India (INR)' },
  { code: 'GB', label: 'United Kingdom (GBP)' },
  { code: 'US', label: 'United States (USD)' },
];

const CATEGORIES: { code: PropertyCategory | 'ALL'; label: string }[] = [
  { code: 'ALL', label: 'All Categories' },
  { code: 'RESIDENTIAL', label: 'Residential' },
  { code: 'LUXURY_VILLA', label: 'Luxury Villas' },
  { code: 'OFF_PLAN', label: 'Off-Plan Projects' },
  { code: 'COMMERCIAL', label: 'Commercial' },
  { code: 'PLOTS_LAND', label: 'Plots & Land' },
];

const MARKET_PULSE = [
  { market: 'Dubai, UAE', yield: '7.8%', growth: '+11.4% YoY', standard: 'DLD / Trakheesi QR' },
  { market: 'Mumbai, India', yield: '4.1%', growth: '+9.2% YoY', standard: 'MahaRERA Verified' },
  { market: 'London, UK', yield: '4.8%', growth: '+4.6% YoY', standard: 'Land Registry + EPC' },
  { market: 'Miami, USA', yield: '6.0%', growth: '+8.1% YoY', standard: 'RESO Web API 2.0' },
];

function toPropertyListing(s: SubmissionDTO): PropertyListing {
  return {
    id: s.id,
    localPropertyId: s.id.slice(0, 12).toUpperCase(),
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
    authorityBadgeLabel: s.aiSummary,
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

export default function HomePage() {
  const [country, setCountry] = useState('ALL');
  const [category, setCategory] = useState<PropertyCategory | 'ALL'>('ALL');
  const [readyToMoveOnly, setReadyToMoveOnly] = useState(false);
  const [nlQuery, setNlQuery] = useState('');
  const [items, setItems] = useState<SubmissionDTO[]>(FALLBACK_SUBMISSIONS);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<SubmissionDTO | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aurelion_favorites');
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) setFavorites(parsed);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchApprovedProperties({ country, category, q: nlQuery }).then((res) => {
      if (!active) return;
      setItems(res.items);
      setIsLiveApi(res.live);
    });
    return () => {
      active = false;
    };
  }, [country, category, nlQuery]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('aurelion_favorites', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleCompare = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const filtered = useMemo(() => {
    const q = nlQuery.trim().toLowerCase();
    return items.filter((p) => {
      if (country !== 'ALL' && p.countryCode !== country) return false;
      if (category !== 'ALL' && p.category !== category) return false;
      if (readyToMoveOnly && p.constructionStatus !== 'READY_TO_MOVE') return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.city} ${p.locality} ${p.category} ${p.developerName} ${p.description}`.toLowerCase();
      const tokens = q.split(/\s+/).filter((t) => t.length > 2 && !['find', 'with', 'under', 'near', 'the', 'and', 'for'].includes(t));
      return tokens.length === 0 || tokens.some((tok) => haystack.includes(tok));
    });
  }, [items, country, category, readyToMoveOnly, nlQuery]);

  const compareItems = items.filter((i) => compareIds.includes(i.id));

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <LaunchBannerSlider />

      {/* Glass Search Bar & Category Strip */}
      <section className="border-b border-[#C89B3C]/25 bg-[#FAF8F4]/95 py-5 backdrop-blur-md">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6">
          <div className="flex flex-col gap-2 rounded-2xl border border-[#C89B3C]/25 bg-white p-2 shadow-sm sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl bg-[#FAF8F4] px-3 py-2">
              <Globe className="h-4 w-4 text-[#C89B3C]" />
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold focus:outline-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={nlQuery}
              onChange={(e) => setNlQuery(e.target.value)}
              placeholder='SOLVÉRAN® AI Search: "Dubai villa with private pool" or "Mumbai ready penthouse"'
              className="w-full rounded-xl bg-white px-4 py-2 text-sm text-[#0D0F14] placeholder:text-slate-400 focus:outline-none"
            />
            <button
              onClick={() => setNlQuery(nlQuery)}
              className="btn-luxury-gold flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="h-4 w-4" />
              AI Search
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.code}
                  onClick={() => setCategory(cat.code)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                    category === cat.code
                      ? 'bg-[#0D0F14] text-[#E8C97A]'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
              <button
                onClick={() => setReadyToMoveOnly((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  readyToMoveOnly
                    ? 'bg-emerald-600 text-white'
                    : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Ready to Move
              </button>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <Radio className={`h-3.5 w-3.5 ${isLiveApi ? 'text-emerald-500' : 'text-amber-500'}`} />
              {isLiveApi ? 'Live API Connected' : 'Demo Mode'} • ♥ {favorites.length} Saved
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="marketplace" className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6">
        {/* Marketplace Listings */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-luxury text-3xl font-semibold text-[#060913]">
                Curated Private Estates &amp; 4D Glass Showcases ({filtered.length})
              </h2>
              <p className="text-xs text-slate-500">
                Click any property for 4D Outside-to-Inside Tour, AI Image-to-4D Upload, Brochure & Valuation.
              </p>
            </div>
            <Link
              href="/franchise"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Explore Multi-Franchise Network
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {filtered.length === 0 ? (
            <div className="glass-light rounded-2xl p-12 text-center text-sm text-slate-500">
              No approved properties match this filter yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((sub) => {
                const listing = toPropertyListing(sub);
                const isFav = favorites.includes(sub.id);
                const isComp = compareIds.includes(sub.id);

                return (
                  <article
                    key={sub.id}
                    onClick={() => setSelectedSubmission(sub)}
                    className="glass-3d-card group cursor-pointer overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-white shadow-sm"
                  >
                    <div className="relative h-60 overflow-hidden bg-slate-200">
                      <img
                        src={sub.assets.bannerUrl}
                        alt={sub.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#0B132B]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                          {sub.countryCode} • {sub.category.replace('_', ' ')}
                        </span>
                        <span className="flex items-center gap-1 rounded-full bg-[#2563EB]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                          <Box className="h-3 w-3" />
                          3D/4D Glass
                        </span>
                      </div>

                      <div className="absolute right-3 top-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(e, sub.id)}
                          className={`rounded-full p-2 shadow transition ${
                            isFav ? 'bg-rose-500 text-white' : 'bg-white/90 text-[#0B132B] hover:bg-white'
                          }`}
                          title="Save to Favorites"
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleCompare(e, sub.id)}
                          className={`rounded-full p-2 shadow transition ${
                            isComp ? 'bg-[#2563EB] text-white' : 'bg-white/90 text-[#0B132B] hover:bg-white'
                          }`}
                          title="Compare Property"
                        >
                          <Scale className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-1.5 text-sm font-bold text-[#0B132B] shadow">
                        {formatCurrency(sub.priceAmount, sub.currency)}
                      </div>
                    </div>

                    <div className="space-y-3 p-5">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1 font-medium text-[#0B132B]">
                          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {sub.locality}, {sub.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {sub.developerName}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0B132B] group-hover:text-[#2563EB]">
                        {sub.title}
                      </h3>

                      <PropertyStatusBar property={listing} />

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-[#0B132B]">
                            <FileText className="h-3.5 w-3.5 text-[#D4AF37]" /> Brochure
                          </span>
                          <span className="flex items-center gap-1 text-[#0B132B]">
                            <Presentation className="h-3.5 w-3.5 text-[#2563EB]" /> PPT Deck
                          </span>
                        </div>
                        <span className="font-semibold text-[#2563EB]">
                          Open 4D Tour & Assets →
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Founder, Director & CEO 3D Glass Executive Showcase */}
        <FounderLeadershipSection />

        {/* Executive Client & Manager Advisory + Launch Posters & Templates */}
        <AdvisoryAndPostersSection />

        {/* Interactive Client & Employee Lead + Marketing Banner Templates */}
        <CinematicBannerTemplates />

        {/* Country Market Intelligence Pulse */}
        <section>
          <div className="mb-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0B132B]">
              <TrendingUp className="h-5 w-5 text-[#D4AF37]" />
              Global Market Intelligence Pulse
            </h3>
            <p className="text-xs text-slate-500">
              Country-wise yield benchmarks and regulatory verification standards
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_PULSE.map((m) => (
              <div key={m.market} className="glass-light glass-3d-card rounded-2xl p-4">
                <div className="text-sm font-bold text-[#0B132B]">{m.market}</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl font-bold text-emerald-600">{m.yield}</span>
                  <span className="text-xs font-semibold text-[#2563EB]">{m.growth}</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-500">Standard: {m.standard}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Mortgage & Affordability Calculator */}
        <MortgageCalculatorWidget />
      </main>

      {/* Global Luxury Footer + Mobile App Download */}
      <LuxuryFooter />

      {/* Floating Compare Tray */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-full bg-[#0B132B] px-4 py-2.5 text-xs font-semibold text-white shadow-xl ring-2 ring-[#D4AF37]/60">
          <Scale className="h-4 w-4 text-[#D4AF37]" />
          <span>{compareItems.length}/3 Selected</span>
          <button
            onClick={() => setShowCompare(true)}
            className="rounded-full bg-[#D4AF37] px-3 py-1 font-bold text-[#0B132B]"
          >
            Compare
          </button>
          <button onClick={() => setCompareIds([])} className="text-slate-400 hover:text-white">
            Clear
          </button>
        </div>
      )}

      {showCompare && <CompareModal items={compareItems} onClose={() => setShowCompare(false)} />}

      {selectedSubmission && (
        <PropertyDetailModal
          property={toPropertyListing(selectedSubmission)}
          assets={selectedSubmission.assets}
          developerName={selectedSubmission.developerName}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
      <WhatsAppAgentWidget />
    </div>
  );
}
