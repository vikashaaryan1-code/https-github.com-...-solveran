'use client';

import { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { CheckCircle2, AlertCircle, Building, Wallet } from 'lucide-react';

interface WorkOrder {
  id: string;
  property: string;
  issue: string;
  priority: 'HIGH' | 'MEDIUM' | 'EMERGENCY';
  vendor: string;
  status: 'OPEN' | 'ASSIGNED' | 'RESOLVED';
}

const INITIAL_ORDERS: WorkOrder[] = [
  {
    id: 'WO-1042',
    property: 'Dubai Hills 3BR Villa',
    issue: 'Smart HVAC thermostat sensor calibration',
    priority: 'MEDIUM',
    vendor: 'CoolTech Emirates LLC',
    status: 'ASSIGNED',
  },
  {
    id: 'WO-1043',
    property: 'Mayfair Heritage Suite, London',
    issue: 'Kitchen under-sink water leakage reported by tenant',
    priority: 'EMERGENCY',
    vendor: 'Thames Plumbing Rapid Response',
    status: 'OPEN',
  },
];

export default function PropertyManagementPage() {
  const [orders, setOrders] = useState<WorkOrder[]>(INITIAL_ORDERS);
  const [newIssue, setNewIssue] = useState('');

  const submitTriage = () => {
    if (!newIssue.trim()) return;
    const isUrgent = /leak|fire|power|flood|gas/i.test(newIssue);
    setOrders((prev) => [
      {
        id: `WO-${1044 + prev.length}`,
        property: 'Worli Sea-View Penthouse, Mumbai',
        issue: newIssue.trim(),
        priority: isUrgent ? 'EMERGENCY' : 'MEDIUM',
        vendor: isUrgent ? '24x7 Rapid Vendor Dispatch' : 'Standard Maintenance Partner',
        status: 'OPEN',
      },
      ...prev,
    ]);
    setNewIssue('');
  };

  const updateOrderStatus = (id: string, status: WorkOrder['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass-dark rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Building className="h-4 w-4 text-[#D4AF37]" /> Managed Portfolio Occupancy
            </div>
            <div className="mt-1 text-2xl font-bold text-emerald-400">96.4%</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Wallet className="h-4 w-4 text-[#2563EB]" /> Monthly Rent Collected
            </div>
            <div className="mt-1 text-2xl font-bold text-white">AED 184,500</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Open Work Orders</div>
            <div className="mt-1 text-2xl font-bold text-amber-400">
              {orders.filter((o) => o.status !== 'RESOLVED').length}
            </div>
          </div>
        </div>

        <section className="glass-dark rounded-2xl p-6">
          <h2 className="text-sm font-bold text-[#D4AF37]">AI Maintenance Triage Simulator</h2>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newIssue}
              onChange={(e) => setNewIssue(e.target.value)}
              placeholder='Describe issue (e.g., "Kitchen water leakage")'
              className="flex-1 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-xs text-white focus:outline-none"
            />
            <button
              onClick={submitTriage}
              className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              Auto-Triage & Create Work Order
            </button>
          </div>
        </section>

        <section className="glass-dark space-y-3 rounded-2xl p-6">
          <h2 className="text-lg font-bold">Active Work Orders</h2>
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="font-mono text-[#06B6D4]">{o.id}</span>
                  <span>•</span>
                  <span className="text-slate-300">{o.property}</span>
                </div>
                <div className="mt-1 text-sm font-medium text-white">{o.issue}</div>
                <div className="mt-0.5 text-xs text-slate-400">Vendor: {o.vendor}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                    o.priority === 'EMERGENCY'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  {o.priority}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {o.status}
                </span>
                {o.status !== 'RESOLVED' && (
                  <button
                    onClick={() => updateOrderStatus(o.id, 'RESOLVED')}
                    className="rounded-lg bg-white/10 px-2.5 py-1 text-white hover:bg-emerald-600"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
