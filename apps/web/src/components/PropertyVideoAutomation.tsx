'use client';

import { useEffect, useState } from 'react';
import {
  Video,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Music,
  UploadCloud,
  RefreshCw,
  Play,
  Pause,
  Send,
  ShieldAlert,
} from 'lucide-react';

type VideoStatus = 'LIVE' | 'NEED_APPROVAL' | 'PENDING' | 'RERA_HOLD';

interface VideoJob {
  id: string;
  title: string;
  location: string;
  areaSqFt: number;
  priceLabel: string;
  reraNumber: string;
  status: VideoStatus;
  photos: { label: string; url: string }[];
  script: string;
  updatedAt: string;
}

const INITIAL_JOBS: VideoJob[] = [
  {
    id: 'vid-powai-3bhk',
    title: '3BHK Sky Residence • Powai',
    location: 'Powai, Mumbai',
    areaSqFt: 1050,
    priceLabel: '₹2.25 Cr',
    reraNumber: 'P51800054321',
    status: 'LIVE',
    photos: [
      { label: '01 · Building Exterior', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80' },
      { label: '02 · Bright Living Room', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' },
      { label: '03 · Open Kitchen', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80' },
      { label: '04 · Master Bedroom', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80' },
    ],
    script: 'New 3BHK in Powai. Size 1,050 sq ft. Walk into a bright living room & open kitchen. Price: ₹2.25 Cr.',
    updatedAt: '2 mins ago',
  },
  {
    id: 'vid-andheri-2bhk',
    title: '2BHK Luxury Suite • Andheri West',
    location: 'Andheri West, Mumbai',
    areaSqFt: 840,
    priceLabel: '₹1.60 Cr',
    reraNumber: 'P51800099112',
    status: 'NEED_APPROVAL',
    photos: [
      { label: '01 · Tower Facade', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80' },
      { label: '02 · Living & Lounge', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' },
    ],
    script: 'Ready 2BHK in Andheri West. 840 sq ft carpet area. RERA verified. Price: ₹1.60 Cr.',
    updatedAt: 'Just now',
  },
  {
    id: 'vid-thane-4bhk',
    title: '4BHK Penthouse • Thane West',
    location: 'Thane, MMR',
    areaSqFt: 1920,
    priceLabel: '₹3.10 Cr',
    reraNumber: '',
    status: 'RERA_HOLD',
    photos: [
      { label: '01 · Living Deck', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80' },
    ],
    script: 'Hold: RERA Number missing. Add RERA registration to unlock 9:16 vertical reel.',
    updatedAt: 'On Hold',
  },
];

export function PropertyVideoAutomation() {
  const [jobs, setJobs] = useState<VideoJob[]>(INITIAL_JOBS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_JOBS[0].id);
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [captionLang, setCaptionLang] = useState<'EN' | 'HINGLISH'>('HINGLISH');

  // New Listing Form
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('Powai, Mumbai');
  const [newArea, setNewArea] = useState(1250);
  const [newPrice, setNewPrice] = useState('₹2.40 Cr');
  const [newRera, setNewRera] = useState('P51900077889');
  const [toast, setToast] = useState('');

  const selected = jobs.find((j) => j.id === selectedId) ?? jobs[0];

  useEffect(() => {
    if (!playing || !selected.photos.length) return;
    const t = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % selected.photos.length);
    }, 2200);
    return () => clearInterval(t);
  }, [playing, selected]);

  const liveCount = jobs.filter((j) => j.status === 'LIVE').length;
  const approvalCount = jobs.filter((j) => j.status === 'NEED_APPROVAL').length;
  const pendingCount = jobs.filter((j) => j.status === 'PENDING' || j.status === 'RERA_HOLD').length;

  const handleGenerateReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const hasRera = newRera.trim().length >= 6;
    const created: VideoJob = {
      id: `vid-${Date.now()}`,
      title: newTitle.trim(),
      location: newLocation.trim() || 'Mumbai',
      areaSqFt: newArea,
      priceLabel: newPrice.trim() || '₹2.40 Cr',
      reraNumber: newRera.trim(),
      status: hasRera ? 'NEED_APPROVAL' : 'RERA_HOLD',
      photos: INITIAL_JOBS[0].photos,
      script: hasRera
        ? `New ${newTitle.trim()} in ${newLocation}. Size ${newArea} sq ft. AI sorted exterior-to-interior tour. Price: ${newPrice}.`
        : 'Video ON HOLD: RERA / Permit Number missing!',
      updatedAt: 'Generated in 4s',
    };
    setJobs((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setFrameIdx(0);
    setNewTitle('');
    setToast(
      hasRera
        ? 'AI sorted photos, wrote script & rendered 9:16 Vertical Reel! Ready for WhatsApp/Admin Approval.'
        : 'RERA Number missing — Video automatically placed ON HOLD for compliance.'
    );
  };

  const handleApprove = (id: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: 'LIVE', updatedAt: 'Published Live' } : j))
    );
    setToast('Approved! Vertical Reel published to Marketplace, Instagram & YouTube Shorts.');
  };

  const handlePriceUpdate = (id: string, updatedPrice: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? {
              ...j,
              priceLabel: updatedPrice,
              status: j.reraNumber ? 'NEED_APPROVAL' : 'RERA_HOLD',
              script: `Updated Price Alert! ${j.title} (${j.areaSqFt} sq ft) now at ${updatedPrice}.`,
              updatedAt: 'Auto-regenerated',
            }
          : j
      )
    );
    setToast(`Price updated to ${updatedPrice} — AI automatically regenerated the video & captions!`);
  };

  const handleAddRera = (id: string, rera: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? {
              ...j,
              reraNumber: rera,
              status: 'NEED_APPROVAL',
              script: `${j.title} (${j.areaSqFt} sq ft) • Verified RERA ${rera} • Price: ${j.priceLabel}.`,
              updatedAt: 'RERA Unlocked',
            }
          : j
      )
    );
    setToast(`RERA ${rera} verified — Video unlocked and moved to Approval Queue!`);
  };

  const currentPhoto = selected.photos[frameIdx % selected.photos.length] ?? selected.photos[0];

  return (
    <div className="space-y-6">
      {/* Live Video Pipeline Counters (From Video 1) */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Live Videos</div>
          <div className="mt-1 text-3xl font-bold text-emerald-400">{liveCount}</div>
          <div className="mt-1 text-[11px] text-slate-400">Synced with real listing photos</div>
        </div>
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Need Approval</div>
          <div className="mt-1 text-3xl font-bold text-[#E8C97A]">{approvalCount}</div>
          <div className="mt-1 text-[11px] text-slate-400">Waiting agent WhatsApp/Portal OK</div>
        </div>
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Video Pending / RERA Hold</div>
          <div className="mt-1 text-3xl font-bold text-rose-400">{pendingCount}</div>
          <div className="mt-1 text-[11px] text-slate-400">Blocked until RERA # is added</div>
        </div>
      </div>

      {/* Portfolio Progress & Zero-Hallucination Trust Strip (Video 121395) */}
      <div className="glass-light flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-xs">
        <div className="flex-1 min-w-[220px]">
          <div className="flex items-center justify-between font-bold text-[#0D0F14]">
            <span>Portfolio Video Coverage</span>
            <span>{liveCount} of {jobs.length} Live</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] to-emerald-500 transition-all"
              style={{ width: `${Math.round((liveCount / Math.max(1, jobs.length)) * 100)}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
            ✓ 100% Real Property Photos • Zero AI Hallucination
          </span>
          <button
            type="button"
            onClick={() => setCaptionLang((l) => (l === 'EN' ? 'HINGLISH' : 'EN'))}
            className="rounded-full bg-[#0D0F14] px-3 py-1 font-bold text-[#E8C97A]"
          >
            Captions: {captionLang === 'HINGLISH' ? 'Auto Hinglish' : 'English'}
          </button>
        </div>
      </div>

      {toast && (
        <div className="flex items-center justify-between rounded-2xl border border-[#C89B3C]/50 bg-[#0D0F14] px-4 py-3 text-xs font-semibold text-[#E8C97A]">
          <span>{toast}</span>
          <button onClick={() => setToast('')} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Photos-to-Video Generator + Listings Table */}
        <div className="space-y-6 lg:col-span-7">
          <form onSubmit={handleGenerateReel} className="glass-light space-y-4 rounded-3xl p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7020]">
              <UploadCloud className="h-4 w-4 text-[#C89B3C]" />
              Photos → AI Order → Script → 9:16 Vertical Reel
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Property Title (e.g., 3BHK Powai)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                required
              />
              <input
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="Location"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price (e.g., ₹2.40 Cr)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="number"
                value={newArea}
                onChange={(e) => setNewArea(Number(e.target.value))}
                placeholder="Area (sq ft)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                value={newRera}
                onChange={(e) => setNewRera(e.target.value)}
                placeholder="RERA # (Leave blank to test RERA Hold)"
                className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <button type="submit" className="btn-luxury-gold w-full rounded-xl py-2.5 text-xs font-bold">
              Auto-Sort Photos &amp; Generate 9:16 Vertical Reel
            </button>
          </form>

          {/* Listings Video Dashboard */}
          <div className="glass-light space-y-3 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-[#0D0F14]">
              Property Video Pipeline ({jobs.length})
            </h3>
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => {
                  setSelectedId(job.id);
                  setFrameIdx(0);
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  selected.id === job.id
                    ? 'border-[#C89B3C] bg-white shadow-md'
                    : 'border-slate-200 bg-white/70 hover:bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#0D0F14]">{job.title}</div>
                    <div className="text-[11px] text-slate-500">
                      {job.priceLabel} • {job.areaSqFt} sq ft •{' '}
                      {job.reraNumber ? `RERA: ${job.reraNumber}` : 'RERA Missing'}
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      job.status === 'LIVE'
                        ? 'bg-emerald-100 text-emerald-700'
                        : job.status === 'NEED_APPROVAL'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {job.status === 'NEED_APPROVAL' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApprove(job.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-500"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Approve &amp; Publish
                    </button>
                  )}
                  {job.status === 'RERA_HOLD' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddRera(job.id, 'P51700088123');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0D0F14] px-3 py-1 text-[11px] font-bold text-[#E8C97A]"
                    >
                      <ShieldAlert className="h-3 w-3" /> Add RERA # &amp; Unlock
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePriceUpdate(job.id, job.priceLabel === '₹2.25 Cr' ? '₹2.15 Cr' : '₹2.25 Cr');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <RefreshCw className="h-3 w-3" /> Simulate Price Drop → Auto-Regenerate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 9:16 Vertical Reel Live Player */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="glass-dark w-full max-w-[320px] overflow-hidden rounded-[2rem] border-2 border-[#C89B3C]/60 p-3 text-white shadow-2xl">
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
              <img
                src={currentPhoto.url}
                alt={currentPhoto.label}
                className="h-full w-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50" />

              {/* Top Overlay: SOLVÉRAN® Brand + Price Pill */}
              <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                <span className="rounded-lg bg-white/95 px-2 py-1 text-[10px] font-bold text-[#0D0F14]">
                  SOLVÉRAN®
                </span>
                <span className="rounded-full bg-[#C89B3C] px-2.5 py-1 text-[11px] font-bold text-[#0D0F14]">
                  {selected.priceLabel}
                </span>
              </div>

              {/* RERA Hold Overlay */}
              {selected.status === 'RERA_HOLD' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 p-4 text-center">
                  <AlertTriangle className="h-8 w-8 text-rose-400" />
                  <div className="mt-2 text-xs font-bold text-rose-300">VIDEO ON HOLD</div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    RERA Number Missing — Cannot Publish
                  </div>
                </div>
              )}

              {/* Bottom Overlay: Room Caption, RERA & Music */}
              <div className="absolute bottom-3 left-3 right-3 space-y-2">
                <div className="inline-block rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-bold text-[#E8C97A]">
                  {currentPhoto.label}
                </div>
                <div className="text-[11px] leading-snug text-white">
                  {captionLang === 'HINGLISH'
                    ? `${selected.title} sirf ${selected.priceLabel} mein (${selected.areaSqFt} sq ft) — asli property photos ke saath!`
                    : selected.script}
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-300">
                  <span>{selected.reraNumber ? `RERA: ${selected.reraNumber}` : 'RERA: PENDING'}</span>
                  <span className="flex items-center gap-1 text-[#E8C97A]">
                    <Music className="h-3 w-3" /> Luxury Ambient
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-xs">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold hover:bg-white/20"
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {playing ? 'Pause Reel' : 'Play Reel'}
              </button>
              <span className="text-[11px] text-[#C89B3C]">9:16 Vertical • {selected.updatedAt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
