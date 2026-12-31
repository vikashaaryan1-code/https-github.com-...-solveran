'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import { API_BASE } from '@/lib/api';
import { getSession } from '@/lib/auth';
import { FileCheck2, UploadCloud, ShieldCheck, AlertTriangle, FileText } from 'lucide-react';

type DocStage = 'UPLOADED' | 'AI_EXTRACTED' | 'STRUCTURALLY_VALID' | 'SOURCE_VERIFIED' | 'LEGALLY_REVIEWED';

interface DocItem {
  id: string;
  propertyTitle: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  stateProvince: string;
  documentType: string;
  documentNumber: string;
  sourceAuthority: string;
  privacyClassification: string;
  verificationStage: DocStage;
  version: number;
}

const COUNTRY_CHECKLISTS: Record<string, string[]> = {
  IN: [
    'RERA Project Registration Certificate & Declaration Form B',
    'Bihar / State RERA 2025 Proformas (Allotment Letter, Agreement for Sale, Conveyance Deed)',
    'Registered Sale / Mother Deed Chain & Non-Encumbrance Certificate',
    'Sanctioned Building Plan, Fire NOC & Occupancy Certificate',
  ],
  AE: [
    'DLD Title Deed & Trakheesi Advertising Permit QR',
    'Contract A (Seller-Broker), Contract B (Buyer-Broker), Contract F (Sale)',
    'Off-Plan Escrow Account Verification & Developer RERA ID',
  ],
  GB: [
    'HM Land Registry Title Plan & EPC Certificate',
    'HMRC AML Customer Due Diligence & Source of Funds / Wealth',
    'Local Authority, Water/Drainage & Environmental Searches',
  ],
  US: [
    'State Real Estate License & Seller Property Disclosure',
    'Purchase & Sale Agreement + Title Commitment',
    'FinCEN RRE Status: Configurable Legal Service (Mar 2026 Vacatur/Appeal Tracked)',
  ],
};

const STAGES: DocStage[] = ['UPLOADED', 'AI_EXTRACTED', 'STRUCTURALLY_VALID', 'SOURCE_VERIFIED', 'LEGALLY_REVIEWED'];

export default function DocumentIntelligencePage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'DEVELOPER', 'CHANNEL_PARTNER', 'BROKER', 'FRANCHISE']}>
      <DocumentsInner />
    </RoleGuard>
  );
}

function DocumentsInner() {
  const session = getSession();
  const isAdmin = session?.user.role === 'MASTER_ADMIN';

  const [docs, setDocs] = useState<DocItem[]>([]);
  const [country, setCountry] = useState<'IN' | 'AE' | 'GB' | 'US'>('IN');
  const [propertyTitle, setPropertyTitle] = useState('');
  const [documentType, setDocumentType] = useState('RERA_PROJECT_REGISTRATION_FORM_B');
  const [documentNumber, setDocumentNumber] = useState('');
  const [sourceAuthority, setSourceAuthority] = useState('State RERA Authority');

  const headers = (): Record<string, string> =>
    session?.token
      ? { 'Content-Type': 'application/json', Authorization: `Bearer ${session.token}` }
      : { 'Content-Type': 'application/json' };

  const load = async () => {
    try {
      const res = await fetch(`${API_BASE}/documents`, { headers: headers(), cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      setDocs(json.data || []);
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyTitle.trim()) return;
    await fetch(`${API_BASE}/documents`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({
        propertyTitle: propertyTitle.trim(),
        countryCode: country,
        documentType,
        documentNumber: documentNumber || 'PENDING-OCR',
        sourceAuthority,
      }),
    });
    setPropertyTitle('');
    setDocumentNumber('');
    await load();
  };

  const advanceStage = async (doc: DocItem) => {
    const idx = STAGES.indexOf(doc.verificationStage);
    const next = STAGES[Math.min(idx + 1, STAGES.length - 1)];
    await fetch(`${API_BASE}/documents/${doc.id}/stage`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ stage: next }),
    });
    await load();
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <TopNav dark />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-white">
            <FileCheck2 className="h-6 w-6 text-[#D4AF37]" />
            Global Document Intelligence & Legal Due Diligence Engine
          </h1>
          <p className="text-xs text-slate-400">
            5-Stage Verification Separation: Uploaded ≠ AI Extracted ≠ Structurally Valid ≠ Source Verified ≠ Legally Reviewed
          </p>
        </div>

        {/* Country Regulatory Checklist */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#D4AF37]">
              Jurisdiction Document Requirements ({country})
            </h2>
            <div className="flex gap-1.5">
              {(['IN', 'AE', 'GB', 'US'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCountry(c)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold ${
                    country === c ? 'bg-[#D4AF37] text-[#0B132B]' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {COUNTRY_CHECKLISTS[country].map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-xl bg-white/5 p-3 text-xs text-slate-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Upload Document to Vault */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-white">
            <UploadCloud className="h-4 w-4 text-[#2563EB]" />
            Upload Property / KYC / Legal Document
          </h2>
          <form onSubmit={handleUpload} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              required
              value={propertyTitle}
              onChange={(e) => setPropertyTitle(e.target.value)}
              placeholder="Property / Project Title"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            >
              <option value="RERA_PROJECT_REGISTRATION_FORM_B">RERA Registration / Form B</option>
              <option value="SALE_CONVEYANCE_DEED">Sale / Conveyance Deed</option>
              <option value="DLD_CONTRACT_A_AND_TRAKHEESI">Dubai Contract A / Trakheesi</option>
              <option value="BIHAR_RERA_AGREEMENT_FOR_SALE">Bihar RERA Agreement for Sale</option>
              <option value="UK_AML_SOURCE_OF_FUNDS">UK AML / Source of Funds</option>
            </select>
            <input
              value={documentNumber}
              onChange={(e) => setDocumentNumber(e.target.value)}
              placeholder="Document / RERA / Permit #"
              className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <div className="flex gap-2">
              <input
                value={sourceAuthority}
                onChange={(e) => setSourceAuthority(e.target.value)}
                placeholder="Issuing Authority"
                className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-2 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-bold text-[#0B132B] hover:bg-[#c59f2c]"
              >
                Upload
              </button>
            </div>
          </form>
        </section>

        {/* Document Vault & 5-Stage Verification */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <FileText className="h-5 w-5 text-[#D4AF37]" />
            Document Vault & Verification Pipeline ({docs.length})
          </h2>
          <div className="space-y-3">
            {docs.map((d) => (
              <div
                key={d.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-xs font-bold text-[#D4AF37]">
                    {d.countryCode} • {d.documentType} • v{d.version} ({d.privacyClassification})
                  </div>
                  <div className="text-sm font-bold text-white">{d.propertyTitle}</div>
                  <div className="text-xs text-slate-400">
                    Authority: {d.sourceAuthority} • Doc #: {d.documentNumber}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#2563EB]/20 px-3 py-1 text-[11px] font-bold text-[#06B6D4]">
                    {d.verificationStage}
                  </span>
                  {isAdmin && d.verificationStage !== 'LEGALLY_REVIEWED' && (
                    <button
                      onClick={() => advanceStage(d)}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      Verify Next Stage →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-[11px] text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Legal Safeguard: Smart Agreement drafts use approved versioned templates only and require qualified human legal sign-off.
          </p>
        </section>

        <section className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              Official Letters &amp; Certificates Studio
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Generate &amp; print Allotment Letters, Agreements for Sale, RERA Verification Certificates, Occupancy Certificates, and Broker Mandates.
            </p>
          </div>
          <a
            href="/certificates"
            className="btn-luxury-gold rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            Open Letters &amp; Certificates →
          </a>
        </section>
      </main>
    </div>
  );
}
