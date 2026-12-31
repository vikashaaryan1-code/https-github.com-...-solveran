'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import {
  approveSubmission,
  dispatchOutreach,
  fetchBookings,
  fetchLeads,
  fetchOutreachLogs,
  fetchSubmissions,
  updateLeadStage,
  updateReraNumber,
  type BookingDTO,
  type LeadDTO,
  type OutreachChannel,
  type OutreachLogDTO,
  type PropertyCategory,
  type SubmissionDTO,
} from '@/lib/api';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Presentation,
  Globe,
  Users,
  CalendarCheck,
  Images,
  Mail,
  MessageSquare,
  PhoneCall,
  Megaphone,
} from 'lucide-react';

const COUNTRY_CONFIGS = [
  { code: 'IN', name: 'India', currency: 'INR', regulator: 'RERA (State)', privacy: 'DPDP Act 2023' },
  { code: 'AE', name: 'UAE', currency: 'AED', regulator: 'DLD / RERA Trakheesi QR', privacy: 'UAE PDPL' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', regulator: 'NTSELAT / EPC / AML', privacy: 'UK GDPR' },
  { code: 'US', name: 'United States', currency: 'USD', regulator: 'RESO Web API / Fair Housing', privacy: 'US State Privacy' },
];

const CATEGORIES: ('ALL' | PropertyCategory)[] = [
  'ALL',
  'RESIDENTIAL',
  'LUXURY_VILLA',
  'OFF_PLAN',
  'COMMERCIAL',
  'PLOTS_LAND',
];

export default function MasterAdminPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN']}>
      <MasterAdminInner />
    </RoleGuard>
  );
}

function MasterAdminInner() {
  const [submissions, setSubmissions] = useState<SubmissionDTO[]>([]);
  const [leads, setLeads] = useState<LeadDTO[]>([]);
  const [bookings, setBookings] = useState<BookingDTO[]>([]);
  const [outreachLogs, setOutreachLogs] = useState<OutreachLogDTO[]>([]);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | PropertyCategory>('ALL');
  const [rejectionNotes, setRejectionNotes] = useState<Record<string, string>>({});
  const [reraEdits, setReraEdits] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');

  const load = async () => {
    try {
      const [subRes, leadRes, bkRes, outRes] = await Promise.all([
        fetchSubmissions('ALL'),
        fetchLeads(),
        fetchBookings(),
        fetchOutreachLogs(),
      ]);
      setSubmissions(subRes.items || []);
      setLeads(Array.isArray(leadRes) ? leadRes : []);
      setBookings(Array.isArray(bkRes) ? bkRes : []);
      setOutreachLogs(Array.isArray(outRes) ? outRes : []);
    } catch {
      // graceful fallback if API is offline
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDecision = async (id: string, decision: 'APPROVED' | 'REJECTED') => {
    try {
      const reason = decision === 'REJECTED' ? rejectionNotes[id] || 'Incomplete collateral or compliance check' : undefined;
      await approveSubmission(id, decision, reason);
      setToast(
        decision === 'APPROVED'
          ? 'Approved! Listing is now LIVE in Public Marketplace categories.'
          : 'Submission rejected with feedback sent to Developer.'
      );
      await load();
    } catch {
      setToast('Error updating approval. Ensure Core API (port 4000) is running.');
    }
  };

  const handleLeadStage = async (id: string, stage: LeadDTO['stage']) => {
    await updateLeadStage(id, stage);
    await load();
  };

  const handleSaveRera = async (id: string) => {
    const val = (reraEdits[id] ?? '').trim();
    if (!val) return;
    try {
      await updateReraNumber(id, val);
      setToast(`RERA / Authority Number updated to "${val}".`);
      await load();
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Failed to update RERA number.');
    }
  };

  const handleLeadOutreach = async (lead: LeadDTO, channel: OutreachChannel) => {
    const res = await dispatchOutreach({
      channel,
      recipientName: lead.name,
      recipientContact: lead.contact,
      propertyTitle: lead.propertyTitle || 'SOLVÉRAN® Private Estates',
      countryCode: lead.countryCode || 'AE',
      leadId: lead.id,
    });
    if (channel === 'VOICE_CALL' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(
        new SpeechSynthesisUtterance(
          `Hello ${lead.name}, this is SOLVÉRAN Global Realty Group AI Concierge following up on ${lead.propertyTitle || 'your inquiry'}.`
        )
      );
    }
    setToast(`${res.channel} (${res.status}) executed for ${lead.name}.`);
    await load();
  };

  const visible = submissions.filter(
    (s) =>
      (statusFilter === 'ALL' || s.approvalStatus === statusFilter) &&
      (categoryFilter === 'ALL' || s.category === categoryFilter)
  );
  const pendingCount = submissions.filter((s) => s.approvalStatus === 'PENDING_APPROVAL').length;

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-luxury flex items-center gap-2 text-3xl font-semibold text-white">
              <ShieldCheck className="h-6 w-6 text-[#C89B3C]" />
              SOLVÉRAN® Master Admin &amp; Approval Center
            </h1>
            <p className="text-xs text-slate-400">
              Review Developer PPTs, Brochures, Banners &amp; Images by Category. Only Approved items publish to Marketplace.
            </p>
          </div>
          {toast && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300">
              {toast}
            </div>
          )}
        </div>

        {/* KPIs */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Pending Developer Approvals</div>
            <div className="mt-1 text-2xl font-bold text-amber-400">{pendingCount}</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Approved & Live Listings</div>
            <div className="mt-1 text-2xl font-bold text-emerald-400">
              {submissions.filter((s) => s.approvalStatus === 'APPROVED').length}
            </div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Captured Leads (CRM)</div>
            <div className="mt-1 text-2xl font-bold text-[#06B6D4]">{leads.length}</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Active Reservations</div>
            <div className="mt-1 text-2xl font-bold text-[#E8C97A]">{bookings.length}</div>
          </div>
        </section>

        {/* Category Breakdown Strip */}
        <section className="glass-dark rounded-2xl p-4">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Filter by Category
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'ALL'
                  ? submissions.length
                  : submissions.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    categoryFilter === cat
                      ? 'bg-[#C89B3C] text-[#0D0F14]'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {cat.replace('_', ' ')} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* Approval Queue */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Developer Submissions Approval Queue ({visible.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                    statusFilter === st ? 'bg-[#2563EB] text-white' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {visible.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 lg:flex-row lg:items-center"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={s.assets.bannerUrl}
                    alt={s.title}
                    className="h-16 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E8C97A]">
                      <span>{s.category}</span>
                      <span>•</span>
                      <span>{s.city}, {s.countryCode}</span>
                      <span>•</span>
                      <span>{s.developerName}</span>
                      {s.franchiseName && (
                        <>
                          <span>•</span>
                          <span className="text-[#06B6D4]">{s.franchiseName}</span>
                        </>
                      )}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">{s.title}</div>
                    <div className="mt-1 text-xs text-slate-300">{s.aiSummary}</div>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
                      <span className="flex items-center gap-1">
                        <Images className="h-3 w-3 text-emerald-400" /> {s.assets.images?.length || 1} Image(s)
                      </span>
                      <a href={s.assets.brochureUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 underline">
                        <FileText className="h-3 w-3 text-[#C89B3C]" /> Brochure PDF
                      </a>
                      <a href={s.assets.pptUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 underline">
                        <Presentation className="h-3 w-3 text-[#2563EB]" /> PPT Deck
                      </a>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={reraEdits[s.id] ?? s.reraNumber ?? ''}
                          onChange={(e) => setReraEdits((prev) => ({ ...prev, [s.id]: e.target.value }))}
                          placeholder="RERA / Permit #"
                          className="w-36 rounded border border-white/20 bg-slate-900 px-2 py-1 text-[11px] text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRera(s.id)}
                          className="rounded bg-[#2563EB] px-2 py-1 text-[10px] font-bold text-white hover:bg-blue-500"
                        >
                          Update RERA
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex shrink-0 items-center gap-2">
                    {s.approvalStatus !== 'APPROVED' && (
                      <button
                        onClick={() => handleDecision(s.id, 'APPROVED')}
                        className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Approve & Publish
                      </button>
                    )}
                    {s.approvalStatus !== 'REJECTED' && (
                      <button
                        onClick={() => handleDecision(s.id, 'REJECTED')}
                        className="flex items-center gap-1 rounded-lg bg-rose-600/80 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-500"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Reject
                      </button>
                    )}
                    {s.approvalStatus === 'PENDING_APPROVAL' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-1 text-[10px] font-bold text-amber-300">
                        <Clock className="h-3 w-3" /> PENDING
                      </span>
                    )}
                  </div>
                  {s.approvalStatus !== 'REJECTED' && (
                    <input
                      type="text"
                      value={rejectionNotes[s.id] || ''}
                      onChange={(e) =>
                        setRejectionNotes((prev) => ({ ...prev, [s.id]: e.target.value }))
                      }
                      placeholder="Optional rejection reason..."
                      className="w-56 rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1 text-[11px] text-white"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Leads & Bookings */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="glass-dark rounded-2xl p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold">
              <Users className="h-4 w-4 text-[#06B6D4]" />
              Live Buyer Leads ({leads.length})
            </h2>
            {leads.length === 0 ? (
              <p className="text-xs text-slate-400">No leads captured yet.</p>
            ) : (
              <div className="space-y-2.5">
                {leads.map((l) => (
                  <div key={l.id} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-white">{l.name} • {l.contact}</div>
                        <div className="text-slate-400">{l.propertyTitle || l.countryCode} (AI Score: {l.ai_score})</div>
                      </div>
                      <select
                        value={l.stage}
                        onChange={(e) => handleLeadStage(l.id, e.target.value as LeadDTO['stage'])}
                        className="rounded-lg border border-white/15 bg-slate-900 px-2 py-1 text-[11px] text-white"
                      >
                        <option value="NEW_LEAD">NEW_LEAD</option>
                        <option value="QUALIFIED">QUALIFIED</option>
                        <option value="SITE_VISIT_SCHEDULED">SITE_VISIT_SCHEDULED</option>
                        <option value="OFFER_SUBMITTED">OFFER_SUBMITTED</option>
                        <option value="CLOSED_WON">CLOSED_WON</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-2">
                      <button
                        type="button"
                        onClick={() => handleLeadOutreach(l, 'EMAIL')}
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold text-[#E8C97A] hover:bg-white/20"
                      >
                        <Mail className="h-3 w-3" /> Email
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLeadOutreach(l, 'WHATSAPP')}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/30"
                      >
                        <MessageSquare className="h-3 w-3" /> WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLeadOutreach(l, 'VOICE_CALL')}
                        className="inline-flex items-center gap-1 rounded-md bg-[#C89B3C]/20 px-2 py-1 text-[10px] font-semibold text-[#E8C97A] hover:bg-[#C89B3C]/30"
                      >
                        <PhoneCall className="h-3 w-3" /> AI Call
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLeadOutreach(l, 'LEAD_TO_MARKETING')}
                        className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-1 text-[10px] font-semibold text-amber-300 hover:bg-amber-500/30"
                      >
                        <Megaphone className="h-3 w-3" /> Lead → Marketing
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="glass-dark rounded-2xl p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold">
              <CalendarCheck className="h-4 w-4 text-[#C89B3C]" />
              Unit Reservations ({bookings.length}) &amp; Auto-Outreach ({outreachLogs.length})
            </h2>
            {bookings.length === 0 ? (
              <p className="text-xs text-slate-400">No unit reservations yet. Buyers can reserve from Marketplace.</p>
            ) : (
              <div className="space-y-2.5">
                {bookings.map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                    <div>
                      <div className="font-bold text-white">{b.property_title || b.property_id}</div>
                      <div className="text-slate-400">Buyer: {b.buyer_name}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#E8C97A]">
                        {b.currency} {b.booking_amount.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-emerald-300">{b.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {outreachLogs.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C89B3C]">
                  Recent Automated Mail / WhatsApp / Voice Log
                </div>
                {outreachLogs.slice(0, 3).map((o) => (
                  <div key={o.id} className="rounded-lg bg-white/5 px-3 py-2 text-[11px] text-slate-300">
                    <span className="font-bold text-[#E8C97A]">[{o.channel}]</span> {o.recipientName} — {o.status}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Country Adapters */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Globe className="h-5 w-5 text-[#2563EB]" />
            Country Compliance Adapters
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COUNTRY_CONFIGS.map((cfg) => (
              <div key={cfg.code} className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
                <div className="font-bold text-white">{cfg.name} ({cfg.code})</div>
                <div className="mt-1 text-[#E8C97A]">{cfg.currency}</div>
                <div className="mt-1 text-slate-300">{cfg.regulator}</div>
                <div className="text-slate-400">{cfg.privacy}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
