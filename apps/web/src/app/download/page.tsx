'use client';

import { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { Smartphone, Download, CheckCircle2, Sparkles, ShieldCheck, Copy } from 'lucide-react';

export default function DownloadAppPage() {
  const [selected, setSelected] = useState<'android' | 'ios'>('android');
  const [statusMsg, setStatusMsg] = useState('');

  const triggerKitDownload = (platform: 'android' | 'ios') => {
    setSelected(platform);
    const content =
      platform === 'android'
        ? `# Aurelion Android App Launcher & EAS APK Build\r\ncd "c:\\Projects\\real eastate"\r\nnpm --prefix apps/mobile install\r\n# Run immediately in Expo Go:\r\nnpm run dev:mobile\r\n# Or build standalone Android APK via EAS:\r\n# npx eas-cli build -p android --profile preview\r\n`
        : `# Aurelion iOS App Launcher & EAS TestFlight Build\r\ncd "c:\\Projects\\real eastate"\r\nnpm --prefix apps/mobile install\r\n# Run immediately in Expo Go (iPhone Camera QR):\r\nnpm run dev:mobile\r\n# Or build iOS IPA via EAS:\r\n# npx eas-cli build -p ios --profile preview\r\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = platform === 'android' ? 'aurelion-android-launch.ps1' : 'aurelion-ios-launch.ps1';
    a.click();
    URL.revokeObjectURL(url);

    setStatusMsg(
      platform === 'android'
        ? 'Downloaded aurelion-android-launch.ps1! Run it to launch Expo Go or build a standalone Android APK via EAS.'
        : 'Downloaded aurelion-ios-launch.ps1! Run it to launch Expo Go on iPhone or build an iOS IPA via EAS.'
    );
  };

  const copyCmd = (cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setStatusMsg(`Copied command: ${cmd}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />

      <section className="bg-[#060913] px-4 py-14 text-white sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-1 text-xs font-bold text-[#F3E5AB]">
            <Smartphone className="h-4 w-4 text-[#D4AF37]" />
            AURELION NATIVE MOBILE OS • ANDROID &amp; iOS
          </div>
          <h1 className="font-luxury mt-4 text-4xl font-semibold sm:text-5xl">
            Download Aurelion Private Estates App
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
            4D Glass Virtual Walkthroughs, 24×7 AI Concierge, Role-Isolated Partner Portals, and
            Offline-First Property Booking in your pocket.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Android Card */}
          <div
            className={`glass-light glass-3d-card rounded-3xl p-7 ${
              selected === 'android' ? 'ring-2 ring-[#D4AF37]' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">🤖</span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                Android 10+ • v1.0.0
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-[#060913]">Android App (APK &amp; Expo Go)</h2>
            <p className="mt-1 text-xs text-slate-600">
              Package: <code>com.akuldravin.aurelion</code> • Includes Offline Booking Queue &amp; Role Login.
            </p>
            <button
              onClick={() => triggerKitDownload('android')}
              className="btn-luxury-gold mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold"
            >
              <Download className="h-4 w-4" />
              Download Android Launcher &amp; APK Script
            </button>
            <button
              onClick={() => copyCmd('npx eas-cli build -p android --profile preview')}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Copy className="h-3.5 w-3.5" /> Copy EAS APK Build Command
            </button>
          </div>

          {/* iOS Card */}
          <div
            className={`glass-light glass-3d-card rounded-3xl p-7 ${
              selected === 'ios' ? 'ring-2 ring-[#D4AF37]' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">🍎</span>
              <span className="rounded-full bg-[#0B132B] px-3 py-1 text-[11px] font-bold text-[#D4AF37]">
                iOS 16+ • TestFlight &amp; Expo Go
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-[#060913]">iOS App (iPhone &amp; iPad)</h2>
            <p className="mt-1 text-xs text-slate-600">
              Bundle ID: <code>com.akuldravin.aurelion</code> • Native Expo Router + 4D Glass Experience.
            </p>
            <button
              onClick={() => triggerKitDownload('ios')}
              className="btn-luxury-gold mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold"
            >
              <Download className="h-4 w-4" />
              Download iOS Launcher &amp; IPA Script
            </button>
            <button
              onClick={() => copyCmd('npx eas-cli build -p ios --profile preview')}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Copy className="h-3.5 w-3.5" /> Copy EAS iOS Build Command
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        <div className="glass-light rounded-2xl p-6">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[#060913]">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            Included in Both Mobile Apps (apps/mobile)
          </h3>
          <div className="mt-3 grid gap-2 text-xs text-slate-700 sm:grid-cols-3">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> 4-Axis RERA/DLD Status
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Strict Role-Isolated Login
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Offline Order Auto-Sync
            </span>
          </div>
        </div>
      </main>

      <LuxuryFooter />
    </div>
  );
}
