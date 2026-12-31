'use client';

import { useEffect, useState } from 'react';
import {
  Sun,
  Sunset,
  Moon,
  Layers,
  Palette,
  Box,
  Play,
  Pause,
  UploadCloud,
  Sparkles,
} from 'lucide-react';

const TOUR_STAGES = [
  { name: 'Exterior Drone Approach', zone: 'OUTSIDE', dimensions: '40 Floors • Glass Facade', zoom: 'scale(1)' },
  { name: 'Glass Atrium Lobby', zone: 'ENTRY', dimensions: '12m Double-Height', zoom: 'scale(1.08)' },
  { name: 'Grand Living Room', zone: 'INTERIOR', dimensions: '8.4m × 5.2m', zoom: 'scale(1.14)' },
  { name: 'Master Sky Suite', zone: 'INTERIOR', dimensions: '5.8m × 4.6m', zoom: 'scale(1.18)' },
  { name: 'Panoramic Pool Terrace', zone: 'EXTERIOR', dimensions: '270° Skyline View', zoom: 'scale(1.1)' },
];

const FINISHES = [
  { name: 'Champagne Glass & Marble', accent: '#D4AF37' },
  { name: 'Nordic Crystal Oak', accent: '#E2E8F0' },
  { name: 'Midnight Electric Slate', accent: '#2563EB' },
];

export function DigitalTwinViewer({
  isOffPlan,
  defaultImageUrl,
}: {
  isOffPlan: boolean;
  defaultImageUrl?: string;
}) {
  const [stageIdx, setStageIdx] = useState(0);
  const [finishIdx, setFinishIdx] = useState(0);
  const [lighting, setLighting] = useState<'DAY' | 'SUNSET' | 'NIGHT'>('DAY');
  const [viewMode, setViewMode] = useState<'DOLLHOUSE' | 'WALKTHROUGH'>('WALKTHROUGH');
  const [playing4d, setPlaying4d] = useState(true);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [aiFitted, setAiFitted] = useState(false);

  useEffect(() => {
    if (!playing4d) return;
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % TOUR_STAGES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [playing4d]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedPreview(String(reader.result));
      setAiFitted(true);
      setPlaying4d(true);
      setStageIdx(0);
    };
    reader.readAsDataURL(file);
  };

  const activeStage = TOUR_STAGES[stageIdx];
  const activeFinish = FINISHES[finishIdx];
  const visualSrc =
    uploadedPreview ||
    defaultImageUrl ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80';

  const lightingFilter =
    lighting === 'NIGHT'
      ? 'brightness(0.65) contrast(1.15) saturate(1.1)'
      : lighting === 'SUNSET'
      ? 'sepia(0.22) saturate(1.25) brightness(0.92)'
      : 'brightness(1)';

  return (
    <div className="relative flex h-80 w-full flex-col justify-between overflow-hidden bg-slate-950 p-4 text-white">
      {/* 4D Animated Exterior-to-Interior Backdrop */}
      <img
        src={visualSrc}
        alt={activeStage.name}
        className="animate-4d-motion absolute inset-0 h-full w-full object-cover opacity-55 transition-all duration-1000"
        style={{
          transform: `${activeStage.zoom} ${
            viewMode === 'DOLLHOUSE' ? 'perspective(900px) rotateX(12deg) rotateY(-8deg)' : ''
          }`,
          filter: lightingFilter,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/75" />

      {/* Top Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-slate-950/70 px-3 py-1 text-[11px] font-semibold backdrop-blur">
            <Box className="h-3.5 w-3.5 text-[#D4AF37]" />
            4D Glass {viewMode === 'DOLLHOUSE' ? 'Dollhouse' : 'Walkthrough'}
          </span>
          {aiFitted && (
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
              <Sparkles className="h-3 w-3" /> AI 4D Auto-Fitted
            </span>
          )}
          {isOffPlan && (
            <span className="rounded-full bg-amber-500/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
              PROPOSED 3D/4D
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <label className="flex cursor-pointer items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/20 px-2.5 py-1 text-[11px] font-semibold text-[#F3E5AB] hover:bg-[#D4AF37]/30">
            <UploadCloud className="h-3.5 w-3.5" />
            AI Upload → 4D
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
          <button
            type="button"
            onClick={() => setPlaying4d((p) => !p)}
            className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium hover:bg-white/20"
          >
            {playing4d ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing4d ? '4D Live' : 'Paused'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'DOLLHOUSE' ? 'WALKTHROUGH' : 'DOLLHOUSE')}
            className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium hover:bg-white/20"
          >
            <Layers className="h-3.5 w-3.5" />
            {viewMode === 'DOLLHOUSE' ? 'Interior' : 'Dollhouse'}
          </button>
          <button
            type="button"
            onClick={() =>
              setLighting(lighting === 'DAY' ? 'SUNSET' : lighting === 'SUNSET' ? 'NIGHT' : 'DAY')
            }
            className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium hover:bg-white/20"
          >
            {lighting === 'DAY' ? (
              <Sun className="h-3.5 w-3.5 text-[#D4AF37]" />
            ) : lighting === 'SUNSET' ? (
              <Sunset className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-blue-300" />
            )}
            {lighting}
          </button>
        </div>
      </div>

      {/* Center 4D Spatial HUD */}
      <div className="relative z-10 mx-auto text-center">
        <div
          className="mx-auto mb-1.5 inline-flex items-center gap-2 rounded-full border bg-slate-950/65 px-3.5 py-1 text-[10px] font-bold tracking-wider backdrop-blur-md"
          style={{ borderColor: activeFinish.accent }}
        >
          <span>{activeStage.zone}</span>
          <span>•</span>
          <span>{activeStage.dimensions}</span>
        </div>
        <div className="text-base font-bold tracking-wide text-white drop-shadow">
          {activeStage.name}
        </div>
        <div className="text-[11px] text-slate-300">
          Finish: {activeFinish.name} • Seamless Outside-to-Inside 4D Tour
        </div>
      </div>

      {/* Bottom 4D Timeline & Finish Selectors */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {TOUR_STAGES.map((st, i) => (
            <button
              key={st.name}
              type="button"
              onClick={() => {
                setPlaying4d(false);
                setStageIdx(i);
              }}
              className={`rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                stageIdx === i
                  ? 'bg-[#D4AF37] text-[#0B132B]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {i + 1}. {st.zone}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Palette className="h-3.5 w-3.5 text-slate-300" />
          {FINISHES.map((f, i) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setFinishIdx(i)}
              title={f.name}
              className={`h-4 w-4 rounded-full border ${
                finishIdx === i ? 'scale-110 border-white' : 'border-white/30'
              }`}
              style={{ backgroundColor: f.accent }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
