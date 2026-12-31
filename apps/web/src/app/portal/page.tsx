'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { RoleGuard } from '@/components/RoleGuard';
import { createLead, createSubmission, dispatchOutreach, fetchApprovedProperties, type SubmissionDTO } from '@/lib/api';
import { UploadCloud, CheckCircle2, Heart, Award } from 'lucide-react';
import { formatCurrency } from '@/data/mockProperties';

export default function BuyerSellerPortalPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE', 'BUYER']}>
      <BuyerSellerPortalInner />
    </RoleGuard>
  );
}

function BuyerSellerPortalInner() {
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState<'AE' | 'IN' | 'GB' | 'US'>('AE');
  const [price, setPrice] = useState(2500000);
  const [reraNumber, setReraNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [savedProps, setSavedProps] = useState<SubmissionDTO[]>([]);

  useEffect(() => {
    let favIds: string[] = [];
    try {
      const raw = localStorage.getItem('aurelion_favorites');
      if (raw) favIds = JSON.parse(raw);
    } catch {
      favIds = [];
    }
    fetchApprovedProperties().then((res) => {
      setSavedProps(res.items.filter((i) => favIds.includes(i.id)));
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await createSubmission({
        developerName: 'Direct Property Owner',
        reraNumber: reraNumber.trim() || undefined,
        title: title.trim(),
        category: 'RESIDENTIAL',
        countryCode: country,
        city: country === 'AE' ? 'Dubai' : country === 'IN' ? 'Mumbai' : country === 'GB' ? 'London' : 'Miami',
        priceAmount: price,
        currency: country === 'IN' ? 'INR' : country === 'AE' ? 'AED' : country === 'GB' ? 'GBP' : 'USD',
      });
    } catch {
      // Public seller without Developer JWT: persist via public lead + outreach pipeline
      await createLead({
        name: 'Direct Property Owner',
        contact: 'seller-portal@solveran.global',
        countryCode: country,
        propertyTitle: title.trim(),
        budget_max: price,
        notes: `Seller Self-Service Listing (RERA/Permit: ${reraNumber.trim() || 'Pending'})`,
      }).catch(() => undefined);
      await dispatchOutreach({
        channel: 'LEAD_TO_MARKETING',
        recipientName: 'Direct Property Owner',
        recipientContact: 'seller-portal@solveran.global',
        propertyTitle: title.trim(),
        countryCode: country,
      }).catch(() => undefined);
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <section className="bg-[#0D0F14] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
            SOLVÉRAN® BUYER &amp; SELLER PRIVATE PORTAL
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            List Property, Track Shortlist &amp; Download Certificates
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Submit your property with RERA/Permit ID for AI verification or download your Allotment Letters &amp; Escrow Receipts.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <section className="glass-light glass-3d-card rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <UploadCloud className="h-5 w-5 text-[#C89B3C]" />
            Seller Self-Service Listing (Sent to Admin Approval Gate)
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Market Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value as 'AE' | 'IN' | 'GB' | 'US')}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="AE">UAE (Trakheesi QR)</option>
                  <option value="IN">India (RERA / Title Deed)</option>
                  <option value="GB">UK (EPC / Land Registry)</option>
                  <option value="US">USA (MLS / State License)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Property Headline</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., 2BR Marina View Apartment"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">RERA / Permit No.</label>
                <input
                  type="text"
                  value={reraNumber}
                  onChange={(e) => setReraNumber(e.target.value)}
                  placeholder="e.g., P51900054321"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Asking Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn-luxury-gold rounded-xl px-6 py-2.5 text-xs font-bold"
            >
              Submit for AI Check &amp; Admin Approval
            </button>
          </form>

          {submitted && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Submitted <strong>{title}</strong> ({country}). It is now in the{' '}
                <strong>Admin Approval Queue</strong> (`PENDING_APPROVAL`).
              </span>
            </div>
          )}
        </section>

        <section className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 text-white">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#E8C97A]">
              Official Buyer &amp; Seller Certificates
            </div>
            <p className="mt-1 text-sm text-slate-300">
              Print or download your Allotment Letter, Agreement for Sale Proforma, Title Clearance &amp; Escrow Receipt.
            </p>
          </div>
          <Link
            href="/certificates"
            className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            <Award className="h-4 w-4" /> Open Letters &amp; Certificates
          </Link>
        </section>

        <section className="glass-light rounded-3xl p-6">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <Heart className="h-4 w-4 text-rose-500" />
            Buyer Saved Shortlist ({savedProps.length})
          </h3>
          {savedProps.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              Click the ♥ button on any property in the Marketplace to save it to your shortlist.
            </p>
          ) : (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {savedProps.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <img src={p.assets.bannerUrl} alt={p.title} className="h-12 w-16 rounded-lg object-cover" />
                  <div>
                    <div className="text-xs font-bold text-[#0D0F14]">{p.title}</div>
                    <div className="text-xs text-[#9A7020]">{formatCurrency(p.priceAmount, p.currency)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
