'use client';

import { useState } from 'react';
import {
  Mail,
  MessageSquare,
  PhoneCall,
  Megaphone,
  Sparkles,
  CheckCircle2,
  Send,
  Volume2,
  Users,
} from 'lucide-react';
import { createLead, dispatchOutreach, type OutreachChannel } from '@/lib/api';

const BANNER_TEMPLATES = [
  {
    id: 'lead-consult',
    badge: 'LEAD ADVISORY TEMPLATE • RELATIONSHIP MANAGER + CLIENT',
    title: 'Private Client Lead Consultation & 4D Floorplan Briefing',
    dialogue:
      '"We matched your AED 3M budget to 3 DLD-verified Ready-to-Move pool villas with 7.8% yield — let us email the dossier and schedule your 4D tour."',
    image: '/api/brand/lead-consult-banner',
    defaultMarket: 'AE',
    defaultProperty: 'Dubai Hills Ready 3BR Pool Villa',
  },
  {
    id: 'marketing-studio',
    badge: 'MARKETING CAMPAIGN TEMPLATE • DIRECTOR + INVESTOR',
    title: 'Live Lead-to-Marketing Growth & Multi-Channel ROI Review',
    dialogue:
      '"Your Worli & Dubai launch reels generated 186 qualified leads this week — automated Email, WhatsApp & AI Voice follow-ups are converting at 24%."',
    image: '/api/brand/marketing-studio-banner',
    defaultMarket: 'IN',
    defaultProperty: 'Worli Sea-View Penthouse',
  },
];

export function CinematicBannerTemplates({ dark = false }: { dark?: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [clientName, setClientName] = useState('Aarav & Meera Kapoor');
  const [clientContact, setClientContact] = useState('kapoor.family@example.com');
  const [countryCode, setCountryCode] = useState('AE');
  const [busyChannel, setBusyChannel] = useState<string | null>(null);
  const [validationErr, setValidationErr] = useState('');
  const [activityLog, setActivityLog] = useState<string[]>([]);

  const active = BANNER_TEMPLATES[selectedIdx];

  const speakAiCall = (name: string, property: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        `Hello ${name}, this is SOLVÉRAN Global Realty Group AI Concierge calling regarding ${property}. Your private brochure and 4D glass tour link have been sent to your email and WhatsApp.`
      );
      utter.rate = 1.0;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleDispatch = async (channel: OutreachChannel) => {
    if (!clientName.trim() || !clientContact.trim()) {
      setValidationErr('Please enter both Client Full Name and Email or WhatsApp.');
      return;
    }
    setValidationErr('');
    setBusyChannel(channel);
    try {
      const res = await dispatchOutreach({
        channel,
        recipientName: clientName.trim(),
        recipientContact: clientContact.trim(),
        propertyTitle: active.defaultProperty,
        countryCode,
      });
      if (channel === 'VOICE_CALL') {
        speakAiCall(clientName.trim(), active.defaultProperty);
      }
      setActivityLog((prev) => [
        `✓ [${res.channel}] ${res.status} → ${res.recipientName} (${res.recipientContact}): ${res.subjectOrScript}`,
        ...prev.slice(0, 4),
      ]);
    } finally {
      setBusyChannel(null);
    }
  };

  const handleFullAutopilot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientContact.trim()) {
      setValidationErr('Please enter both Client Full Name and Email or WhatsApp.');
      return;
    }
    setValidationErr('');
    setBusyChannel('ALL');
    try {
      await createLead({
        name: clientName.trim(),
        contact: clientContact.trim(),
        countryCode,
        propertyTitle: active.defaultProperty,
        budget_max: countryCode === 'IN' ? 145000000 : 3000000,
        notes: 'Captured via SOLVÉRAN® Cinematic Lead & Marketing Banner',
      }).catch(() => null);

      const [emailRes, waRes, callRes, mktRes] = await Promise.all([
        dispatchOutreach({
          channel: 'EMAIL',
          recipientName: clientName.trim(),
          recipientContact: clientContact.trim(),
          propertyTitle: active.defaultProperty,
          countryCode,
        }),
        dispatchOutreach({
          channel: 'WHATSAPP',
          recipientName: clientName.trim(),
          recipientContact: clientContact.trim(),
          propertyTitle: active.defaultProperty,
          countryCode,
        }),
        dispatchOutreach({
          channel: 'VOICE_CALL',
          recipientName: clientName.trim(),
          recipientContact: clientContact.trim(),
          propertyTitle: active.defaultProperty,
          countryCode,
        }),
        dispatchOutreach({
          channel: 'LEAD_TO_MARKETING',
          recipientName: clientName.trim(),
          recipientContact: clientContact.trim(),
          propertyTitle: active.defaultProperty,
          countryCode,
        }),
      ]);

      speakAiCall(clientName.trim(), active.defaultProperty);

      setActivityLog((prev) => [
        `✓ [A-to-Z AUTOPILOT] Email (${emailRes.status}), WhatsApp (${waRes.status}), AI Voice Call (${callRes.status}) & Marketing Campaign (${mktRes.status}) executed for ${clientName.trim()}!`,
        ...prev.slice(0, 4),
      ]);
    } finally {
      setBusyChannel(null);
    }
  };

  return (
    <section
      className={`overflow-hidden rounded-3xl border ${
        dark
          ? 'glass-dark border-[#C89B3C]/35 text-white'
          : 'glass-light border-[#C89B3C]/30 text-[#0D0F14]'
      }`}
    >
      <div className="border-b border-[#C89B3C]/20 px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0F14] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#E8C97A]">
              <Users className="h-3.5 w-3.5 text-[#C89B3C]" />
              CINEMATIC LEAD &amp; MARKETING BANNER TEMPLATES
            </div>
            <h3 className="font-luxury mt-2 text-2xl font-semibold sm:text-3xl">
              Company Advisors &amp; Clients: Live Lead-to-Marketing Automation
            </h3>
          </div>
          <div className="flex gap-2">
            {BANNER_TEMPLATES.map((tpl, idx) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setCountryCode(tpl.defaultMarket);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedIdx === idx
                    ? 'btn-luxury-gold'
                    : dark
                    ? 'bg-white/10 text-slate-200 hover:bg-white/15'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                Template {idx + 1}: {idx === 0 ? 'Lead Advisory' : 'Marketing Studio'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Cinematic Realistic Banner Visual */}
        <div className="relative min-h-[300px] lg:col-span-7">
          <img
            src={active.image}
            alt={active.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/60 bg-[#0D0F14]/85 px-3 py-1 text-[10px] font-bold tracking-wider text-[#E8C97A]">
              <Sparkles className="h-3 w-3 text-[#C89B3C]" />
              {active.badge}
            </span>
            <h4 className="font-luxury text-xl font-semibold sm:text-2xl">{active.title}</h4>
            <p className="max-w-2xl rounded-xl border border-white/15 bg-[#0D0F14]/75 p-3 text-xs italic leading-relaxed text-slate-200 backdrop-blur-md">
              {active.dialogue}
            </p>
          </div>
        </div>

        {/* Instant A-to-Z Lead, Email, WhatsApp, Voice Call & Marketing Trigger */}
        <div className="flex flex-col justify-between space-y-4 p-6 lg:col-span-5">
          <form onSubmit={handleFullAutopilot} className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C89B3C]">
              1-Click A-to-Z Automated Lead, Mail &amp; Calling Desk
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Full Name"
                className={`rounded-xl border px-3 py-2 text-xs focus:outline-none ${
                  dark
                    ? 'border-white/15 bg-[#151922] text-white'
                    : 'border-slate-200 bg-white text-[#0D0F14]'
                }`}
              />
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className={`rounded-xl border px-3 py-2 text-xs focus:outline-none ${
                  dark
                    ? 'border-white/15 bg-[#151922] text-white'
                    : 'border-slate-200 bg-white text-[#0D0F14]'
                }`}
              >
                <option value="AE">UAE (Dubai • AED)</option>
                <option value="IN">India (Mumbai • INR)</option>
                <option value="GB">UK (London • GBP)</option>
                <option value="US">USA (Miami • USD)</option>
              </select>
            </div>
            <input
              required
              value={clientContact}
              onChange={(e) => setClientContact(e.target.value)}
              placeholder="Client Email or WhatsApp (+971 / +91)"
              className={`w-full rounded-xl border px-3 py-2 text-xs focus:outline-none ${
                dark
                  ? 'border-white/15 bg-[#151922] text-white'
                  : 'border-slate-200 bg-white text-[#0D0F14]'
              }`}
            />

            <button
              type="submit"
              disabled={busyChannel !== null}
              className="btn-luxury-gold flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {busyChannel === 'ALL'
                ? 'Running A-to-Z Autopilot...'
                : 'Auto-Run Mail + WhatsApp + AI Call + Marketing'}
            </button>
            {validationErr && (
              <div className="rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-1.5 text-[11px] font-medium text-rose-400">
                {validationErr}
              </div>
            )}
          </form>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDispatch('EMAIL')}
              disabled={busyChannel !== null}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#C89B3C]/35 bg-[#0D0F14] px-3 py-2 text-[11px] font-semibold text-[#E8C97A] transition hover:bg-[#151922]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C89B3C]" />
              Send Email Dossier
            </button>
            <button
              type="button"
              onClick={() => handleDispatch('WHATSAPP')}
              disabled={busyChannel !== null}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-600/15 px-3 py-2 text-[11px] font-semibold text-emerald-500 transition hover:bg-emerald-600/25"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              WhatsApp 4D Tour
            </button>
            <button
              type="button"
              onClick={() => handleDispatch('VOICE_CALL')}
              disabled={busyChannel !== null}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#C89B3C]/35 bg-[#C89B3C]/15 px-3 py-2 text-[11px] font-semibold text-[#C89B3C] transition hover:bg-[#C89B3C]/25"
            >
              {busyChannel === 'VOICE_CALL' ? (
                <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              ) : (
                <PhoneCall className="h-3.5 w-3.5" />
              )}
              AI Voice Call Now
            </button>
            <button
              type="button"
              onClick={() => handleDispatch('LEAD_TO_MARKETING')}
              disabled={busyChannel !== null}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/15 px-3 py-2 text-[11px] font-semibold text-amber-500 transition hover:bg-amber-500/25"
            >
              <Megaphone className="h-3.5 w-3.5" />
              Lead → Marketing
            </button>
          </div>

          {activityLog.length > 0 && (
            <div
              className={`space-y-1.5 rounded-xl border p-3 text-[11px] ${
                dark
                  ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-200'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-900'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                Live Automation Execution Log
              </div>
              {activityLog.map((entry, i) => (
                <div key={i} className="leading-snug opacity-90">
                  {entry}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
