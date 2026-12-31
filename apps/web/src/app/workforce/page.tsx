'use client';

import { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { QrCode, CalendarCheck2 } from 'lucide-react';

type StaffStatus = 'PRESENT' | 'SITE_VISIT' | 'ABSENT';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  market: string;
  status: StaffStatus;
  visitsToday: number;
}

const INITIAL_STAFF: StaffMember[] = [
  { id: 's1', name: 'Aarav Mehta', role: 'Senior Closing Agent', market: 'IN (Mumbai)', status: 'SITE_VISIT', visitsToday: 3 },
  { id: 's2', name: 'Layla Al Mansoor', role: 'Luxury Broker', market: 'AE (Dubai)', status: 'PRESENT', visitsToday: 4 },
  { id: 's3', name: 'Oliver Grant', role: 'Verification Specialist', market: 'GB (London)', status: 'PRESENT', visitsToday: 1 },
  { id: 's4', name: 'Maya Torres', role: 'Off-Plan Advisor', market: 'US (Miami)', status: 'ABSENT', visitsToday: 0 },
];

export default function WorkforcePage() {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [qrCheckedIn, setQrCheckedIn] = useState(false);

  const handleQrCheckIn = () => {
    setQrCheckedIn(true);
    setStaff((prev) =>
      prev.map((m) => (m.id === 's4' ? { ...m, status: 'PRESENT' } : m))
    );
  };

  const cycleStaffStatus = (id: string) => {
    const order: StaffStatus[] = ['PRESENT', 'SITE_VISIT', 'ABSENT'];
    setStaff((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const next = order[(order.indexOf(m.status) + 1) % order.length];
        return {
          ...m,
          status: next,
          visitsToday: next === 'SITE_VISIT' ? m.visitsToday + 1 : m.visitsToday,
        };
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <section className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <QrCode className="h-5 w-5 text-[#C89B3C]" />
              Daily QR Attendance Check-In
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Scan office/site QR code to mark attendance or click any status badge to update field visit activity.
            </p>
          </div>
          <button
            onClick={handleQrCheckIn}
            disabled={qrCheckedIn}
            className={`rounded-xl px-5 py-2.5 text-xs font-bold transition ${
              qrCheckedIn
                ? 'bg-emerald-600/30 text-emerald-300'
                : 'btn-luxury-gold'
            }`}
          >
            {qrCheckedIn ? 'QR Check-In Recorded ✓' : 'Scan QR & Check In'}
          </button>
        </section>

        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <CalendarCheck2 className="h-5 w-5 text-[#2563EB]" />
            Live Team Roster & Site Visits
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map((m) => (
              <div key={m.id} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-white">{m.name}</div>
                <div className="text-xs text-slate-400">{m.role} • {m.market}</div>
                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    onClick={() => cycleStaffStatus(m.id)}
                    className={`rounded-full px-2.5 py-0.5 font-bold transition ${
                      m.status === 'PRESENT'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : m.status === 'SITE_VISIT'
                        ? 'bg-blue-500/20 text-blue-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                    title="Click to cycle status"
                  >
                    {m.status}
                  </button>
                  <span className="text-slate-300">{m.visitsToday} visits</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
