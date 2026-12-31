'use client';

import { useMemo, useState } from 'react';
import { Award, Download, Printer, ShieldCheck, FileCheck2, Sparkles } from 'lucide-react';
import { SolveranLogo } from '@/components/SolveranLogo';

export type CertificateType =
  | 'ALLOTMENT_LETTER'
  | 'AGREEMENT_FOR_SALE'
  | 'RERA_VERIFICATION_CERT'
  | 'COMPLETION_OCCUPANCY_CERT'
  | 'TITLE_CLEARANCE_CERT'
  | 'BROKER_AUTHORIZATION_LETTER'
  | 'COMMISSION_PAYOUT_STATEMENT'
  | 'BOOKING_RECEIPT_CERT';

const CERT_TEMPLATES: { id: CertificateType; title: string; subtitle: string; code: string }[] = [
  { id: 'ALLOTMENT_LETTER', title: 'Official Allotment Letter', subtitle: 'RERA / DLD Statutory Unit Allotment', code: 'ADR-ALLOT-2027' },
  { id: 'AGREEMENT_FOR_SALE', title: 'Agreement for Sale Proforma', subtitle: 'Registered Sale Covenant Summary', code: 'ADR-AFS-2027' },
  { id: 'RERA_VERIFICATION_CERT', title: 'RERA / DLD Verification Certificate', subtitle: '4-Axis Authority & Permit Clearance', code: 'ADR-RERA-CERT' },
  { id: 'COMPLETION_OCCUPANCY_CERT', title: 'Completion & Occupancy Certificate', subtitle: 'Ready-to-Move Habitation Clearance', code: 'ADR-CC-OC' },
  { id: 'TITLE_CLEARANCE_CERT', title: 'Title & Non-Encumbrance Certificate', subtitle: 'Legal Chain & Lien-Free Audit', code: 'ADR-TITLE-30Y' },
  { id: 'BROKER_AUTHORIZATION_LETTER', title: 'Broker Authorization Letter', subtitle: 'Official RERA / ORN Mandate', code: 'ADR-BRK-AUTH' },
  { id: 'COMMISSION_PAYOUT_STATEMENT', title: 'Commission Payout Statement', subtitle: 'Channel Partner & Broker Split Ledger', code: 'ADR-COMM-PAY' },
  { id: 'BOOKING_RECEIPT_CERT', title: 'Escrow Booking & Token Receipt', subtitle: 'Idempotent Reservation Confirmation', code: 'ADR-ESCROW-RCPT' },
];

export function CertificateStudio({ defaultType = 'ALLOTMENT_LETTER' }: { defaultType?: CertificateType }) {
  const [certType, setCertType] = useState<CertificateType>(defaultType);
  const [country, setCountry] = useState<'IN' | 'AE' | 'GB' | 'US'>('IN');
  const [recipientName, setRecipientName] = useState('Aarav Mehta');
  const [propertyTitle, setPropertyTitle] = useState('Aurelion Sky Penthouse • Worli Sea Face');
  const [reraNumber, setReraNumber] = useState('P51900054321');
  const [amount, setAmount] = useState('INR 14,50,00,000');
  const [unitCode, setUnitCode] = useState('TOWER-A / PH-4201');

  const meta = useMemo(() => CERT_TEMPLATES.find((c) => c.id === certType) ?? CERT_TEMPLATES[0], [certType]);

  const verificationHash = useMemo(() => {
    const seed = `${certType}-${country}-${reraNumber}-${recipientName}-${unitCode}`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `AUR-${country}-${(h >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
  }, [certType, country, reraNumber, recipientName, unitCode]);

  const issuedDate = '31 Dec 2026';

  const bodyText = useMemo(() => {
    switch (certType) {
      case 'ALLOTMENT_LETTER':
        return `This Official Allotment Letter confirms that ${recipientName} has been allotted Unit ${unitCode} in "${propertyTitle}" under Statutory Registration ${reraNumber} (${country}). Total consideration recorded: ${amount}. All 4-axis compliance checks (Availability, Authority Verification, Construction Milestone, and Ownership Chain) are active on the Aurelion Ledger.`;
      case 'AGREEMENT_FOR_SALE':
        return `This Agreement for Sale Proforma summarizes the binding sale terms between Akul Dravin Realty Group / Verified Promoter and ${recipientName} for Unit ${unitCode} at "${propertyTitle}" (Reg: ${reraNumber}) for a total value of ${amount}, subject to applicable ${country} escrow and registration laws.`;
      case 'RERA_VERIFICATION_CERT':
        return `This Verification Certificate attests that "${propertyTitle}" (${unitCode}) carries declared Regulatory ID ${reraNumber} in jurisdiction ${country}. Uploaded documents have passed AI Extraction, Structural Validation, and Authority Record Cross-Check on the Aurelion Compliance Engine.`;
      case 'COMPLETION_OCCUPANCY_CERT':
        return `This Completion & Occupancy Readiness Certificate confirms that "${propertyTitle}" (${unitCode}, Reg: ${reraNumber}) has achieved Ready-to-Move structural, fire-safety, utility, and habitation clearance for handover to ${recipientName}.`;
      case 'TITLE_CLEARANCE_CERT':
        return `This Title & Non-Encumbrance Certificate records that a 30-year chain of title audit for "${propertyTitle}" (${unitCode}, Reg: ${reraNumber}) shows clear marketable ownership without undisclosed court attachments or unreleased mortgages.`;
      case 'BROKER_AUTHORIZATION_LETTER':
        return `This Official Mandate authorizes ${recipientName} as an approved Marketing & Brokerage Partner for "${propertyTitle}" (Reg: ${reraNumber}, Jurisdiction: ${country}) under Akul Dravin Realty Group's strict role-isolated partner network.`;
      case 'COMMISSION_PAYOUT_STATEMENT':
        return `This Commission Payout Statement certifies that ${recipientName} is entitled to the settled brokerage/channel-partner distribution for "${propertyTitle}" (${unitCode}, Reg: ${reraNumber}) on transaction value ${amount}, routed via licensed banking rails.`;
      case 'BOOKING_RECEIPT_CERT':
        return `This Escrow Booking Receipt confirms receipt of reservation token towards "${propertyTitle}" (${unitCode}, Reg: ${reraNumber}) from ${recipientName} against total value ${amount}. Protected by idempotent ledger lock (${verificationHash}).`;
    }
  }, [certType, recipientName, unitCode, propertyTitle, reraNumber, country, amount, verificationHash]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${meta.title} - ${verificationHash}</title>
<style>
  body { font-family: Georgia, serif; background: #f7f5f0; color: #060913; padding: 40px; }
  .sheet { max-width: 820px; margin: 0 auto; background: #fff; border: 3px double #D4AF37; padding: 48px; }
  .brand { color: #060913; font-size: 13px; letter-spacing: 3px; font-weight: bold; }
  .gold { color: #B89124; }
  h1 { font-size: 28px; margin: 12px 0 4px; }
  .meta { font-family: sans-serif; font-size: 12px; color: #475569; margin-bottom: 24px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-family: sans-serif; font-size: 13px; background: #f8fafc; padding: 16px; border: 1px solid #e2e8f0; margin-bottom: 24px; }
  .body { font-size: 15px; line-height: 1.7; margin-bottom: 36px; }
  .footer { display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 20px; font-family: sans-serif; font-size: 12px; }
</style>
</head>
<body>
  <div class="sheet">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #C89B3C;padding-bottom:16px;margin-bottom:18px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="width:110px;height:42px;overflow:hidden;border:1px solid #C89B3C;border-radius:8px;background:#fff;padding:2px;">
          <svg viewBox="175 10 630 208" style="width:100%;height:100%;"><image href="${typeof window !== 'undefined' ? window.location.origin : ''}/api/brand/original-logo" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" /></svg>
        </div>
        <div>
          <div style="font-size:20px;font-weight:bold;letter-spacing:3px;color:#0D0F14;">SOLVÉRAN®</div>
          <div style="font-family:sans-serif;font-size:9px;font-weight:bold;letter-spacing:2px;color:#9A7020;">GLOBAL REALTY GROUP • A NEW STANDARD IN REAL ESTATE</div>
        </div>
      </div>
      <div style="text-align:right;font-family:sans-serif;font-size:10px;color:#9A7020;font-weight:bold;">
        BUY | SELL | RENT | INVEST | MANAGE
      </div>
    </div>
    <h1>${meta.title}</h1>
    <div class="meta">${meta.subtitle} • Certificate Code: ${meta.code} • Hash: ${verificationHash}</div>
    <div class="grid">
      <div><strong>Issued To:</strong> ${recipientName}</div>
      <div><strong>Jurisdiction:</strong> ${country}</div>
      <div><strong>Project / Asset:</strong> ${propertyTitle}</div>
      <div><strong>Unit / Reference:</strong> ${unitCode}</div>
      <div><strong>RERA / Permit No:</strong> ${reraNumber}</div>
      <div><strong>Value / Consideration:</strong> ${amount}</div>
    </div>
    <div class="body">${bodyText}</div>
    <div class="footer">
      <div><strong>Authorized Digital Seal</strong><br/>SOLVÉRAN® Global Realty Group • Powered by Akul Dravin Group<br/>F1-01, Noida Sector 15, Noida, UP, India - 201301</div>
      <div><strong>Issue Date:</strong> ${issuedDate}<br/><strong>Verification ID:</strong> ${verificationHash}<br/>legal@solveran.akuldravin.com</div>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${meta.id.toLowerCase()}-${verificationHash}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="glass-light space-y-4 rounded-3xl p-6 lg:col-span-5 print:hidden">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B89124]">
          <Sparkles className="h-4 w-4" /> Official Letter &amp; Certificate Studio
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700">Select Document / Certificate Type</label>
          <select
            value={certType}
            onChange={(e) => setCertType(e.target.value as CertificateType)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-[#060913]"
          >
            {CERT_TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-slate-700">Jurisdiction</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value as 'IN' | 'AE' | 'GB' | 'US')}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="IN">India (RERA)</option>
              <option value="AE">UAE (Dubai DLD)</option>
              <option value="GB">United Kingdom (HMRC)</option>
              <option value="US">United States (RESO)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">RERA / Permit Number</label>
            <input
              value={reraNumber}
              onChange={(e) => setReraNumber(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700">Buyer / Partner / Recipient Name</label>
          <input
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700">Property / Project Name</label>
          <input
            value={propertyTitle}
            onChange={(e) => setPropertyTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-slate-700">Unit / Mandate Code</label>
            <input
              value={unitCode}
              onChange={(e) => setUnitCode(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Deal / Consideration Value</label>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={handlePrint}
            className="btn-luxury-gold flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold"
          >
            <Printer className="h-4 w-4" /> Print / Save PDF
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#060913] py-2.5 text-xs font-bold text-[#F3E5AB] hover:bg-[#0B132B]"
          >
            <Download className="h-4 w-4" /> Download Official Copy
          </button>
        </div>
      </div>

      {/* Live Certificate Preview */}
      <div className="rounded-3xl border-2 border-[#C89B3C]/70 bg-white p-6 shadow-xl sm:p-10 lg:col-span-7">
        <div className="border-4 border-double border-[#C89B3C]/55 p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#C89B3C]/40 pb-4">
            <SolveranLogo href="" />
            <div className="text-right text-[10px] font-bold tracking-[0.14em] text-[#9A7020]">
              OFFICIAL STATUTORY INSTRUMENT
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-luxury mt-1 text-2xl font-bold text-[#0D0F14] sm:text-3xl">
                {meta.title}
              </h2>
              <p className="text-xs text-slate-500">{meta.subtitle}</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED SEAL
              </span>
              <span className="mt-1 font-mono text-[10px] text-slate-500">{verificationHash}</span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 rounded-2xl bg-[#F7F5F0] p-4 text-xs sm:grid-cols-2">
            <div><span className="text-slate-500">Issued To:</span> <strong className="text-[#060913]">{recipientName}</strong></div>
            <div><span className="text-slate-500">Jurisdiction:</span> <strong className="text-[#060913]">{country}</strong></div>
            <div><span className="text-slate-500">Project:</span> <strong className="text-[#060913]">{propertyTitle}</strong></div>
            <div><span className="text-slate-500">Unit / Ref:</span> <strong className="text-[#060913]">{unitCode}</strong></div>
            <div><span className="text-slate-500">RERA / Permit:</span> <strong className="text-[#060913]">{reraNumber}</strong></div>
            <div><span className="text-slate-500">Value:</span> <strong className="text-[#060913]">{amount}</strong></div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-700">{bodyText}</p>

          <div className="mt-4 rounded-xl bg-[#FAF8F4] px-3 py-2 text-[10px] text-slate-600">
        <strong>SOLVÉRAN® Global Realty Group • Powered by Akul Dravin Group</strong> |{' '}
        <strong>Head Office:</strong> F1-01, Noida Sector 15, Noida, Uttar Pradesh, India - 201301 •{' '}
        <strong>Legal:</strong> legal@solveran.akuldravin.com • <strong>Info:</strong> info@solveran.akuldravin.com
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-5 text-xs">
            <div className="flex items-center gap-2 text-[#060913]">
              <Award className="h-8 w-8 text-[#D4AF37]" />
              <div>
                <div className="font-bold">Authorized Signatory</div>
                <div className="text-[11px] text-slate-500">SOLVÉRAN® Global Compliance OS</div>
              </div>
            </div>
            <div className="text-right text-[11px] text-slate-500">
              <div className="flex items-center justify-end gap-1 font-semibold text-[#060913]">
                <FileCheck2 className="h-3.5 w-3.5 text-[#D4AF37]" /> Code: {meta.code}
              </div>
              <div>Issued: {issuedDate}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
