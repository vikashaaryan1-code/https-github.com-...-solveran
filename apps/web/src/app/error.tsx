'use client';

import Link from 'next/link';
import { RefreshCw, Home } from 'lucide-react';

export default function GlobalPageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060913] px-4 text-white">
      <div className="glass-dark max-w-md space-y-4 rounded-3xl p-8 text-center">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
          AURELION RECOVERY SHIELD
        </div>
        <h2 className="font-luxury text-3xl font-semibold">Synchronizing Page State</h2>
        <p className="text-xs text-slate-300">
          {error.message || 'A transient rendering issue occurred. Click below to recover immediately.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={reset}
            className="btn-luxury-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reload Page
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20"
          >
            <Home className="h-3.5 w-3.5" /> Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
