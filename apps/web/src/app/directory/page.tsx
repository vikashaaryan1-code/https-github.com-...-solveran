import { TopNav } from '@/components/TopNav';
import { Building2, ShieldCheck, Users } from 'lucide-react';

const DIRECTORY = [
  { name: 'Emaar Signature Developments', type: 'Verified Developer', market: 'UAE (Dubai)', reg: 'DLD-DEV-1092' },
  { name: 'Oberoi Coastal Towers', type: 'Verified Developer', market: 'India (Mumbai)', reg: 'MahaRERA P51900018421' },
  { name: 'Horizon Global Channel Partners', type: 'Channel Partner', market: 'UAE & UK', reg: 'ORN-44821' },
  { name: 'SOLVÉRAN® India Master Franchise', type: 'Master Franchise', market: 'All India', reg: 'RERA-MAHA-A51900' },
];

export default function DirectoryPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0D0F14]">
      <TopNav />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
        <div>
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-bold">
            <Users className="h-7 w-7 text-[#C89B3C]" />
            SOLVÉRAN® Verified Developers, Agencies &amp; Partners Directory
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            KYC-checked builders, licensed brokerages, and regional franchise partners.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DIRECTORY.map((d) => (
            <div key={d.name} className="glass-light glass-3d-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#0D0F14] px-3 py-1 text-[10px] font-bold text-[#E8C97A]">
                  {d.type}
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" /> KYC Verified
                </span>
              </div>
              <h2 className="mt-3 flex items-center gap-2 text-lg font-bold">
                <Building2 className="h-4 w-4 text-[#C89B3C]" /> {d.name}
              </h2>
              <p className="mt-1 text-xs text-slate-600">Market: {d.market}</p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">Registration: {d.reg}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
