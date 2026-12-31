'use client';

import Link from 'next/link';
import { Sparkles, Users, CheckCircle2, FileImage, ArrowUpRight } from 'lucide-react';
import { CinematicBannerTemplates } from '@/components/CinematicBannerTemplates';

const POSTERS = [
  {
    title: 'SOLVÉRAN® 1 Jan 2027 Grand Launch Poster',
    tag: 'FOUNDING OFFER • 0% FEE',
    desc: 'Exclusive developer & franchise onboarding template for global launch.',
    img: '/api/brand/launch-banner',
    href: '/marketing',
  },
  {
    title: 'Lead Advisory & 4D Floorplan Briefing',
    tag: 'LEAD + CLIENT DESK',
    desc: 'Company advisor & affluent clients conversing on Ready-to-Move estates & ROI.',
    img: '/api/brand/lead-consult-banner',
    href: '/portal',
  },
  {
    title: 'Live Lead-to-Marketing Campaign Studio',
    tag: 'MARKETING + GROWTH OS',
    desc: 'Director & investor reviewing automated Email, WhatsApp, Voice & Reels performance.',
    img: '/api/brand/marketing-studio-banner',
    href: '/marketing',
  },
];

export function AdvisoryAndPostersSection() {
  return (
    <div className="space-y-12">
      {/* Interactive Cinematic Realistic Lead & Marketing Banner Templates */}
      <CinematicBannerTemplates />

      {/* Executive Client & Manager Consultation Showcase */}
      <section className="glass-light overflow-hidden rounded-3xl">
        <div className="grid items-center lg:grid-cols-12">
          <div className="relative h-72 lg:col-span-6 lg:h-full lg:min-h-[340px]">
            <img
              src="/api/brand/advisory-scene"
              alt="SOLVÉRAN® Executive Real Estate Manager & Client Advisory Consultation"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#C89B3C]/30 bg-[#0D0F14]/80 p-3 text-xs text-white backdrop-blur-md">
              <div className="font-bold text-[#E8C97A]">
                Executive Advisory &amp; Client Consultation Suite
              </div>
              <div className="text-[11px] text-slate-200">
                Dedicated Relationship Manager + AI Deal Strategist guiding every transaction.
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0F14] px-3 py-1 text-[11px] font-bold text-[#E8C97A]">
              <Users className="h-3.5 w-3.5 text-[#C89B3C]" />
              CLIENT &amp; MANAGER CONCIERGE
            </div>
            <h3 className="font-luxury text-2xl font-bold text-[#0D0F14] sm:text-3xl">
              Human Expertise Backed by 30+ Autonomous AI Agents
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Whether you are acquiring a Ready-to-Move villa in Dubai, launching a RERA tower in
              Mumbai, or expanding a franchise in London, our executive managers review every legal
              milestone while AI handles research, 4D tours, email/WhatsApp follow-ups, and financing math.
            </p>
            <div className="grid gap-2 text-xs text-[#0D0F14] sm:grid-cols-2">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 1-on-1 Portfolio Strategy
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 4-Axis Legal Verification
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 4D Glass Virtual Walkthroughs
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Cross-Border Financing
              </span>
            </div>
            <div className="pt-2">
              <Link
                href="/portal"
                className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                Schedule Manager Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Multiple Launch Posters & Marketing Templates */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0D0F14]">
              <FileImage className="h-5 w-5 text-[#C89B3C]" />
              Grand Launch Posters &amp; 4D Glass Templates (1 Jan 2027)
            </h3>
            <p className="text-xs text-slate-500">
              Ready-to-use promotional posters &amp; templates for developers, brokers, and franchise partners
            </p>
          </div>
          <Link href="/marketing" className="text-xs font-semibold text-[#9A7020] hover:underline">
            Open 18-Agent Content Studio →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {POSTERS.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="glass-3d-card group relative overflow-hidden rounded-2xl border border-[#C89B3C]/30 bg-[#0D0F14] text-white"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover opacity-65 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C89B3C] px-2.5 py-0.5 text-[10px] font-bold text-[#0D0F14]">
                  <Sparkles className="h-3 w-3" /> {p.tag}
                </span>
                <h4 className="text-base font-bold">{p.title}</h4>
                <p className="text-xs text-slate-300">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
