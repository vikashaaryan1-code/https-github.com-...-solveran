'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatCurrency } from '@/data/mockProperties';

export function MortgageCalculatorWidget() {
  const [currency, setCurrency] = useState<'AED' | 'INR' | 'GBP' | 'USD'>('AED');
  const [price, setPrice] = useState(2850000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  const loanAmount = price * (1 - downPct / 100);
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const monthlyPayment =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) /
        (Math.pow(1 + monthlyRate, n) - 1)
      : loanAmount / n;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#0B132B]">
            <Calculator className="h-5 w-5 text-[#2563EB]" />
            Global Mortgage & Affordability Calculator
          </h3>
          <p className="text-xs text-slate-500">
            Multi-currency EMI & financing estimator (Zillow / PropertyGuru benchmark)
          </p>
        </div>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value as 'AED' | 'INR' | 'GBP' | 'USD')}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B132B]"
        >
          <option value="AED">AED (UAE)</option>
          <option value="INR">INR (India)</option>
          <option value="GBP">GBP (UK)</option>
          <option value="USD">USD (USA)</option>
        </select>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Property Price ({currency})
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Math.max(100000, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Interest Rate (% p.a.): <strong>{rate}%</strong>
              </label>
              <input
                type="range"
                min={2}
                max={12}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-3 w-full accent-[#2563EB]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Down Payment: <strong>{downPct}%</strong>
              </label>
              <input
                type="range"
                min={10}
                max={80}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#D4AF37]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Loan Tenure: <strong>{years} Years</strong>
              </label>
              <input
                type="range"
                min={5}
                max={30}
                step={5}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-2 w-full accent-[#0B132B]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-[#0B132B] p-5 text-white">
          <div className="text-xs font-medium text-[#F3E5AB]">Estimated Monthly Payment</div>
          <div className="mt-1 text-3xl font-bold text-[#D4AF37]">
            {formatCurrency(Math.round(monthlyPayment), currency)}
            <span className="text-xs font-normal text-slate-300"> /mo</span>
          </div>
          <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Loan Principal:</span>
              <span className="font-semibold text-white">
                {formatCurrency(Math.round(loanAmount), currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Down Payment:</span>
              <span className="font-semibold text-white">
                {formatCurrency(Math.round(price - loanAmount), currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
