'use client';

import { useState } from 'react';
import type { PropertyListing } from '@aurelion/shared';
import { formatCurrency } from '@/data/mockProperties';
import { createBooking, createLead, dispatchOutreach } from '@/lib/api';
import { placeOrderOfflineSafe } from '@/lib/offlineQueue';
import { PropertyStatusBar } from './PropertyStatusBar';
import { DigitalTwinViewer } from './DigitalTwinViewer';
import {
  X,
  Box,
  Calculator,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Presentation,
  CalendarCheck,
  ShieldCheck,
} from 'lucide-react';

export function PropertyDetailModal({
  property,
  assets,
  developerName,
  franchiseName,
  onClose,
}: {
  property: PropertyListing;
  assets?: {
    bannerUrl: string;
    images: string[];
    brochureUrl: string;
    pptUrl: string;
    digitalTwinUrl?: string;
  };
  developerName?: string;
  franchiseName?: string;
  onClose: () => void;
}) {
  const gallery = assets?.images?.length ? assets.images : [property.imageUrl];
  const [activeImage, setActiveImage] = useState(assets?.bannerUrl || gallery[0]);
  const [twinMode, setTwinMode] = useState<'PROPOSED_3D' | 'ACTUAL_SITE'>(
    property.isOffPlan ? 'PROPOSED_3D' : 'ACTUAL_SITE'
  );
  const [downPaymentPct, setDownPaymentPct] = useState(25);

  const [buyerName, setBuyerName] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [actionMsg, setActionMsg] = useState('');
  const [actionErr, setActionErr] = useState('');
  const [busy, setBusy] = useState(false);

  const annualRent = property.estimatedMonthlyRent * 12;
  const grossYield = ((annualRent / property.priceAmount) * 100).toFixed(2);
  const netAnnualIncome = annualRent * 0.82;
  const netYield = ((netAnnualIncome / property.priceAmount) * 100).toFixed(2);
  const paybackYears = (property.priceAmount / netAnnualIncome).toFixed(1);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerContact.trim()) return;
    setBusy(true);
    setActionErr('');
    setActionMsg('');
    try {
      await createLead({
        name: buyerName.trim(),
        contact: buyerContact.trim(),
        countryCode: property.countryCode,
        propertyId: property.id,
        propertyTitle: property.title,
        budget_max: property.priceAmount,
        notes: 'Requested brochure/PPT & private viewing from Marketplace.',
      }).catch(() => null);
      await dispatchOutreach({
        channel: 'EMAIL',
        recipientName: buyerName.trim(),
        recipientContact: buyerContact.trim(),
        propertyTitle: property.title,
        countryCode: property.countryCode,
      });
      setActionMsg('Inquiry & Site Visit request sent! Automated Email/WhatsApp Dossier & AI Concierge follow-up dispatched.');
      setBuyerName('');
      setBuyerContact('');
    } catch {
      setActionErr('Could not submit inquiry. Ensure Core API is running on port 4000.');
    } finally {
      setBusy(false);
    }
  };

  const handleReserve = async () => {
    setBusy(true);
    setActionErr('');
    setActionMsg('');
    try {
      const tokenAmount = Math.round(property.priceAmount * 0.02);
      try {
        const booking = await createBooking({
          property_id: property.id,
          property_title: property.title,
          buyer_name: buyerName.trim() || 'Verified Marketplace Buyer',
          booking_amount: tokenAmount,
          currency: property.currency,
        });
        setActionMsg(
          `Unit Reserved! Booking ID: ${booking.id.slice(0, 8).toUpperCase()} (${formatCurrency(
            tokenAmount,
            property.currency
          )} token hold).`
        );
      } catch {
        const offlineRes = await placeOrderOfflineSafe({
          propertyId: property.id,
          propertyTitle: property.title,
          bookingAmount: tokenAmount,
          currency: property.currency,
          buyerName: buyerName.trim() || 'Verified Marketplace Buyer',
        });
        setActionMsg(
          `Offline Mode: Order Saved (${offlineRes.order.idempotencyKey}) — Will auto-sync when internet returns!`
        );
      }
    } catch (err) {
      setActionErr(err instanceof Error ? err.message : 'Reservation failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-30 rounded-full bg-white/90 p-2 text-[#0D0F14] shadow hover:bg-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-72 w-full bg-slate-900">
          {twinMode === 'PROPOSED_3D' && property.hasDigitalTwin ? (
            <DigitalTwinViewer isOffPlan={property.isOffPlan} defaultImageUrl={property.imageUrl} />
          ) : (
            <img
              src={activeImage}
              alt={property.title}
              className="h-full w-full object-cover opacity-95"
            />
          )}
          <div className="absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setTwinMode('ACTUAL_SITE')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                twinMode === 'ACTUAL_SITE' ? 'bg-[#0D0F14] text-[#E8C97A]' : 'bg-white/90 text-[#0D0F14]'
              }`}
            >
              Actual Site Progress ({property.completionPercentage}%)
            </button>
            {property.hasDigitalTwin && (
              <button
                onClick={() => setTwinMode('PROPOSED_3D')}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  twinMode === 'PROPOSED_3D' ? 'bg-[#C89B3C] text-[#0D0F14]' : 'bg-white/90 text-[#0D0F14]'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                Proposed 3D Digital Twin
              </button>
            )}
          </div>
          {property.isOffPlan && twinMode === 'PROPOSED_3D' && (
            <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5 rounded-lg bg-amber-500/95 px-3 py-1 text-xs font-semibold text-white">
              <AlertTriangle className="h-3.5 w-3.5" />
              Conceptual 3D Model
            </div>
          )}
        </div>

        {/* Multi-Image Thumbnail Strip */}
        {gallery.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-b border-slate-100 bg-slate-50 px-6 py-2.5">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => {
                  setTwinMode('ACTUAL_SITE');
                  setActiveImage(imgUrl);
                }}
                className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  activeImage === imgUrl && twinMode === 'ACTUAL_SITE'
                    ? 'border-[#C89B3C]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt={`Gallery ${idx + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                {property.city}, {property.countryCode}
                {developerName ? ` • ${developerName}` : ''}
                {franchiseName ? ` • ${franchiseName}` : ''}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#0B132B]">{property.title}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {property.bedrooms} Beds • {property.bathrooms} Baths •{' '}
                {property.areaValue.toLocaleString()} {property.areaUnit.replace('_', ' ')}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#0B132B]">
                {formatCurrency(property.priceAmount, property.currency)}
              </div>
              <div className="mt-1 flex items-center justify-end gap-1 text-xs text-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5" />
                AI Est. Value: {formatCurrency(property.aiEstimatedValue, property.currency)} (
                {Math.round(property.aiValuationConfidence * 100)}% conf.)
              </div>
            </div>
          </div>

          {/* Developer Uploaded Collateral (Brochure PDF & PPT Deck) */}
          {assets && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-xs font-bold text-[#0B132B]">Developer Collateral:</span>
              <a
                href={
                  assets.brochureUrl?.includes('aurelion.global')
                    ? `http://localhost:4000/api/v1/collateral/${property.id}/brochure`
                    : assets.brochureUrl
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0B132B] shadow-xs ring-1 ring-slate-200 hover:bg-slate-100"
              >
                <FileText className="h-3.5 w-3.5 text-[#D4AF37]" />
                Brochure (PDF)
              </a>
              <a
                href={
                  assets.pptUrl?.includes('aurelion.global')
                    ? `http://localhost:4000/api/v1/collateral/${property.id}/deck`
                    : assets.pptUrl
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0B132B] shadow-xs ring-1 ring-slate-200 hover:bg-slate-100"
              >
                <Presentation className="h-3.5 w-3.5 text-[#2563EB]" />
                Investor Pitch (PPT)
              </a>
            </div>
          )}

          {/* 4-Axis Independent Status Engine */}
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              4-Axis Property Status Engine
            </h3>
            <PropertyStatusBar property={property} />
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {property.authorityBadgeLabel}
            </p>
          </div>

          {/* Investment Calculator */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B132B]">
                <Calculator className="h-4 w-4 text-[#2563EB]" />
                AI Investment Intelligence Calculator
              </h3>
              <label className="flex items-center gap-2 text-xs text-slate-600">
                Down Payment: <strong>{downPaymentPct}%</strong>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="accent-[#2563EB]"
                />
              </label>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-3 shadow-xs">
                <div className="text-[11px] text-slate-500">Est. Monthly Rent</div>
                <div className="text-base font-bold text-[#0B132B]">
                  {formatCurrency(property.estimatedMonthlyRent, property.currency)}
                </div>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-xs">
                <div className="text-[11px] text-slate-500">Gross Rental Yield</div>
                <div className="text-base font-bold text-emerald-600">{grossYield}%</div>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-xs">
                <div className="text-[11px] text-slate-500">Net Rental Yield</div>
                <div className="text-base font-bold text-[#2563EB]">{netYield}%</div>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-xs">
                <div className="text-[11px] text-slate-500">Est. Payback</div>
                <div className="text-base font-bold text-[#0B132B]">{paybackYears} yrs</div>
              </div>
            </div>
          </div>

          {/* Direct Lead & Idempotent Booking */}
          <div className="rounded-xl border border-[#0B132B]/15 bg-[#0B132B]/[0.03] p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0B132B]">
              <CalendarCheck className="h-4 w-4 text-[#D4AF37]" />
              Schedule Private Viewing or Reserve Unit
            </h3>
            <form onSubmit={handleInquiry} className="grid gap-2.5 sm:grid-cols-3">
              <input
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Your Full Name"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-[#0B132B]"
              />
              <input
                required
                value={buyerContact}
                onChange={(e) => setBuyerContact(e.target.value)}
                placeholder="Phone / WhatsApp / Email"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-[#0B132B]"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 rounded-lg bg-[#0B132B] px-3 py-2 text-xs font-bold text-[#D4AF37] hover:bg-slate-800 disabled:opacity-50"
                >
                  Request Viewing
                </button>
                <button
                  type="button"
                  onClick={handleReserve}
                  disabled={busy}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-bold text-white hover:bg-blue-500 disabled:opacity-50"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Reserve (2%)
                </button>
              </div>
            </form>
            {actionMsg && <p className="mt-2 text-xs font-semibold text-emerald-700">{actionMsg}</p>}
            {actionErr && <p className="mt-2 text-xs font-semibold text-rose-600">{actionErr}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
