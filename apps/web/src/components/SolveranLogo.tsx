import Link from 'next/link';

export function SolveranLogo({
  dark = false,
  compact = false,
  href = '/',
}: {
  dark?: boolean;
  compact?: boolean;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-3">
      {/* Left: Crisp Inline Vector 24K Gold Skyscrapers, 'S' Ribbon & Orbiting Globe Crest */}
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white ${
          dark
            ? 'border-[#C89B3C]/80 shadow-[0_0_22px_rgba(200,155,60,0.3)]'
            : 'border-[#C89B3C]/65 shadow-sm'
        } ${compact ? 'h-10 w-24 px-1.5 py-0.5' : 'h-14 w-32 px-2 py-1'}`}
      >
        <svg
          viewBox="175 10 630 208"
          className="h-full w-full"
          role="img"
          aria-label="SOLVÉRAN® Crest Icon"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="solveranGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5DF98" />
              <stop offset="45%" stopColor="#C89B3C" />
              <stop offset="100%" stopColor="#8A6114" />
            </linearGradient>
            <linearGradient id="solveranOnyx" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#222733" />
              <stop offset="100%" stopColor="#0D0F14" />
            </linearGradient>
          </defs>
          {/* Skyscrapers Cluster */}
          <rect x="345" y="130" width="32" height="72" fill="url(#solveranOnyx)" stroke="url(#solveranGold)" strokeWidth="3" />
          <rect x="385" y="100" width="38" height="102" fill="url(#solveranOnyx)" stroke="url(#solveranGold)" strokeWidth="3" />
          <polygon points="432,202 432,48 456,28 480,48 480,202" fill="url(#solveranOnyx)" stroke="url(#solveranGold)" strokeWidth="3.5" />
          <rect x="490" y="75" width="36" height="127" fill="url(#solveranOnyx)" stroke="url(#solveranGold)" strokeWidth="3" />
          <rect x="534" y="115" width="28" height="87" fill="url(#solveranOnyx)" stroke="url(#solveranGold)" strokeWidth="3" />
          {/* 3D Metallic Gold 'S' Ribbon & Global Orbit */}
          <path
            d="M510 34 C435 12, 365 44, 385 88 C405 130, 520 120, 525 162 C528 190, 465 206, 360 198"
            fill="none"
            stroke="url(#solveranGold)"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M210 198 Q480 218 760 128 Q795 112 720 96"
            fill="none"
            stroke="url(#solveranGold)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Orbiting Golden Globe */}
          <circle cx="695" cy="112" r="46" fill="url(#solveranGold)" stroke="#8A6114" strokeWidth="2.5" />
          <ellipse cx="695" cy="112" rx="22" ry="45" fill="none" stroke="#FFF7D6" strokeWidth="2" opacity="0.7" />
          <line x1="650" y1="112" x2="740" y2="112" stroke="#FFF7D6" strokeWidth="2" opacity="0.7" />
          <path d="M660 90 Q695 102 730 90" fill="none" stroke="#FFF7D6" strokeWidth="1.8" opacity="0.6" />
          <path d="M660 134 Q695 122 730 134" fill="none" stroke="#FFF7D6" strokeWidth="1.8" opacity="0.6" />
        </svg>
      </div>

      {/* Right: Typed SOLVÉRAN® Luxury Brand Typography */}
      <div className="leading-tight">
        <div
          className={`font-luxury flex items-center gap-0.5 font-bold tracking-[0.16em] ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          } ${dark ? 'text-[#E8C97A]' : 'text-[#0D0F14]'}`}
        >
          SOLVÉRAN<span className="text-[10px] align-top text-[#C89B3C]">®</span>
        </div>
        <div
          className={`text-[9px] font-bold tracking-[0.22em] ${
            dark ? 'text-[#C89B3C]' : 'text-[#9A7020]'
          }`}
        >
          GLOBAL REALTY GROUP
        </div>
        {!compact && (
          <>
            <div
              className={`text-[8px] font-semibold tracking-[0.18em] ${
                dark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              A NEW STANDARD IN REAL ESTATE
            </div>
            <div className="mt-0.5 text-[8px] font-bold tracking-[0.14em] text-[#C89B3C]">
              BUY &nbsp;|&nbsp; SELL &nbsp;|&nbsp; RENT &nbsp;|&nbsp; INVEST &nbsp;|&nbsp; MANAGE
            </div>
          </>
        )}
      </div>
    </div>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="shrink-0">
      {inner}
    </Link>
  );
}
