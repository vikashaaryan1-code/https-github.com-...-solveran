'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import {
  analyzeSubmissionAi,
  createSubmission,
  fetchFranchises,
  fetchSubmissions,
  updateSubmission,
  uploadFile,
  type FranchiseDTO,
  type PropertyCategory,
  type SubmissionDTO,
} from '@/lib/api';
import {
  UploadCloud,
  Sparkles,
  CheckCircle2,
  Clock,
  XCircle,
  FileText,
  Presentation,
  Image as ImageIcon,
  Pencil,
  Images,
  Layers,
} from 'lucide-react';

type UnitStatus = 'AVAILABLE' | 'RESERVED' | 'BOOKED' | 'SOLD';
const INITIAL_UNITS: Array<{ id: string; unit: string; floor: number; type: string; price: string; status: UnitStatus }> = [
  { id: 'u1', unit: '4001', floor: 40, type: '4BR Sky Penthouse', price: 'AED 9.2M', status: 'AVAILABLE' },
  { id: 'u2', unit: '4002', floor: 40, type: '3BR Corner Residence', price: 'AED 5.4M', status: 'RESERVED' },
  { id: 'u3', unit: '3901', floor: 39, type: '3BR Bayfront Suite', price: 'AED 4.95M', status: 'BOOKED' },
  { id: 'u4', unit: '3902', floor: 39, type: '2BR Luxury Residence', price: 'AED 3.2M', status: 'SOLD' },
];

export default function DeveloperPortalPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'DEVELOPER']}>
      <DeveloperPortalInner />
    </RoleGuard>
  );
}

function DeveloperPortalInner() {
  const [submissions, setSubmissions] = useState<SubmissionDTO[]>([]);
  const [units, setUnits] = useState(INITIAL_UNITS);
  const [franchises, setFranchises] = useState<FranchiseDTO[]>([]);
  const [catFilter, setCatFilter] = useState<'ALL' | PropertyCategory>('ALL');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [aiChecklist, setAiChecklist] = useState<string[]>([]);

  // Form state
  const [developerName, setDeveloperName] = useState('SOLVÉRAN® Signature Builders');
  const [reraNumber, setReraNumber] = useState('P51900018421');
  const [franchiseId, setFranchiseId] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PropertyCategory>('LUXURY_VILLA');
  const [countryCode, setCountryCode] = useState<'IN' | 'AE' | 'GB' | 'US'>('AE');
  const [city, setCity] = useState('Dubai');
  const [locality, setLocality] = useState('Palm Jumeirah');
  const [priceAmount, setPriceAmount] = useState(4500000);
  const [currency, setCurrency] = useState<'INR' | 'AED' | 'GBP' | 'USD'>('AED');
  const [areaValue, setAreaValue] = useState(3800);
  const [bedrooms, setBedrooms] = useState(4);
  const [description, setDescription] = useState('');
  const [bannerUrl, setBannerUrl] = useState(
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80'
  );
  const [galleryImages, setGalleryImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  ]);
  const [brochureUrl, setBrochureUrl] = useState(
    'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/brochure'
  );
  const [pptUrl, setPptUrl] = useState(
    'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/deck'
  );
  const [digitalTwinUrl, setDigitalTwinUrl] = useState(
    'http://localhost:4000/api/v1/collateral/22222222-2222-2222-2222-222222222202/deck'
  );

  const loadData = async () => {
    try {
      const [subRes, frRes] = await Promise.all([fetchSubmissions('ALL'), fetchFranchises()]);
      setSubmissions(subRes.items || []);
      setFranchises(frRes.items || []);
      if (!franchiseId && frRes.items?.length > 0) {
        setFranchiseId(frRes.items[0].id);
      }
    } catch {
      // graceful offline fallback
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFileUpload = async (
    file: File | undefined,
    target: 'BANNER' | 'GALLERY' | 'BROCHURE' | 'PPT'
  ) => {
    if (!file) return;
    setUploadingField(target);
    try {
      const uploaded = await uploadFile(file);
      if (target === 'BANNER') {
        setBannerUrl(uploaded.url);
        if (!galleryImages.includes(uploaded.url)) {
          setGalleryImages((prev) => [uploaded.url, ...prev]);
        }
      } else if (target === 'GALLERY') {
        setGalleryImages((prev) => [...prev, uploaded.url]);
      } else if (target === 'BROCHURE') {
        setBrochureUrl(uploaded.url);
      } else if (target === 'PPT') {
        setPptUrl(uploaded.url);
      }
      setMessage(`Uploaded ${uploaded.fileName} (${Math.round(uploaded.size / 1024)} KB)`);
    } catch {
      setMessage('File upload failed. Ensure Core API is running on port 4000.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleAiAutoFill = async () => {
    try {
      const analysis = await analyzeSubmissionAi({
        title: title || `${category.replace('_', ' ')} in ${locality}`,
        city,
        locality,
        countryCode,
        areaValue,
        priceAmount,
        brochureName: brochureUrl.split('/').pop(),
        pptName: pptUrl.split('/').pop(),
      });
      setCategory(analysis.suggestedCategory);
      setDescription(analysis.description);
      setAiChecklist(analysis.complianceChecklist);
      setMessage('AI Auto-Audit completed: Category, Description & Valuation enriched.');
    } catch {
      const catLabel = category.replace('_', ' ').toLowerCase();
      setDescription(
        `AI-Enriched Listing: Exclusive ${catLabel} in ${locality}, ${city} (${countryCode}) spanning ${areaValue.toLocaleString()} SQ FT. Includes verified developer brochure, investor PPT deck, and 3D digital twin preview.`
      );
    }
  };

  const startEdit = (s: SubmissionDTO) => {
    setEditingId(s.id);
    setDeveloperName(s.developerName);
    setReraNumber(s.reraNumber || '');
    setFranchiseId(s.franchiseId || '');
    setTitle(s.title);
    setCategory(s.category);
    setCountryCode(s.countryCode);
    setCity(s.city);
    setLocality(s.locality);
    setPriceAmount(s.priceAmount);
    setCurrency(s.currency);
    setAreaValue(s.areaValue);
    setBedrooms(s.bedrooms);
    setDescription(s.description);
    setBannerUrl(s.assets.bannerUrl);
    setGalleryImages(s.assets.images?.length ? s.assets.images : [s.assets.bannerUrl]);
    setBrochureUrl(s.assets.brochureUrl);
    setPptUrl(s.assets.pptUrl);
    setDigitalTwinUrl(s.assets.digitalTwinUrl || '');
    setMessage(`Editing "${s.title}". Updating will re-submit for Admin Approval.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setAiChecklist([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    setMessage('');
    try {
      const payload: Partial<SubmissionDTO> = {
        developerName,
        reraNumber: reraNumber.trim() || undefined,
        franchiseId: franchiseId || undefined,
        title: title.trim(),
        category,
        countryCode,
        city,
        locality,
        priceAmount,
        currency,
        areaValue,
        areaUnit: 'SQ_FT',
        bedrooms,
        bathrooms: bedrooms,
        description: description || `${title} in ${locality}, ${city}.`,
        assets: {
          bannerUrl,
          images: galleryImages.length ? galleryImages : [bannerUrl],
          brochureUrl,
          pptUrl,
          digitalTwinUrl: digitalTwinUrl || undefined,
        },
      };

      if (editingId) {
        await updateSubmission(editingId, payload);
        setMessage('Updated! Re-entered PENDING_APPROVAL gate for Admin review.');
      } else {
        await createSubmission(payload);
        setMessage('Submitted! Status is PENDING_APPROVAL. Once Admin approves, it goes live in Marketplace.');
      }
      resetForm();
      await loadData();
    } catch {
      setMessage('Error: Could not reach Core API on port 4000. Please ensure npm run dev:api is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const visibleSubmissions = submissions.filter(
    (s) => catFilter === 'ALL' || s.category === catFilter
  );

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        <div>
          <h1 className="font-luxury text-3xl font-semibold text-white">SOLVÉRAN® Developer &amp; Builder Connect Portal</h1>
          <p className="text-xs text-slate-400">
            Upload or update Projects, PPT Decks, Brochures, Banners & Multi-Image Galleries. Every upload/update enters the AI + Admin Approval Gate before publishing.
          </p>
        </div>

        {/* Upload / Update Form */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#D4AF37]">
              <UploadCloud className="h-5 w-5" />
              {editingId ? 'Update Existing Project & Assets' : 'Upload New Project / Assets'}
            </h2>
            <div className="flex items-center gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="button"
                onClick={handleAiAutoFill}
                className="flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI Auto-Analyze & Fill
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="text-xs text-slate-300">Developer / Builder Name</label>
                <input
                  value={developerName}
                  onChange={(e) => setDeveloperName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300">RERA / Authority Registration #</label>
                <input
                  value={reraNumber}
                  onChange={(e) => setReraNumber(e.target.value)}
                  placeholder="e.g., P51900018421 or DLD-TRK-994821"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300">Connected Franchise Partner</label>
                <select
                  value={franchiseId}
                  onChange={(e) => setFranchiseId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                >
                  <option value="">Direct (Master Admin)</option>
                  {franchises.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.countryCode})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300">Project / Property Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Palm Crescent Waterfront Villa"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                >
                  <option value="RESIDENTIAL">Residential</option>
                  <option value="LUXURY_VILLA">Luxury Villas</option>
                  <option value="OFF_PLAN">Off-Plan Projects</option>
                  <option value="COMMERCIAL">Commercial</option>
                  <option value="PLOTS_LAND">Plots & Land</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300">Market Country</label>
                <select
                  value={countryCode}
                  onChange={(e) => {
                    const c = e.target.value as 'IN' | 'AE' | 'GB' | 'US';
                    setCountryCode(c);
                    setCurrency(c === 'IN' ? 'INR' : c === 'AE' ? 'AED' : c === 'GB' ? 'GBP' : 'USD');
                  }}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                >
                  <option value="AE">UAE (AED)</option>
                  <option value="IN">India (INR)</option>
                  <option value="GB">UK (GBP)</option>
                  <option value="US">USA (USD)</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300">City & Locality</label>
                <div className="mt-1 flex gap-2">
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                  <input
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="Locality"
                    className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-300">Price ({currency}) & Area (SQ FT)</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="number"
                    value={priceAmount}
                    onChange={(e) => setPriceAmount(Number(e.target.value))}
                    className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="number"
                    value={areaValue}
                    onChange={(e) => setAreaValue(Number(e.target.value))}
                    className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-300">Bedrooms</label>
                <input
                  type="number"
                  min={0}
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300">3D Digital Twin URL (Optional)</label>
                <input
                  value={digitalTwinUrl}
                  onChange={(e) => setDigitalTwinUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Assets: Banner, Gallery Images, Brochure PDF, PPT */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <label className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5 text-[#D4AF37]" /> Banner Image (URL or Upload)
                  </span>
                  <label className="cursor-pointer rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#D4AF37] hover:bg-white/20">
                    {uploadingField === 'BANNER' ? 'Uploading...' : 'Upload File'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'BANNER')}
                    />
                  </label>
                </label>
                <input
                  value={bannerUrl}
                  onChange={(e) => setBannerUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <label className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Images className="h-3.5 w-3.5 text-emerald-400" /> Project Gallery ({galleryImages.length} images)
                  </span>
                  <label className="cursor-pointer rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 hover:bg-white/20">
                    {uploadingField === 'GALLERY' ? 'Uploading...' : '+ Add Image'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'GALLERY')}
                    />
                  </label>
                </label>
                <div className="mt-2 flex gap-2 overflow-x-auto">
                  {galleryImages.map((img, i) => (
                    <img
                      key={`${img}-${i}`}
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      className="h-9 w-14 shrink-0 rounded object-cover ring-1 ring-white/20"
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <label className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#D4AF37]" /> Brochure (PDF URL or Upload)
                  </span>
                  <label className="cursor-pointer rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#D4AF37] hover:bg-white/20">
                    {uploadingField === 'BROCHURE' ? 'Uploading...' : 'Upload PDF'}
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'BROCHURE')}
                    />
                  </label>
                </label>
                <input
                  value={brochureUrl}
                  onChange={(e) => setBrochureUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <label className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Presentation className="h-3.5 w-3.5 text-[#2563EB]" /> Investor Pitch (PPT / PPTX)
                  </span>
                  <label className="cursor-pointer rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#06B6D4] hover:bg-white/20">
                    {uploadingField === 'PPT' ? 'Uploading...' : 'Upload PPT'}
                    <input
                      type="file"
                      accept=".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'PPT')}
                    />
                  </label>
                </label>
                <input
                  value={pptUrl}
                  onChange={(e) => setPptUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300">Project Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Click 'AI Auto-Analyze & Fill' or write project highlights..."
                className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
              />
            </div>

            {aiChecklist.length > 0 && (
              <div className="rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/10 p-3 text-xs text-blue-200">
                <div className="font-bold text-white">AI Compliance & Asset Audit:</div>
                <ul className="mt-1 list-inside list-disc space-y-0.5">
                  {aiChecklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#D4AF37] px-6 py-2.5 text-xs font-bold text-[#0B132B] hover:bg-[#c59f2c] disabled:opacity-50"
              >
                {submitting
                  ? 'Saving...'
                  : editingId
                  ? 'Update & Re-Submit for Approval'
                  : 'Submit for Admin Approval'}
              </button>
              {message && <span className="text-xs text-emerald-300">{message}</span>}
            </div>
          </form>
        </section>

        {/* Submission Tracker */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Developer Submissions & Approval Status</h2>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'RESIDENTIAL', 'LUXURY_VILLA', 'OFF_PLAN', 'COMMERCIAL', 'PLOTS_LAND'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setCatFilter(cat)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      catFilter === cat ? 'bg-[#D4AF37] text-[#0B132B]' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {cat.replace('_', ' ')}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-3">
            {visibleSubmissions.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={s.assets.bannerUrl}
                    alt={s.title}
                    className="h-14 w-20 rounded-lg object-cover"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#D4AF37]">
                      {s.category} • {s.city}, {s.countryCode} • {s.developerName}
                      {s.franchiseName ? ` • ${s.franchiseName}` : ''}
                    </div>
                    <div className="text-sm font-bold text-white">{s.title}</div>
                    <div className="text-[11px] text-slate-400">
                      Assets: Banner • {s.assets.images?.length || 1} Image(s) • Brochure PDF • PPT Deck{' '}
                      {s.assets.digitalTwinUrl ? '• 3D Twin' : ''}
                    </div>
                    {s.rejectionReason && (
                      <div className="mt-1 text-[11px] text-rose-300">
                        Rejection Note: {s.rejectionReason}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(s)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit / Update
                  </button>
                  {s.approvalStatus === 'APPROVED' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> APPROVED (LIVE)
                    </span>
                  )}
                  {s.approvalStatus === 'PENDING_APPROVAL' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
                      <Clock className="h-3.5 w-3.5" /> PENDING APPROVAL
                    </span>
                  )}
                  {s.approvalStatus === 'REJECTED' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300">
                      <XCircle className="h-3.5 w-3.5" /> REJECTED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Tower / Floor / Unit Inventory Matrix */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Layers className="h-5 w-5 text-[#2563EB]" />
            Live Tower / Floor / Unit Inventory Matrix
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {units.map((u) => (
              <div key={u.id} className="space-y-2.5 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-white">Unit {u.unit} (Fl {u.floor})</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#D4AF37]">
                    {u.status}
                  </span>
                </div>
                <div className="text-xs text-slate-300">{u.type} • {u.price}</div>
                <div className="flex flex-wrap gap-1">
                  {(['AVAILABLE', 'RESERVED', 'BOOKED', 'SOLD'] as UnitStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setUnits((prev) => prev.map((x) => (x.id === u.id ? { ...x, status: st } : x)))}
                      className={`rounded px-2 py-1 text-[10px] font-semibold ${
                        u.status === st ? 'bg-[#2563EB] text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
