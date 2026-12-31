'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import { API_BASE } from '@/lib/api';
import { getSession } from '@/lib/auth';
import { Building2, Network, PlusCircle, Users } from 'lucide-react';

interface BranchItem {
  id: string;
  branchCode: string;
  name: string;
  countryCode: 'IN' | 'AE' | 'GB' | 'US';
  city: string;
  managerName: string;
  headcount: number;
  activeStockCount: number;
  status: 'ACTIVE' | 'SUSPENDED';
}

const DEPARTMENTS = [
  '01. Executive & Strategy',
  '02. Sales & Business Development',
  '03. Property Acquisition',
  '04. Property Verification & Legal',
  '05. Marketing & Growth',
  '06. Customer Support & CRM',
  '07. Finance & Accounts',
  '08. HR & Administration',
  '09. Franchise Operations',
  '10. Branch Operations',
  '11. Property Management',
  '12. Technology & IT',
  '13. Data & AI Operations',
  '14. Investment & Research',
  '15. Quality & Internal Audit',
];

export default function EnterpriseOSPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN', 'FRANCHISE']}>
      <EnterpriseInner />
    </RoleGuard>
  );
}

function EnterpriseInner() {
  const session = getSession();
  const isAdmin = session?.user.role === 'MASTER_ADMIN';
  const [branches, setBranches] = useState<BranchItem[]>([]);

  const [branchCode, setBranchCode] = useState('');
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState<'IN' | 'AE' | 'GB' | 'US'>('IN');
  const [city, setCity] = useState('');
  const [managerName, setManagerName] = useState('');

  const headers = (): Record<string, string> =>
    session?.token
      ? { 'Content-Type': 'application/json', Authorization: `Bearer ${session.token}` }
      : { 'Content-Type': 'application/json' };

  const loadBranches = async () => {
    try {
      const res = await fetch(`${API_BASE}/branches`, { headers: headers(), cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      setBranches(json.data || []);
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    loadBranches();
  }, []);

  const handleAddBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !branchCode.trim() || !city.trim()) return;
    await fetch(`${API_BASE}/branches`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ branchCode, name, countryCode, city, managerName }),
    });
    setBranchCode('');
    setName('');
    setCity('');
    setManagerName('');
    await loadBranches();
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="font-luxury flex items-center gap-2 text-3xl font-semibold text-white">
            <Network className="h-6 w-6 text-[#C89B3C]" />
            SOLVÉRAN® Enterprise Multi-Branch, Departments &amp; HRMS OS
          </h1>
          <p className="text-xs text-slate-400">
            Parent–Child Hierarchy: Global Head Office → Country HQ → Franchises → Branches → 15 Departments
          </p>
        </div>

        {isAdmin && (
          <section className="glass-dark rounded-2xl p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#D4AF37]">
              <PlusCircle className="h-4 w-4" /> Create New Company Branch
            </h2>
            <form onSubmit={handleAddBranch} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <input
                required
                value={branchCode}
                onChange={(e) => setBranchCode(e.target.value)}
                placeholder="Branch Code (IN-DEL-01)"
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
              />
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Branch Name"
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
              />
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value as 'IN' | 'AE' | 'GB' | 'US')}
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
              >
                <option value="IN">India (IN)</option>
                <option value="AE">UAE (AE)</option>
                <option value="GB">UK (GB)</option>
                <option value="US">USA (US)</option>
              </select>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
              />
              <div className="flex gap-2">
                <input
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  placeholder="Manager"
                  className="w-1/2 rounded-lg border border-white/15 bg-slate-900 px-2 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-bold text-[#0B132B] hover:bg-[#c59f2c]"
                >
                  Add Branch
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Building2 className="h-5 w-5 text-[#2563EB]" />
            Active Global Branches ({branches.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {branches.map((b) => (
              <div key={b.id} className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#D4AF37]">
                  <span>{b.branchCode}</span>
                  <span>{b.countryCode}</span>
                </div>
                <div className="text-sm font-bold text-white">{b.name}</div>
                <div className="text-xs text-slate-300">City: {b.city} • Mgr: {b.managerName}</div>
                <div className="flex justify-between pt-2 text-[11px] text-slate-400">
                  <span>Staff: {b.headcount}</span>
                  <span>Stock: {b.activeStockCount} Units</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Users className="h-5 w-5 text-[#D4AF37]" />
            15 Enterprise Departments (HRMS & Access Control)
          </h2>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {DEPARTMENTS.map((dept) => (
              <div key={dept} className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs font-medium text-slate-200">
                {dept}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
