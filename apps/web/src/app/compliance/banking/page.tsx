import { TopNav } from '@/components/TopNav';
import { LuxuryFooter } from '@/components/LuxuryFooter';
import { WhatsAppAgentWidget } from '@/components/WhatsAppAgentWidget';
import { Landmark, Lock, CheckCircle2 } from 'lucide-react';

export default function BankingCompliancePage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#060913]">
      <TopNav />
      <section className="bg-[#060913] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#F3E5AB]">
            <Landmark className="h-3.5 w-3.5 text-[#D4AF37]" /> BANKING, ESCROW &amp; MORTGAGE RULES
          </div>
          <h1 className="font-luxury mt-3 text-4xl font-semibold sm:text-5xl">
            Banking, Escrow, KYC &amp; Payment Governance
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Licensed payment rails, Loan-to-Value (LTV) limits, and client-money protection standards.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <div className="glass-light space-y-4 rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Lock className="h-5 w-5 text-[#2563EB]" /> Core Financial Safeguards
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
              <div className="font-bold text-[#060913]">Licensed Payment Adapters Only</div>
              <p className="mt-1 text-slate-600">
                All bookings and payouts route through Stripe, Razorpay, or Adyen. Property deposits and escrow funds are held only via licensed banking partners.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
              <div className="font-bold text-[#060913]">Idempotent Transactions &amp; Audit Ledger</div>
              <p className="mt-1 text-slate-600">
                Every booking uses an `Idempotency-Key` to prevent duplicate charges, and commission ledgers are append-only with FX rate timestamps.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
              <div className="font-bold text-[#060913]">RBI / Central Bank LTV Guidelines</div>
              <p className="mt-1 text-slate-600">
                Mortgage calculators reflect local Loan-to-Value (LTV) and Debt-Burden-Ratio (DBR) norms for India, UAE, UK, and USA.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
              <div className="font-bold text-[#060913]">AI Level 3 Financial Restriction</div>
              <p className="mt-1 text-slate-600">
                AI agents cannot initiate unapproved bank transfers, ad spend above caps, or commission payouts without human authorization.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> AML / KYC verification required before partner payouts.
          </div>
        </div>
      </main>
      <WhatsAppAgentWidget />
      <LuxuryFooter />
    </div>
  );
}
