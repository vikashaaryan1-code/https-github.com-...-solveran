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
      {/* Left: Pixel-accurate SVG viewBox crop of the exact 3D Gold 'S' + Skyscrapers + Globe icon */}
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
          aria-label="SOLVÉRAN® Icon"
          preserveAspectRatio="xMidYMid meet"
        >
          <image
            href="/api/brand/original-logo"
            x="0"
            y="0"
            width="1000"
            height="500"
            preserveAspectRatio="none"
          />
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
