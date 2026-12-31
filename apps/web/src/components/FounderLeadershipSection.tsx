'use client';

import Link from 'next/link';
import { Award, Building2, Crown, Globe, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';

export function FounderLeadershipSection() {
  return (
    <section className="glass-dark glass-3d-card relative overflow-hidden rounded-[2rem] border border-[#C89B3C]/45 p-6 text-white shadow-[0_30px_80px_-15px_rgba(13,15,20,0.85)] sm:p-10">
      {/* Subtle 24K Gold Ambient Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C89B3C]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8C97A]/10 blur-3xl" />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        {/* Left: 3D Glass Executive Portrait Frame */}
        <div className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-3xl border-2 border-[#C89B3C]/65 bg-[#0D0F14] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="/api/brand/founder"
                alt="Akul Dravin — Founder, Director & CEO of SOLVÉRAN® Global Realty Group"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl border border-[#C89B3C]/40 bg-[#0D0F14]/80 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <div className="font-luxury text-lg font-bold tracking-wide text-[#E8C97A]">
                    Akul Dravin
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C89B3C]">
                    Founder • Director • CEO
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C89B3C]/20 px-2.5 py-1 text-[10px] font-bold text-[#E8C97A] ring-1 ring-[#C89B3C]/50">
                  <Crown className="h-3 w-3" /> Leadership
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Luxury Editorial Vision & Corporate Credentials */}
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#E8C97A]">
            <Award className="h-3.5 w-3.5 text-[#C89B3C]" />
            FOUNDER, DIRECTOR &amp; CHIEF EXECUTIVE OFFICER
          </div>

          <div>
            <h2 className="font-luxury text-3xl font-bold leading-tight sm:text-5xl">
              <span className="brand-gold-text">Akul Dravin</span>
            </h2>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#C89B3C]">
              SOLVÉRAN® Global Realty Group • Powered by Akul Dravin Group
            </p>
          </div>

          <blockquote className="rounded-2xl border-l-2 border-[#C89B3C] bg-white/5 px-5 py-4 font-luxury text-lg italic leading-relaxed text-slate-100 sm:text-xl">
            &ldquo;A New Standard in Real Estate — We engineered SOLVÉRAN® so every buyer, investor,
            developer, and partner across India, UAE, UK, and USA experiences 100% RERA &amp; DLD
            transparency, 4D architectural precision, and effortless global wealth creation.&rdquo;
          </blockquote>

          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-center gap-1.5 font-bold text-[#E8C97A]">
                <Globe className="h-4 w-4 text-[#C89B3C]" /> 4 Continents
              </div>
              <div className="mt-1 text-[11px] text-slate-300">India • UAE • UK • USA</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-center gap-1.5 font-bold text-[#E8C97A]">
                <ShieldCheck className="h-4 w-4 text-[#C89B3C]" /> 100% Statutory
              </div>
              <div className="mt-1 text-[11px] text-slate-300">RERA • DLD • HMRC • RESO</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-center gap-1.5 font-bold text-[#E8C97A]">
                <Building2 className="h-4 w-4 text-[#C89B3C]" /> 5 Core Pillars
              </div>
              <div className="mt-1 text-[11px] text-slate-300">Buy • Sell • Rent • Invest • Manage</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs">
            <div className="space-y-1 text-slate-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C89B3C]" />
                F1-01, Noida Sector 15, Noida, Uttar Pradesh, India — 201301
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#C89B3C]" />
                info@solveran.akuldravin.com
              </div>
            </div>

            <Link
              href="/help"
              className="btn-luxury-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold"
            >
              Executive Office &amp; Contact
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
