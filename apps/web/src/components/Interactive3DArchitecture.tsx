'use client';

import { useEffect, useState } from 'react';
import {
  Bot,
  Box,
  Compass,
  Layers,
  Play,
  Pause,
  ShieldCheck,
  Sparkles,
  Activity,
  CheckCircle2,
  Clock,
  PhoneCall,
  FileText,
} from 'lucide-react';

type TabMode = 'OVERVIEW' | '3D_ARCHITECTURE' | 'AGENT_STUDIO';
type CameraMode = 'CAMPUS' | 'DRONE_TOUR' | 'FLOORPLAN';

interface ZoneAgent {
  id: string;
  code: string;
  zoneName: string;
  agentName: string;
  status: 'LIVE' | 'ACTIVE_CALL' | 'AUDITING';
  metricLabel: string;
  metricValue: string;
  pos: { x: string; y: string };
  summary: string;
  liveLog: string[];
  accent: string;
}

const ZONES: ZoneAgent[] = [
  {
    id: 'reception',
    code: '01',
    zoneName: 'Grand Reception & Qualification',
    agentName: 'Aria — AI Intake & Triage',
    status: 'LIVE',
    metricLabel: 'Response Time',
    metricValue: '1.8 sec',
    pos: { x: '18%', y: '56%' },
    summary: 'Answers global calls & WhatsApp in 12 languages, qualifies budget, and routes to specialist.',
    liveLog: [
      'Qualified Dubai Palm Villa buyer (AED 14M budget)',
      'Booked Worli Penthouse private viewing for tomorrow 4 PM',
    ],
    accent: '#C89B3C',
  },
  {
    id: 'virtual-tour',
    code: '02',
    zoneName: '4D Virtual Tour Suite',
    agentName: 'Orion — 4D Spatial Guide',
    status: 'ACTIVE_CALL',
    metricLabel: 'Active Tours',
    metricValue: '14 Live',
    pos: { x: '48%', y: '34%' },
    summary: 'Guides buyers room-by-room from exterior facade to interior rooms with real-time valuation.',
    liveLog: [
      'Streaming 4D exterior-to-interior walkthrough for Unit PH-4201',
      'Shared sunlight & sea-view orientation report',
    ],
    accent: '#E8C97A',
  },
  {
    id: 'rera-vault',
    code: '03',
    zoneName: 'RERA & Legal Compliance Vault',
    agentName: 'Lex — Statutory Auditor',
    status: 'AUDITING',
    metricLabel: 'Verified Docs',
    metricValue: '100% RERA',
    pos: { x: '76%', y: '36%' },
    summary: 'Checks RERA/DLD permits, Title Chain, Form B, and holds unverified listings automatically.',
    liveLog: [
      'Verified MahaRERA P51900054321 & Trakheesi QR Permit',
      'Generated Allotment Letter & Agreement for Sale proforma',
    ],
    accent: '#10B981',
  },
  {
    id: 'voice-desk',
    code: '04',
    zoneName: 'No-Show & Visit Recovery Desk',
    agentName: 'Nova — Visit Coordinator',
    status: 'LIVE',
    metricLabel: 'Recovery Rate',
    metricValue: '94.2%',
    pos: { x: '34%', y: '72%' },
    summary: 'Confirms site visits 24h prior, reschedules cancellations, and prevents lost broker commissions.',
    liveLog: [
      'Confirmed 6 site visits for Mumbai & Dubai teams',
      'Auto-rescheduled 1 buyer visit without broker intervention',
    ],
    accent: '#38BDF8',
  },
  {
    id: 'closing-lounge',
    code: '05',
    zoneName: 'Closing, Scribe & Follow-Up',
    agentName: 'Vega — Deal Scribe & Post-Sale',
    status: 'LIVE',
    metricLabel: 'Zero-Error Notes',
    metricValue: '37 Actions',
    pos: { x: '70%', y: '68%' },
    summary: 'Transcribes buyer-advisor meetings, sends instant PDF summaries, and runs 72h post-visit follow-ups.',
    liveLog: [
      'Sent meeting summary & Escrow Receipt to buyer & developer',
      'Triggered 3-day post-visit satisfaction check',
    ],
    accent: '#F59E0B',
  },
];

export function Interactive3DArchitecture() {
  const [tab, setTab] = useState<TabMode>('3D_ARCHITECTURE');
  const [camera, setCamera] = useState<CameraMode>('CAMPUS');
  const [activeId, setActiveId] = useState<string>('virtual-tour');
  const [autoFollow, setAutoFollow] = useState<boolean>(true);
  const [enabledAgents, setEnabledAgents] = useState<Record<string, boolean>>({
    reception: true,
    'virtual-tour': true,
    'rera-vault': true,
    'voice-desk': true,
    'closing-lounge': true,
  });

  useEffect(() => {
    if (!autoFollow) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = ZONES.findIndex((z) => z.id === prev);
        return ZONES[(idx + 1) % ZONES.length].id;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [autoFollow]);

  const activeZone = ZONES.find((z) => z.id === activeId) ?? ZONES[0];
  const liveCount = Object.values(enabledAgents).filter(Boolean).length;

  const transformStyle =
    camera === 'CAMPUS'
      ? 'perspective(1200px) rotateX(48deg) rotateZ(-22deg)'
      : camera === 'DRONE_TOUR'
      ? 'perspective(1200px) rotateX(58deg) rotateZ(12deg) scale(1.04)'
      : 'perspective(1200px) rotateX(0deg) rotateZ(0deg)';

  return (
    <div className="space-y-6">
      {/* Top Studio Header Bar (Inspired by Meridian 3D Architecture HUD) */}
      <div className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C89B3C]/20 text-[#E8C97A] ring-1 ring-[#C89B3C]/50">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-bold">
              SOLVÉRAN® 3D Autonomous OS
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {liveCount} of {ZONES.length} Agents Live
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Touch any suite in 3D to spotlight &amp; inspect live real-estate agent telemetry
            </p>
          </div>
        </div>

        {/* 3-Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white/5 p-1">
          {([
            { id: 'OVERVIEW', label: 'Overview', icon: Activity },
            { id: '3D_ARCHITECTURE', label: '3D Architecture', icon: Box },
            { id: 'AGENT_STUDIO', label: 'Agent Studio', icon: Sparkles },
          ] as const).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tab === t.id ? 'bg-[#C89B3C] text-[#0D0F14]' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* OVERVIEW KPI STRIP */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-dark rounded-2xl p-4 text-white">
          <div className="text-[11px] text-slate-400">Autonomous Actions Today</div>
          <div className="mt-1 text-2xl font-bold text-[#E8C97A]">142</div>
          <div className="mt-1 text-[10px] text-emerald-400">Calls, RERA Audits &amp; Video Reels</div>
        </div>
        <div className="glass-dark rounded-2xl p-4 text-white">
          <div className="text-[11px] text-slate-400">Brokerage Time Saved</div>
          <div className="mt-1 text-2xl font-bold text-white">38.4h</div>
          <div className="mt-1 text-[10px] text-[#C89B3C]">Zero manual follow-up lag</div>
        </div>
        <div className="glass-dark rounded-2xl p-4 text-white">
          <div className="text-[11px] text-slate-400">Commission Protected</div>
          <div className="mt-1 text-2xl font-bold text-emerald-400">$28,400</div>
          <div className="mt-1 text-[10px] text-slate-400">No-show recovery &amp; instant reels</div>
        </div>
        <div className="glass-dark rounded-2xl p-4 text-white">
          <div className="text-[11px] text-slate-400">RERA / DLD Compliance</div>
          <div className="mt-1 text-2xl font-bold text-white">100%</div>
          <div className="mt-1 text-[10px] text-emerald-400">Auto-hold if permit missing</div>
        </div>
      </div>

      {/* TAB: 3D ARCHITECTURE OR OVERVIEW */}
      {tab !== 'AGENT_STUDIO' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive 3D Isometric Architectural Stage */}
          <div className="glass-dark relative overflow-hidden rounded-3xl p-5 text-white lg:col-span-8">
            {/* Controls Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => setAutoFollow((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                  autoFollow
                    ? 'bg-[#C89B3C] text-[#0D0F14]'
                    : 'border border-white/20 bg-white/10 text-white'
                }`}
              >
                {autoFollow ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {autoFollow ? 'Following Live Journey' : 'Follow Live Journey'}
              </button>

              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0D0F14]/80 p-1 text-[11px]">
                {([
                  { id: 'CAMPUS', label: 'Campus', icon: Compass },
                  { id: 'DRONE_TOUR', label: 'Drone Tour', icon: Box },
                  { id: 'FLOORPLAN', label: 'Floorplan', icon: Layers },
                ] as const).map((cam) => {
                  const Icon = cam.icon;
                  return (
                    <button
                      key={cam.id}
                      onClick={() => setCamera(cam.id)}
                      className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold transition ${
                        camera === cam.id ? 'bg-white/20 text-[#E8C97A]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      {cam.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D Isometric Architectural Floor */}
            <div className="relative my-6 flex h-[360px] items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_center,rgba(200,155,60,0.16),rgba(13,15,20,0.98)_75%)]">
              <div
                className="relative h-64 w-[88%] max-w-xl rounded-2xl border-2 border-[#C89B3C]/45 bg-gradient-to-br from-[#1B202C] to-[#0D0F14] shadow-[0_30px_80px_rgba(0,0,0,0.85)] transition-transform duration-700"
                style={{ transform: transformStyle, transformStyle: 'preserve-3d' }}
              >
                {/* Architectural Grid Lines */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(200,155,60,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,155,60,0.35) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                {/* Central 4D Hologram Atrium Ring */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#E8C97A]/50 bg-[#C89B3C]/10 shadow-[0_0_40px_rgba(200,155,60,0.35)]">
                  <div className="absolute inset-2 animate-ping rounded-full border border-[#E8C97A]/30" />
                </div>

                {/* Interactive Suite Nodes */}
                {ZONES.map((z) => {
                  const isActive = z.id === activeZone.id;
                  const isOn = enabledAgents[z.id];
                  return (
                    <button
                      key={z.id}
                      onClick={() => {
                        setAutoFollow(false);
                        setActiveId(z.id);
                      }}
                      style={{ left: z.pos.x, top: z.pos.y, transform: 'translate(-50%, -50%)' }}
                      className={`group absolute rounded-xl border px-3 py-2 text-left transition-all duration-300 ${
                        isActive
                          ? 'z-30 scale-110 border-[#E8C97A] bg-[#0D0F14]/95 shadow-[0_0_30px_rgba(200,155,60,0.55)]'
                          : 'z-10 border-white/20 bg-[#151922]/85 hover:border-[#C89B3C]'
                      } ${!isOn ? 'opacity-45' : ''}`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#E8C97A]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: isOn ? z.accent : '#64748b' }}
                        />
                        {z.code} · {z.zoneName.split('&')[0].trim()}
                      </div>
                      <div className="text-[9px] text-slate-300">{z.metricValue}</div>
                    </button>
                  );
                })}
              </div>

              {/* Floating Live HUD Card (Bottom Overlay) */}
              <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C89B3C]/40 bg-[#0D0F14]/90 px-4 py-3 backdrop-blur-md">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C]">
                    Suite {activeZone.code} • {activeZone.agentName}
                  </div>
                  <div className="text-xs font-semibold text-white">{activeZone.summary}</div>
                </div>
                <span className="rounded-full bg-[#C89B3C]/20 px-3 py-1 text-xs font-bold text-[#E8C97A]">
                  {activeZone.metricLabel}: {activeZone.metricValue}
                </span>
              </div>
            </div>

            {/* Bottom Suite Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  onClick={() => {
                    setAutoFollow(false);
                    setActiveId(z.id);
                  }}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                    activeZone.id === z.id
                      ? 'bg-[#C89B3C] text-[#0D0F14]'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {z.code} · {z.zoneName}
                </button>
              ))}
            </div>
          </div>

          {/* Right Live Telemetry Inspector */}
          <aside className="glass-dark flex flex-col justify-between space-y-4 rounded-3xl p-6 text-white lg:col-span-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                  {activeZone.status}
                </span>
                <span className="text-xs font-mono text-[#C89B3C]">SUITE {activeZone.code}</span>
              </div>

              <div>
                <h3 className="font-luxury text-2xl font-bold text-[#E8C97A]">{activeZone.agentName}</h3>
                <p className="mt-1 text-xs text-slate-300">{activeZone.zoneName}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
                <div className="font-bold text-white">Live Execution Stream</div>
                <ul className="mt-2.5 space-y-2">
                  {activeZone.liveLog.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 px-4 py-3 text-xs">
              <span className="font-semibold text-[#E8C97A]">Autonomous Mode</span>
              <button
                onClick={() =>
                  setEnabledAgents((prev) => ({ ...prev, [activeZone.id]: !prev[activeZone.id] }))
                }
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                  enabledAgents[activeZone.id]
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-700 text-slate-300'
                }`}
              >
                {enabledAgents[activeZone.id] ? 'ENABLED' : 'PAUSED'}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* TAB: AGENT STUDIO (Customize & Inspect All 5 Core Agents) */}
      {tab === 'AGENT_STUDIO' && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ZONES.map((z) => {
            const isOn = enabledAgents[z.id];
            return (
              <div key={z.id} className="glass-dark glass-3d-card flex flex-col justify-between rounded-3xl p-6 text-white">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C89B3C]">SUITE {z.code}</span>
                    <button
                      onClick={() =>
                        setEnabledAgents((prev) => ({ ...prev, [z.id]: !prev[z.id] }))
                      }
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        isOn ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-slate-400'
                      }`}
                    >
                      {isOn ? '● ACTIVE' : 'PAUSED'}
                    </button>
                  </div>
                  <h3 className="font-luxury text-xl font-bold text-[#E8C97A]">{z.agentName}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{z.summary}</p>
                  <div className="space-y-1.5 rounded-xl bg-white/5 p-3 text-[11px] text-slate-300">
                    {z.liveLog.map((l) => (
                      <div key={l} className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3 shrink-0 text-[#C89B3C]" />
                        <span>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <span className="text-slate-400">{z.metricLabel}</span>
                  <span className="font-bold text-white">{z.metricValue}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
