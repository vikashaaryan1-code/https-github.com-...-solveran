'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { API_BASE, fetchOutreachLogs, type OutreachLogDTO } from '@/lib/api';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';
import { Megaphone, Sparkles, CheckCircle2, Globe, Mail, PhoneCall, MessageSquare } from 'lucide-react';

const PIPELINE_STAGES = [
  {
    title: 'Competitor & Trend Research',
    agent: 'MARKETING_STRATEGIST_AGENT',
    preview: 'Analyzed 42 luxury Dubai & Mumbai reels. Top hook pattern: 3-sec skyline drone reveal + ROI overlay.',
  },
  {
    title: 'Hook & Script Generation',
    agent: 'SCRIPT_AGENT',
    preview: '"Looking for 7.8% rental yield in Dubai Hills? Step inside this turnkey 3BR pool villa..."',
  },
  {
    title: 'Multilingual Voiceover',
    agent: 'REELS_AGENT',
    preview: 'Generated EN-US, HI-IN, and AR-AE studio voice tracks synced to 28-second vertical cut.',
  },
  {
    title: 'Property Reel & Captions',
    agent: 'GRAPHIC_AGENT',
    preview: 'Rendered 9:16 vertical reel with Champagne Gold captions & SOLVÉRAN® Global Realty Group watermark.',
  },
  {
    title: 'Policy & Factual Check',
    agent: 'SEO_AGENT + AEO_AGENT',
    preview: 'Verified DLD Trakheesi QR & Fair Housing compliance. Zero unverified financial guarantees.',
  },
  {
    title: 'Authorized Account Publish',
    agent: 'SOCIAL_MEDIA_AGENT (L2)',
    preview: 'Ready in Level 2 Approval Queue for Instagram Reels, YouTube Shorts & LinkedIn.',
  },
];

interface GrowthItem {
  id: string;
  date: string;
  industry: string;
  geoMarket: string;
  seoTitle: string;
  geoAnswerSnippet: string;
  adChannels: string[];
  status: string;
}

export default function MarketingStudioPage() {
  const [selectedStage, setSelectedStage] = useState(0);
  const [growthFeed, setGrowthFeed] = useState<GrowthItem[]>([]);
  const [outreachLogs, setOutreachLogs] = useState<OutreachLogDTO[]>([]);
  const [industry, setIndustry] = useState('Hospitality & Luxury Resorts');
  const [geoMarket, setGeoMarket] = useState('India, UAE, UK & USA');

  const loadGrowth = async () => {
    try {
      const [res, logs] = await Promise.all([
        fetch(`${API_BASE}/growth`, { cache: 'no-store' }),
        fetchOutreachLogs(),
      ]);
      setOutreachLogs(logs);
      if (res.ok) {
        const json = await res.json();
        setGrowthFeed(json.data || []);
      }
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    loadGrowth();
  }, []);

  const triggerDailyRun = async () => {
    try {
      await fetch(`${API_BASE}/growth/daily-run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, geoMarket }),
      });
      await loadGrowth();
    } catch {
      // ignore offline
    }
  };

  const active = PIPELINE_STAGES[selectedStage];

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-luxury text-3xl font-semibold text-white">
              SOLVÉRAN® 18-Agent Content Factory, Daily SEO/GEO &amp; Lead-to-Marketing Studio
            </h1>
            <p className="text-xs text-slate-400">
              Automated Daily SEO, Generative Engine Optimization (`llms.txt` + FAQPage), Email/WhatsApp/Voice Calling &amp; Multi-Industry Ad Campaigns
            </p>
          </div>
          <button
            onClick={triggerDailyRun}
            className="btn-luxury-gold flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Run Daily SEO + GEO + Ads Cycle
          </button>
        </div>

        {/* Cinematic Lead & Marketing Banner Templates with Live A-to-Z Automation */}
        <CinematicBannerTemplates dark />

        {/* Live Automated Email, WhatsApp & AI Voice Outreach Log */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#E8C97A]">
              <PhoneCall className="h-5 w-5 text-[#C89B3C]" />
              Live Automated Email, WhatsApp &amp; AI Voice Outreach Log ({outreachLogs.length})
            </h2>
            <button
              onClick={loadGrowth}
              className="rounded-lg border border-[#C89B3C]/40 px-3 py-1 text-xs font-semibold text-[#E8C97A] hover:bg-white/10"
            >
              Refresh Feed
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {outreachLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1.5 text-[#E8C97A]">
                    {log.channel === 'EMAIL' && <Mail className="h-3.5 w-3.5 text-[#C89B3C]" />}
                    {log.channel === 'WHATSAPP' && <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />}
                    {log.channel === 'VOICE_CALL' && <PhoneCall className="h-3.5 w-3.5 text-amber-400" />}
                    {log.channel === 'LEAD_TO_MARKETING' && <Megaphone className="h-3.5 w-3.5 text-[#C89B3C]" />}
                    {log.channel} • {log.recipientName}
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                    {log.status}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-400">{log.recipientContact} • {log.countryCode}</div>
                <div className="mt-1.5 text-slate-200">{log.subjectOrScript}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Ad Budget Guardrails */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Approved Monthly Cap</div>
            <div className="mt-1 text-2xl font-bold text-white">₹1,00,000</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Spent (42.5%)</div>
            <div className="mt-1 text-2xl font-bold text-[#D4AF37]">₹42,500</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Attributed Leads</div>
            <div className="mt-1 text-2xl font-bold text-emerald-400">186</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Active SEO/GEO Cycles</div>
            <div className="mt-1 text-2xl font-bold text-[#06B6D4]">{growthFeed.length}</div>
          </div>
        </section>

        {/* Cross-Industry Daily SEO/GEO Campaign Generator */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#D4AF37]">
            <Globe className="h-5 w-5" />
            Daily Automated SEO, GEO &amp; Cross-Industry Ads Feed
          </h2>
          <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            >
              <option>Hospitality &amp; Luxury Resorts</option>
              <option>Commercial IT Parks &amp; Offices</option>
              <option>Industrial, Warehousing &amp; Logistics</option>
              <option>Healthcare &amp; Institutional Real Estate</option>
              <option>Luxury Residential &amp; Villas</option>
            </select>
            <input
              value={geoMarket}
              onChange={(e) => setGeoMarket(e.target.value)}
              placeholder="Target Geography (e.g., Dubai, Mumbai, London)"
              className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <button
              onClick={triggerDailyRun}
              className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
            >
              Launch Cross-Industry Campaign
            </button>
          </div>

          <div className="space-y-3">
            {growthFeed.map((g) => (
              <div key={g.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#D4AF37]">
                  <span>{g.industry} • {g.geoMarket}</span>
                  <span className="text-emerald-400">{g.date} • {g.status}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-white">{g.seoTitle}</div>
                <div className="mt-1 text-xs text-slate-300">GEO Answer Snippet: {g.geoAnswerSnippet}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {g.adChannels.map((ch) => (
                    <span key={ch} className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Content Factory Pipeline */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-[#2563EB]" />
            <h2 className="text-lg font-bold">Automated Content Pipeline (Click any stage)</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PIPELINE_STAGES.map((stage, i) => (
              <button
                key={stage.title}
                onClick={() => setSelectedStage(i)}
                className={`rounded-xl border p-4 text-left transition ${
                  selectedStage === i
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#D4AF37]">
                  <span>Stage {i + 1}</span>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <div className="mt-1 text-sm font-bold text-white">{stage.title}</div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-400">{stage.agent}</div>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-white/15 bg-slate-950/70 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              AI Stage Output — {active.title}
            </div>
            <p className="mt-1.5 text-sm text-slate-200">{active.preview}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
