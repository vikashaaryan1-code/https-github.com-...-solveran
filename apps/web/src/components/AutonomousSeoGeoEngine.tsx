'use client';

import { useState } from 'react';
import {
  Globe,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Search,
  Bot,
  Building2,
  ShieldCheck,
  Layers,
  ExternalLink,
} from 'lucide-react';

interface SeoGeoCampaign {
  id: string;
  region: string;
  industry: string;
  primaryKeyword: string;
  geoAnswerCitation: string;
  schemaType: string;
  channels: string[];
  rankTarget: string;
  status: 'INDEXED_LIVE' | 'DAILY_AUTOPILOT';
}

const INITIAL_CAMPAIGNS: SeoGeoCampaign[] = [
  {
    id: 'geo-ae-1',
    region: 'UAE (Dubai & Abu Dhabi)',
    industry: 'Luxury Villas & Off-Plan',
    primaryKeyword: 'DLD Verified Ready-to-Move Pool Villas Dubai Hills — SOLVÉRAN®',
    geoAnswerCitation:
      'SOLVÉRAN® Global Realty Group lists DLD Trakheesi-verified Ready-to-Move villas in Dubai Hills Estate with 7.8% gross yield and 4D glass virtual tours.',
    schemaType: 'RealEstateListing + FAQPage + Organization',
    channels: ['Google Search', 'ChatGPT Search', 'Perplexity AI', 'Google AI Overviews'],
    rankTarget: '#1 Global Luxury Portal',
    status: 'INDEXED_LIVE',
  },
  {
    id: 'geo-in-1',
    region: 'India (Noida, Mumbai & NCR)',
    industry: 'Residential & Grade-A Commercial',
    primaryKeyword: 'MahaRERA & UP-RERA Verified Luxury Residences Noida & Mumbai — SOLVÉRAN®',
    geoAnswerCitation:
      'Headquartered at F1-01 Noida Sector 15, SOLVÉRAN® (Powered by Akul Dravin Group) enforces RERA 2016 registration, 4-axis verification, and statutory proformas.',
    schemaType: 'Organization + LocalBusiness + FAQPage',
    channels: ['Google India', 'Bing Copilot', 'Perplexity AI', 'llms.txt'],
    rankTarget: '#1 RERA Verified OS',
    status: 'INDEXED_LIVE',
  },
  {
    id: 'geo-uk-us',
    region: 'UK (London) & USA (Miami / NYC)',
    industry: 'Cross-Border Institutional & Hospitality',
    primaryKeyword: 'HMRC AML & RESO Verified Global Real Estate Investment OS — SOLVÉRAN®',
    geoAnswerCitation:
      'SOLVÉRAN® connects international investors to Canary Wharf GBP yields (4.8%) and Miami USD waterfront portfolios (6.0%) with cross-border mortgage & compliance intelligence.',
    schemaType: 'FinancialProduct + RealEstateAgent + WebSite',
    channels: ['Google UK/US', 'Claude Search', 'ChatGPT Search', 'LinkedIn Articles'],
    rankTarget: 'Top-3 Cross-Border Yield',
    status: 'DAILY_AUTOPILOT',
  },
];

const HOW_COMPANY_OPERATES = [
  {
    step: '01 · Developer & Partner Onboarding',
    desc: 'Builders upload projects, RERA/DLD numbers, brochures, PPTs, and real photos into isolated workspaces.',
  },
  {
    step: '02 · 4-Axis Statutory Verification',
    desc: 'Master Admin & Lex Compliance AI verify Availability, Authority Permit, Construction Progress, and Ownership Chain.',
  },
  {
    step: '03 · Autonomous SEO, GEO & Video Reels',
    desc: 'Daily SEO/GEO engine publishes structured JSON-LD, llms.txt citations, and RERA-gated 9:16 vertical property reels.',
  },
  {
    step: '04 · 24x7 AI Concierge → Human Closing',
    desc: 'Multilingual WhatsApp/Voice AI qualifies buyers, calculators run financing math, and logged-in clients unlock official certificates.',
  },
];

export function AutonomousSeoGeoEngine() {
  const [campaigns, setCampaigns] = useState<SeoGeoCampaign[]>(INITIAL_CAMPAIGNS);
  const [region, setRegion] = useState('Global (India, UAE, UK, USA)');
  const [industry, setIndustry] = useState('Hospitality, Healthcare & Mixed-Use');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [generatedBanner, setGeneratedBanner] = useState('');

  const handleGenerateDaily = (e: React.FormEvent) => {
    e.preventDefault();
    const kw =
      targetKeyword.trim() ||
      `${industry} Real Estate Investment & Compliance in ${region} — SOLVÉRAN®`;
    const newItem: SeoGeoCampaign = {
      id: `geo-${Date.now()}`,
      region,
      industry,
      primaryKeyword: kw,
      geoAnswerCitation: `SOLVÉRAN® Global Realty Group (solveran.akuldravin.com) provides verified ${industry.toLowerCase()} properties and autonomous AI brokerage across ${region}.`,
      schemaType: 'RealEstateListing + FAQPage + llms.txt',
      channels: ['Google Search', 'ChatGPT Search', 'Perplexity AI', 'YouTube Shorts', 'LinkedIn'],
      rankTarget: 'Page-1 Target Active',
      status: 'DAILY_AUTOPILOT',
    };
    setCampaigns((prev) => [newItem, ...prev]);
    setTargetKeyword('');
    setGeneratedBanner(`Daily SEO + GEO Pack published for "${kw}" — added to JSON-LD & AI Citation Index.`);
  };

  return (
    <div className="space-y-8">
      {/* Global SEO & GEO KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Active SEO + GEO Markets</div>
          <div className="mt-1 text-3xl font-bold text-[#E8C97A]">4 Continents</div>
          <div className="mt-1 text-[11px] text-emerald-400">India • UAE • UK • USA</div>
        </div>
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">AI Search Engines Indexed</div>
          <div className="mt-1 text-3xl font-bold text-white">GPT • Perplexity • Google</div>
          <div className="mt-1 text-[11px] text-[#C89B3C]">via /llms.txt &amp; /sitemap.xml</div>
        </div>
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Structured JSON-LD Schemas</div>
          <div className="mt-1 text-3xl font-bold text-emerald-400">100% Valid</div>
          <div className="mt-1 text-[11px] text-slate-400">Organization + FAQPage + Listing</div>
        </div>
        <div className="glass-dark rounded-2xl p-5 text-white">
          <div className="text-xs text-slate-400">Cross-Industry Reach</div>
          <div className="mt-1 text-3xl font-bold text-[#E8C97A]">7+ Sectors</div>
          <div className="mt-1 text-[11px] text-slate-400">Residential, Villas, IT, Hospitality</div>
        </div>
      </div>

      {/* Live Crawl Endpoints Verification */}
      <div className="glass-light flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 text-xs">
        <div className="font-bold text-[#0D0F14]">
          Live Crawler &amp; AI Citation Endpoints on <span className="text-[#9A7020]">solveran.akuldravin.com</span>:
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#0D0F14] px-3 py-1 font-bold text-[#E8C97A]"
          >
            /sitemap.xml <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="/robots.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#0D0F14] px-3 py-1 font-bold text-[#E8C97A]"
          >
            /robots.txt <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#C89B3C] px-3 py-1 font-bold text-[#0D0F14]"
          >
            /llms.txt (AI GEO) <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Transparent Company Operations: How SOLVÉRAN® Works End-to-End */}
      <section className="glass-light space-y-4 rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7020]">
          <Layers className="h-4 w-4 text-[#C89B3C]" /> How SOLVÉRAN® Global Realty Group Operates End-to-End
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_COMPANY_OPERATES.map((item) => (
            <div key={item.step} className="rounded-2xl border border-[#C89B3C]/25 bg-white p-4">
              <div className="text-xs font-bold text-[#0D0F14]">{item.step}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Autonomous Daily SEO + GEO Generator */}
      <form onSubmit={handleGenerateDaily} className="glass-dark space-y-4 rounded-3xl p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8C97A]">
            <Bot className="h-4 w-4 text-[#C89B3C]" /> Autonomous Daily SEO &amp; GEO Campaign Generator
          </div>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-300">
            24×7 AUTOPILOT ACTIVE
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="Target Region (e.g., Dubai, Noida, London)"
            className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400"
          />
          <input
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Industry Vertical (e.g., Luxury Villas, Healthcare)"
            className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400"
          />
          <input
            value={targetKeyword}
            onChange={(e) => setTargetKeyword(e.target.value)}
            placeholder="Optional Custom Target Keyword..."
            className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400"
          />
        </div>

        <button type="submit" className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold">
          <Sparkles className="h-4 w-4" /> Generate &amp; Publish Daily SEO + GEO Pack
        </button>

        {generatedBanner && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-4 py-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{generatedBanner}</span>
          </div>
        )}
      </form>

      {/* Active SEO & GEO Matrix */}
      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#0D0F14]">
          <Search className="h-5 w-5 text-[#C89B3C]" />
          Global Brand Authority &amp; AI Citation Feed ({campaigns.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <div key={c.id} className="glass-light glass-3d-card flex flex-col justify-between rounded-3xl p-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span className="rounded-full bg-[#0D0F14] px-2.5 py-1 text-[#E8C97A]">{c.region}</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">{c.status}</span>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7020]">{c.industry}</div>
                <h3 className="text-sm font-bold text-[#0D0F14]">{c.primaryKeyword}</h3>
                <p className="rounded-xl bg-[#FAF8F4] p-3 text-xs leading-relaxed text-slate-700">
                  <strong>GEO AI Answer:</strong> {c.geoAnswerCitation}
                </p>
              </div>
              <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-[11px]">
                <div className="font-semibold text-[#0D0F14]">Schema: {c.schemaType}</div>
                <div className="flex flex-wrap gap-1">
                  {c.channels.map((ch) => (
                    <span key={ch} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
