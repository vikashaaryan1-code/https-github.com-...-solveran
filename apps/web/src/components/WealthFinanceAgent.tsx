'use client';

import { useMemo, useState } from 'react';
import {
  Bot,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Landmark,
  ShieldCheck,
  Sparkles,
  CreditCard,
} from 'lucide-react';
import { formatCurrency } from '@/data/mockProperties';

export function WealthFinanceAgent() {
  const [monthlyIncome, setMonthlyIncome] = useState(350000);
  const [existingEmis, setExistingEmis] = useState(45000);
  const [creditUtilPct, setCreditUtilPct] = useState(28);
  const [targetPropertyPrice, setTargetPropertyPrice] = useState(24000000);
  const [currency, setCurrency] = useState<'INR' | 'AED' | 'GBP' | 'USD'>('INR');

  const dtiPct = Math.round(((existingEmis + targetPropertyPrice * 0.0065) / Math.max(1, monthlyIncome)) * 100);

  const healthScore = useMemo(() => {
    let score = 92;
    if (creditUtilPct > 30) score -= Math.min(22, (creditUtilPct - 30) * 0.7);
    if (dtiPct > 45) score -= Math.min(25, (dtiPct - 45) * 0.8);
    return Math.max(35, Math.min(98, Math.round(score)));
  }, [creditUtilPct, dtiPct]);

  const creditMistakes = useMemo(() => {
    const items: { severity: 'WARN' | 'OK'; text: string }[] = [];
    if (creditUtilPct > 30) {
      items.push({
        severity: 'WARN',
        text: `Credit utilization is ${creditUtilPct}% (keep under 30% to boost Home Loan approval odds & lower rate by 0.35%).`,
      });
    } else {
      items.push({
        severity: 'OK',
        text: `Credit utilization is healthy at ${creditUtilPct}% — eligible for prime tier interest rates.`,
      });
    }
    if (dtiPct > 45) {
      items.push({
        severity: 'WARN',
        text: `Projected Debt-to-Income is ${dtiPct}%. Increase down payment by 8% or clear short-term EMIs first.`,
      });
    } else {
      items.push({
        severity: 'OK',
        text: `Projected Debt-to-Income (${dtiPct}%) is within safe RBI / Central Bank lending norms.`,
      });
    }
    return items;
  }, [creditUtilPct, dtiPct]);

  const bestRate = healthScore >= 80 ? 8.35 : healthScore >= 65 ? 8.75 : 9.35;
  const standardRate = 9.15;
  const loanPrincipal = Math.round(targetPropertyPrice * 0.8);
  const estSavings = Math.max(0, Math.round(((standardRate - bestRate) / 100) * loanPrincipal * 6));

  return (
    <div className="space-y-6">
      {/* Top Health Score + AI Advisor Banner */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-dark rounded-3xl p-6 text-white lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C97A]">
              <Bot className="h-4 w-4 text-[#C89B3C]" /> SOLVÉRAN® CA &amp; WEALTH AI
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              ACTIVE
            </span>
          </div>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="font-luxury text-5xl font-bold text-[#E8C97A]">{healthScore}</span>
            <span className="text-sm text-slate-400">/ 100 Financial Health</span>
          </div>
          <div className="mt-2 text-xs font-semibold text-emerald-400">
            {healthScore >= 75 ? 'Excellent — Pre-Qualified for Prime Home Loan' : 'Optimization Recommended Before Applying'}
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] to-emerald-400 transition-all"
              style={{ width: `${healthScore}%` }}
            />
          </div>
        </div>

        {/* Inputs Panel */}
        <div className="glass-light grid gap-4 rounded-3xl p-6 sm:grid-cols-2 lg:col-span-8">
          <div>
            <label className="text-xs font-bold text-slate-700">Currency Market</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as 'INR' | 'AED' | 'GBP' | 'USD')}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="INR">India (INR)</option>
              <option value="AED">UAE (AED)</option>
              <option value="GBP">UK (GBP)</option>
              <option value="USD">USA (USD)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Target Property Budget</label>
            <input
              type="number"
              value={targetPropertyPrice}
              onChange={(e) => setTargetPropertyPrice(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Monthly Net Income</label>
            <input
              type="number"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Credit Utilization ({creditUtilPct}%)</label>
            <input
              type="range"
              min={5}
              max={85}
              value={creditUtilPct}
              onChange={(e) => setCreditUtilPct(Number(e.target.value))}
              className="mt-2 w-full accent-[#C89B3C]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700">Existing Monthly EMIs</label>
            <input
              type="number"
              value={existingEmis}
              onChange={(e) => setExistingEmis(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
        </div>
      </div>

      {/* 3 Autonomous CA Modules */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* 1. Credit Mistake Detector */}
        <div className="glass-light glass-3d-card space-y-3 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7020]">
            <CreditCard className="h-4 w-4 text-[#C89B3C]" /> Credit Mistake Detector
          </div>
          <div className="space-y-2.5">
            {creditMistakes.map((m) => (
              <div
                key={m.text}
                className={`flex items-start gap-2 rounded-2xl p-3 text-xs ${
                  m.severity === 'WARN' ? 'bg-amber-50 text-amber-900' : 'bg-emerald-50 text-emerald-900'
                }`}
              >
                {m.severity === 'WARN' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                <span>{m.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Home Loan Optimizer */}
        <div className="glass-light glass-3d-card space-y-3 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7020]">
            <Landmark className="h-4 w-4 text-[#C89B3C]" /> Better Home Loan Finder
          </div>
          <div className="font-luxury text-3xl font-bold text-[#0D0F14]">{bestRate}% p.a.</div>
          <p className="text-xs text-slate-600">
            Matched Prime Rate on 80% LTV ({formatCurrency(loanPrincipal, currency)}) vs standard {standardRate}%.
          </p>
          <div className="rounded-2xl bg-[#0D0F14] p-3.5 text-xs text-white">
            <div className="text-[10px] text-[#C89B3C]">ESTIMATED INTEREST SAVED</div>
            <div className="mt-0.5 text-lg font-bold text-emerald-400">
              {formatCurrency(estSavings, currency)}
            </div>
          </div>
        </div>

        {/* 3. Investment Opportunity */}
        <div className="glass-light glass-3d-card space-y-3 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7020]">
            <TrendingUp className="h-4 w-4 text-[#C89B3C]" /> Top Yield Opportunities
          </div>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center justify-between rounded-xl bg-white p-2.5 ring-1 ring-slate-200">
              <span className="font-semibold">Dubai Marina Villa</span>
              <span className="font-bold text-emerald-600">7.8% Net Yield</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-white p-2.5 ring-1 ring-slate-200">
              <span className="font-semibold">Mumbai Worli Grade-A</span>
              <span className="font-bold text-[#9A7020]">9.2% YoY + 4.1%</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-white p-2.5 ring-1 ring-slate-200">
              <span className="font-semibold">London Canary Wharf</span>
              <span className="font-bold text-emerald-600">4.8% GBP Yield</span>
            </li>
          </ul>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C89B3C]" /> Informational AI finance model
          </div>
        </div>
      </div>
    </div>
  );
}
