'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, Calendar, Box, Users } from 'lucide-react';

const SLIDES = [
  {
    id: 'launch-2027',
    badge: 'SOLVÉRAN® GRAND LAUNCH • 1 JANUARY 2027',
    title: 'A New Standard in Real Estate — Buy, Sell, Rent, Invest & Manage.',
    subtitle:
      'Founding Launch Offer: 0% Platform Fee for Early Developers & Complimentary 4D Glass Digital Twin on Ready-to-Move Estates.',
    ctaLabel: 'Claim Launch Offer',
    ctaHref: '/developer',
    secondaryLabel: 'Explore Ready to Move',
    secondaryHref: '#marketplace',
    image: '/api/brand/launch-banner',
  },
  {
    id: 'advisory-suite',
    badge: 'SOLVÉRAN® EXECUTIVE CLIENT & MANAGER ADVISORY',
    title: 'Private Wealth Advisory Backed by 30+ Autonomous AI Agents',
    subtitle:
      'Dedicated Relationship Managers & AI Deal Strategists guide buyers, investors, and developers from 4D virtual tour to legal closing.',
    ctaLabel: 'Book Advisory Session',
    ctaHref: '/portal',
    secondaryLabel: 'Letters & Certificates',
    secondaryHref: '/certificates',
    image: '/api/brand/advisory-scene',
  },
  {
    id: '4d-glass-twin',
    badge: 'SOLVÉRAN® 4D GLASS ARCHITECTURAL EXPERIENCE',
    title: 'Seamless Outside-to-Inside 4D Glass Property Walkthroughs',
    subtitle:
      'Upload any property photo and let SOLVÉRAN® AI auto-generate an interactive exterior-to-interior 4D glass showcase.',
    ctaLabel: 'Upload & Auto-Fit 4D',
    ctaHref: '/developer',
    secondaryLabel: 'View Global Map',
    secondaryHref: '/map',
    image: '/api/brand/4d-poster',
  },
];

export function LaunchBannerSlider() {
  const [idx, setIdx] = useState(0);
  const [countdown, setCountdown] = useState({ days: 2, hrs: 10, mins: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date('2027-01-01T00:00:00Z').getTime();
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hrs: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
      });
    };
    updateCountdown();
    const id = setInterval(updateCountdown, 30000);
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[idx];

  return (
    <section className="relative overflow-hidden bg-[#0D0F14] text-white">
      <img
        src={slide.image}
        alt={slide.title}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-40 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F14] via-[#0D0F14]/82 to-[#151922]/45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#F3E5AB] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {slide.badge}
            </div>

            <h1 className="font-luxury text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
              {slide.title}
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">{slide.subtitle}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={slide.ctaHref}
                className="btn-luxury-gold rounded-xl px-7 py-3.5 text-xs font-bold tracking-wider uppercase"
              >
                {slide.ctaLabel}
              </Link>
              <a
                href={slide.secondaryHref}
                className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                {slide.secondaryLabel}
              </a>
            </div>
          </div>

          {/* 3D Glass Launch Countdown Card */}
          <div className="glass-dark rounded-2xl p-5 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8C97A]">
              <Calendar className="h-4 w-4 text-[#C89B3C]" />
              SOLVÉRAN® Launch • 1 Jan 2027
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-2xl font-bold text-white">{countdown.days}</div>
                <div className="text-[10px] text-slate-400">DAYS</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-2xl font-bold text-white">{countdown.hrs}</div>
                <div className="text-[10px] text-slate-400">HOURS</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-2xl font-bold text-[#E8C97A]">{countdown.mins}</div>
                <div className="text-[10px] text-slate-400">MINS</div>
              </div>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Box className="h-3.5 w-3.5 text-[#C89B3C]" />
                <span>Free 4D Glass Twin for Founding Developers</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[#E8C97A]" />
                <span>24×7 AI + Executive Manager Advisory</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${
                  idx === i ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIdx((idx - 1 + SLIDES.length) % SLIDES.length)}
              className="rounded-full border border-white/20 bg-white/10 p-2 hover:bg-white/20"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIdx((idx + 1) % SLIDES.length)}
              className="rounded-full border border-white/20 bg-white/10 p-2 hover:bg-white/20"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
