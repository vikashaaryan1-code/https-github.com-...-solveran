import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { Download, Sparkles, Palette } from 'lucide-react';

const BRAND_DOWNLOADS = [
  {
    title: 'SOLVÉRAN® Primary Corporate Logo',
    desc: 'Studio-remastered 3D metallic gold & onyx logo with BUY | SELL | RENT | INVEST | MANAGE pillars.',
    src: '/api/brand/logo',
    filename: 'solveran-global-realty-logo.jpg',
  },
  {
    title: 'SOLVÉRAN® Onyx Crest Emblem (1:1)',
    desc: 'Square luxury crest for dark portals, mobile app icon, and certificate seals.',
    src: '/api/brand/emblem',
    filename: 'solveran-emblem.jpg',
  },
  {
    title: '1 Jan 2027 Grand Launch Cinematic Banner',
    desc: '16:9 twilight obsidian-and-gold skyline banner for hero & ad campaigns.',
    src: '/api/brand/launch-banner',
    filename: 'solveran-launch-banner.jpg',
  },
  {
    title: 'Executive Client & Advisor Hologram Scene',
    desc: '16:9 editorial boardroom consultation visual for wealth & brokerage decks.',
    src: '/api/brand/advisory-scene',
    filename: 'solveran-advisory-scene.jpg',
  },
  {
    title: '4D Glass Digital Twin Architectural Poster',
    desc: '4:3 exterior-to-interior 4D glass villa & tower wireframe poster.',
    src: '/api/brand/4d-poster',
    filename: 'solveran-4d-poster.jpg',
  },
];

const PALETTE = [
  { name: 'Deep Onyx', hex: '#0D0F14', role: 'Primary Dark Surfaces & Typography' },
  { name: '24K Burnished Gold', hex: '#C89B3C', role: 'Brand Crest, Borders & Luxury CTAs' },
  { name: 'Champagne Gold', hex: '#E8C97A', role: 'Highlights & Metallic Gradients' },
  { name: 'Antique Bronze Gold', hex: '#9A7020', role: 'Subtitles & Engraved Seals' },
  { name: 'Pearl Ivory', hex: '#FAF8F4', role: 'Primary Light Canvas & Editorial Cards' },
];

export default function BrandKitPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <section className="bg-[#0D0F14] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#E8C97A]">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" /> SOLVÉRAN® OFFICIAL BRAND KIT
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            SOLVÉRAN® Global Realty Group — Identity, Banners &amp; Posters
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            A New Standard in Real Estate • Unified Onyx &amp; 24K Burnished Gold Brand System across Web, Mobile, Letters &amp; Certificates.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        {/* Color Palette */}
        <section className="glass-light rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Palette className="h-5 w-5 text-[#C89B3C]" /> Signature Color System
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PALETTE.map((c) => (
              <div key={c.hex} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="h-20 w-full" style={{ backgroundColor: c.hex }} />
                <div className="p-3 text-xs">
                  <div className="font-bold text-[#0D0F14]">{c.name}</div>
                  <div className="font-mono text-[11px] text-[#9A7020]">{c.hex}</div>
                  <div className="mt-1 text-[11px] text-slate-500">{c.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Downloadable Brand Assets, Banners & Posters */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BRAND_DOWNLOADS.map((item) => (
            <div key={item.title} className="glass-light glass-3d-card flex flex-col justify-between overflow-hidden rounded-3xl">
              <div>
                <div className="h-52 w-full bg-[#0D0F14] p-2">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full rounded-2xl object-contain"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0D0F14]">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={item.src}
                  download={item.filename}
                  className="btn-luxury-gold flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold"
                >
                  <Download className="h-4 w-4" /> Download Asset
                </a>
              </div>
            </div>
          ))}
        </section>
      </main>

      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
