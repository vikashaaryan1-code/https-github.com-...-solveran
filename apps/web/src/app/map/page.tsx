'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { formatCurrency } from '@/data/mockProperties';
import { fetchApprovedProperties, type SubmissionDTO } from '@/lib/api';
import { PropertyStatusBar } from '@/components/PropertyStatusBar';
import type { PropertyListing } from '@aurelion/shared';
import { MapPin, TrendingUp } from 'lucide-react';

const PIN_COORDS: Record<string, { top: string; left: string; yieldPct: string }> = {
  AE: { top: '48%', left: '58%', yieldPct: '7.8%' },
  IN: { top: '53%', left: '66%', yieldPct: '4.1%' },
  GB: { top: '31%', left: '46%', yieldPct: '4.8%' },
  US: { top: '46%', left: '24%', yieldPct: '6.0%' },
};

export default function GlobalMapPage() {
  const [items, setItems] = useState<SubmissionDTO[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');

  useEffect(() => {
    fetchApprovedProperties().then((res) => {
      setItems(res.items);
      if (res.items.length > 0) setSelectedId(res.items[0].id);
    });
  }, []);

  const active = items.find((p) => p.id === selectedId) ?? items[0];

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-3">
        {/* Interactive Map Canvas */}
        <div className="glass-dark relative h-[440px] overflow-hidden rounded-2xl p-6 lg:col-span-2">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.22),transparent_70%)]" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#E8C97A]">
              Worldwide Approved Property Pins ({items.length})
            </span>
            <span className="text-xs text-slate-400">PostGIS EPSG:4326</span>
          </div>

          {items.map((prop, idx) => {
            const base = PIN_COORDS[prop.countryCode] ?? { top: '50%', left: '50%', yieldPct: '5.5%' };
            const topOffset = `calc(${base.top} + ${(idx % 3) * 14 - 14}px)`;
            const leftOffset = `calc(${base.left} + ${(idx % 2) * 18 - 9}px)`;
            const isSelected = active?.id === prop.id;
            return (
              <button
                key={prop.id}
                onClick={() => setSelectedId(prop.id)}
                style={{ top: topOffset, left: leftOffset }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 text-xs font-bold shadow-lg transition ${
                  isSelected
                    ? 'z-20 scale-110 border-[#C89B3C] bg-[#C89B3C] text-[#0D0F14]'
                    : 'z-10 border-white/20 bg-[#0D0F14]/90 text-white hover:border-[#C89B3C]'
                }`}
              >
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5" />
                  {prop.city} ({base.yieldPct})
                </span>
              </button>
            );
          })}
        </div>

        {/* Property Intelligence Panel */}
        {active && (
          <aside className="glass-dark flex flex-col justify-between rounded-2xl p-5">
            <div className="space-y-4">
              <img
                src={active.assets.bannerUrl}
                alt={active.title}
                className="h-44 w-full rounded-xl object-cover"
              />
              <div>
                <div className="text-xs font-semibold text-[#E8C97A]">
                  {active.city}, {active.countryCode} • {active.category}
                </div>
                <h2 className="mt-1 text-base font-bold text-white">{active.title}</h2>
                <div className="mt-1 text-lg font-bold text-[#06B6D4]">
                  {formatCurrency(active.priceAmount, active.currency)}
                </div>
              </div>

              <div className="rounded-xl bg-white p-3 text-[#0D0F14]">
                <PropertyStatusBar
                  property={{
                    id: active.id,
                    localPropertyId: active.id,
                    countryCode: active.countryCode,
                    city: active.city,
                    locality: active.locality,
                    title: active.title,
                    transactionType: active.transactionType,
                    propertyType: 'APARTMENT',
                    availabilityStatus: active.availabilityStatus as PropertyListing['availabilityStatus'],
                    constructionStatus: active.constructionStatus as PropertyListing['constructionStatus'],
                    verificationStatus: active.verificationStatus as PropertyListing['verificationStatus'],
                    ownershipStatus: active.ownershipStatus as PropertyListing['ownershipStatus'],
                    authorityBadgeLabel: active.aiSummary,
                    priceAmount: active.priceAmount,
                    currency: active.currency,
                    areaValue: active.areaValue,
                    areaUnit: active.areaUnit,
                    bedrooms: active.bedrooms,
                    bathrooms: active.bathrooms,
                    amenities: [],
                    aiEstimatedValue: active.aiEstimatedValue,
                    aiValuationConfidence: active.aiValuationConfidence,
                    estimatedMonthlyRent: 0,
                    completionPercentage: active.completionPercentage,
                    hasDigitalTwin: Boolean(active.assets.digitalTwinUrl),
                    isOffPlan: active.category === 'OFF_PLAN',
                    lastStatusConfirmedAt: active.updatedAt,
                    imageUrl: active.assets.bannerUrl,
                  }}
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  Est. Gross Yield
                </span>
                <span className="font-bold text-emerald-400">
                  {PIN_COORDS[active.countryCode]?.yieldPct ?? '5.5%'}
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="mt-4 block w-full rounded-xl bg-[#2563EB] py-2.5 text-center text-xs font-bold text-white hover:bg-blue-500"
            >
              Inspect Full 3D & Valuation in Marketplace
            </Link>
          </aside>
        )}
      </main>
    </div>
  );
}
