'use client';

import type { PropertyListing } from '@aurelion/shared';
import { ShieldCheck, Hammer, KeyRound, CircleDot } from 'lucide-react';

const AVAILABILITY_COLOR: Record<string, string> = {
  AVAILABLE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  UNDER_OFFER: 'bg-blue-50 text-blue-700 border-blue-200',
  RESERVED: 'bg-amber-50 text-amber-700 border-amber-200',
  SOLD: 'bg-slate-100 text-slate-600 border-slate-200',
};

const VERIFICATION_COLOR: Record<string, string> = {
  FULLY_VERIFIED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  AUTHORITY_VERIFIED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  OWNERSHIP_VERIFIED: 'bg-teal-50 text-teal-800 border-teal-200',
  VERIFICATION_PENDING: 'bg-amber-50 text-amber-800 border-amber-200',
  UNVERIFIED: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function PropertyStatusBar({ property }: { property: PropertyListing }) {
  const availCls = AVAILABILITY_COLOR[property.availabilityStatus] ?? 'bg-slate-50 text-slate-700 border-slate-200';
  const verifCls = VERIFICATION_COLOR[property.verificationStatus] ?? 'bg-slate-50 text-slate-700 border-slate-200';

  return (
    <div className="grid grid-cols-2 gap-1.5 text-[11px] font-medium">
      <div className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 ${availCls}`}>
        <CircleDot className="h-3 w-3 shrink-0" />
        <span className="truncate">{property.availabilityStatus.replace(/_/g, ' ')}</span>
      </div>
      <div className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 ${verifCls}`} title={property.authorityBadgeLabel}>
        <ShieldCheck className="h-3 w-3 shrink-0" />
        <span className="truncate">{property.verificationStatus.replace(/_/g, ' ')}</span>
      </div>
      <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700">
        <Hammer className="h-3 w-3 shrink-0 text-[#D4AF37]" />
        <span className="truncate">
          {property.constructionStatus.replace(/_/g, ' ')}
          {property.isOffPlan ? ` (${property.completionPercentage}%)` : ''}
        </span>
      </div>
      <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700">
        <KeyRound className="h-3 w-3 shrink-0 text-[#2563EB]" />
        <span className="truncate">{property.ownershipStatus.replace(/_/g, ' ')}</span>
      </div>
    </div>
  );
}
