'use client';

import { X, CheckCircle2 } from 'lucide-react';
import type { SubmissionDTO } from '@/lib/api';
import { formatCurrency } from '@/data/mockProperties';

export function CompareModal({
  items,
  onClose,
}: {
  items: SubmissionDTO[];
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-[#0B132B] hover:bg-slate-200"
          aria-label="Close compare modal"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-xl font-bold text-[#0B132B]">Side-by-Side Property Comparison</h2>
        <p className="text-xs text-slate-500">
          Comparing {items.length} properties across price, area, 4-axis verification, and AI valuation
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 font-bold text-slate-500">Metric</th>
                {items.map((item) => (
                  <th key={item.id} className="px-3 py-3 font-bold text-[#0B132B]">
                    {item.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Market & Location</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3">
                    {item.locality}, {item.city} ({item.countryCode})
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Asking Price</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3 font-bold text-[#0B132B]">
                    {formatCurrency(item.priceAmount, item.currency)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">AI Est. Valuation</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3 font-semibold text-[#2563EB]">
                    {formatCurrency(item.aiEstimatedValue, item.currency)} (
                    {Math.round(item.aiValuationConfidence * 100)}%)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Area & Config</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3">
                    {item.areaValue.toLocaleString()} {item.areaUnit} • {item.bedrooms} Bed /{' '}
                    {item.bathrooms} Bath
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Verification</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.verificationStatus.replace(/_/g, ' ')}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Construction</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3">
                    {item.constructionStatus.replace(/_/g, ' ')} ({item.completionPercentage}%)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">Ownership</td>
                {items.map((item) => (
                  <td key={item.id} className="px-3 py-3">
                    {item.ownershipStatus.replace(/_/g, ' ')}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
