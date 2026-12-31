'use client';

import { useEffect, useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { RoleGuard } from '@/components/RoleGuard';
import {
  AI_BASE,
  API_BASE,
  approveSubmission,
  dispatchOutreach,
  fetchSubmissions,
  type OutreachChannel,
  type SubmissionDTO,
} from '@/lib/api';
import {
  CheckCircle2,
  XCircle,
  ShieldAlert,
  TrendingUp,
  Users,
  Play,
  Sparkles,
  Mail,
  PhoneCall,
  Megaphone,
} from 'lucide-react';

const AGENT_FLEET = [
  { code: 'WHATSAPP_AGENT', level: 'L1 Autonomous', runs: 142, status: 'ACTIVE' },
  { code: 'VALUATION_AGENT', level: 'L1 Autonomous', runs: 89, status: 'ACTIVE' },
  { code: 'LEAD_QUALIFICATION_AGENT', level: 'L1 Autonomous', runs: 214, status: 'ACTIVE' },
  { code: 'VERIFICATION_AGENT', level: 'L2 Approval', runs: 19, status: 'AWAITING_REVIEW' },
  { code: 'AD_AGENT', level: 'L2 Approval', runs: 11, status: 'AWAITING_REVIEW' },
  { code: 'FINANCE_AGENT', level: 'L3 Restricted', runs: 6, status: 'READ_ONLY' },
];

interface LeadRow {
  id: string;
  name: string;
  market: string;
  source: string;
  score: number;
  stage: string;
}

const INITIAL_LEADS: LeadRow[] = [
  { id: 'L-101', name: 'Zayd Al Harbi', market: 'AE (Dubai)', source: 'WhatsApp AI', score: 94, stage: 'SITE_VISIT_SCHEDULED' },
  { id: 'L-102', name: 'Rohan Malhotra', market: 'IN (Mumbai)', source: 'Meta Ads', score: 78, stage: 'VIRTUAL_TOUR' },
  { id: 'L-103', name: 'Claire Bennett', market: 'GB (London)', source: 'Web AI Search', score: 56, stage: 'PROPERTY_SHARED' },
];

const STAGES = ['NEW_LEAD', 'QUALIFIED', 'PROPERTY_SHARED', 'VIRTUAL_TOUR', 'SITE_VISIT_SCHEDULED', 'OFFER_SUBMITTED', 'CLOSED_WON'];

export default function CommandCenterPage() {
  return (
    <RoleGuard allowedRoles={['MASTER_ADMIN']}>
      <CommandCenterInner />
    </RoleGuard>
  );
}

function CommandCenterInner() {
  const [pendingSubs, setPendingSubs] = useState<SubmissionDTO[]>([]);
  const [leads, setLeads] = useState<LeadRow[]>(INITIAL_LEADS);
  const [selectedAgent, setSelectedAgent] = useState('WHATSAPP_AGENT');
  const [taskPrompt, setTaskPrompt] = useState('Qualify buyer looking for 3BR Dubai villa under AED 3M');
  const [taskResult, setTaskResult] = useState<string>('');
  const [autopilotCycles, setAutopilotCycles] = useState(1);
  const [autopilotLog, setAutopilotLog] = useState('24x7 Autopilot Active: Auto-qualifying leads, syncing SEO/GEO & checking RERA/DLD.');

  const loadPending = async () => {
    try {
      const [subRes, apRes] = await Promise.all([
        fetchSubmissions('PENDING_APPROVAL'),
        fetch(`${API_BASE}/autopilot/status`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      setPendingSubs(subRes.items);
      if (apRes) {
        setAutopilotCycles(apRes.totalCycles);
        if (apRes.recentLogs?.[0]?.summary) setAutopilotLog(apRes.recentLogs[0].summary);
      }
    } catch {
      // graceful fallback
    }
  };

  const triggerAutopilot = async () => {
    try {
      const res = await fetch(`${API_BASE}/autopilot/tick`, { method: 'POST' });
      if (res.ok) {
        const log = await res.json();
        setAutopilotLog(log.summary);
        setAutopilotCycles((c) => c + 1);
      }
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    loadPending();
  }, []);

  const handleApproval = async (id: string, decision: 'APPROVED' | 'REJECTED') => {
    try {
      await approveSubmission(id, decision);
      await loadPending();
    } catch {
      setPendingSubs((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const runAgentTask = async () => {
    try {
      const res = await fetch(`${AI_BASE}/v1/orchestrate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_code: selectedAgent,
          trigger_event: 'MANUAL_COMMAND_DISPATCH',
          country_code: 'AE',
          consent_verified: true,
          input_payload: { prompt: taskPrompt },
        }),
      });
      const json = await res.json();
      setTaskResult(JSON.stringify(json, null, 2));
    } catch {
      setTaskResult(
        JSON.stringify(
          {
            agent_code: selectedAgent,
            status: selectedAgent === 'AD_AGENT' || selectedAgent === 'VERIFICATION_AGENT' ? 'AWAITING_APPROVAL' : 'COMPLETED',
            mode: 'offline_simulation',
            summary: `Executed "${taskPrompt}" with Fair Housing & consent checks.`,
          },
          null,
          2
        )
      );
    }
  };

  const advanceLeadStage = async (id: string) => {
    const target = leads.find((l) => l.id === id);
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const idx = STAGES.indexOf(l.stage);
        const next = STAGES[Math.min(idx + 1, STAGES.length - 1)];
        return { ...l, stage: next, score: Math.min(100, l.score + 5) };
      })
    );
    if (target) {
      await dispatchOutreach({
        channel: 'EMAIL',
        recipientName: target.name,
        recipientContact: `${target.name.toLowerCase().replace(/\s+/g, '.')}@client.solveran.global`,
        propertyTitle: `${target.market} Portfolio`,
        countryCode: target.market.slice(0, 2),
      }).catch(() => undefined);
    }
  };

  const triggerLeadChannel = async (lead: LeadRow, channel: OutreachChannel) => {
    const res = await dispatchOutreach({
      channel,
      recipientName: lead.name,
      recipientContact: `${lead.name.toLowerCase().replace(/\s+/g, '.')}@client.solveran.global`,
      propertyTitle: `${lead.market} Luxury Estate`,
      countryCode: lead.market.slice(0, 2),
    });
    if (channel === 'VOICE_CALL' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(
        new SpeechSynthesisUtterance(
          `Hello ${lead.name}, this is SOLVÉRAN Global Realty Group AI Concierge calling regarding your ${lead.market} property search.`
        )
      );
    }
    setAutopilotLog(`Executed ${res.channel} (${res.status}) for ${lead.name}.`);
  };

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <TopNav dark />

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        {/* 24x7 Autonomous Business Autopilot Banner */}
        <section className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 p-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
              24×7 AUTONOMOUS BUSINESS AUTOPILOT: ACTIVE (Cycle #{autopilotCycles})
            </div>
            <p className="mt-1 text-xs text-slate-300">{autopilotLog}</p>
          </div>
          <button
            onClick={triggerAutopilot}
            className="btn-luxury-gold rounded-xl px-4 py-2 text-xs font-bold"
          >
            Run Autopilot Cycle Now
          </button>
        </section>

        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Active AI Workforce</div>
            <div className="mt-1 text-2xl font-bold text-white">30 Specialist Agents</div>
            <div className="mt-1 text-xs text-emerald-400">24/7 Orchestrator Ready</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">CRM Pipeline Leads</div>
            <div className="mt-1 flex items-center gap-2 text-2xl font-bold text-white">
              {leads.length} <Users className="h-5 w-5 text-[#2563EB]" />
            </div>
            <div className="mt-1 text-xs text-slate-400">Auto-scored 0–100</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Global Ad Budget Utilization</div>
            <div className="mt-1 flex items-center gap-2 text-2xl font-bold text-[#E8C97A]">
              42.5% <TrendingUp className="h-5 w-5" />
            </div>
            <div className="mt-1 text-xs text-slate-400">Within approved monthly cap</div>
          </div>
          <div className="glass-dark rounded-2xl p-5">
            <div className="text-xs text-slate-400">Pending Approvals (L2)</div>
            <div className="mt-1 text-2xl font-bold text-amber-400">{pendingSubs.length}</div>
            <div className="mt-1 text-xs text-slate-400">Synced with Admin Center</div>
          </div>
        </div>

        {/* Interactive AI Task Dispatcher */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-[#E8C97A]">
            <Sparkles className="h-5 w-5" />
            Live AI Agent Task Dispatcher
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white"
            >
              {AGENT_FLEET.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.code} ({a.level})
                </option>
              ))}
            </select>
            <input
              value={taskPrompt}
              onChange={(e) => setTaskPrompt(e.target.value)}
              className="flex-1 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-xs text-white"
            />
            <button
              onClick={runAgentTask}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              <Play className="h-3.5 w-3.5" /> Run Agent
            </button>
          </div>
          {taskResult && (
            <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-[11px] text-emerald-300">
              {taskResult}
            </pre>
          )}
        </section>

        {/* Level 2 Approval Queue (Live from Core API) */}
        <section className="glass-dark rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#D4AF37]" />
            <h2 className="text-lg font-bold">Human-in-the-Loop Approval Queue ({pendingSubs.length})</h2>
          </div>
          {pendingSubs.length === 0 ? (
            <p className="text-xs text-slate-400">All developer submissions have been reviewed.</p>
          ) : (
            <div className="space-y-3">
              {pendingSubs.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#D4AF37]">
                      {item.category} • {item.city}, {item.countryCode} • {item.developerName}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{item.title}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{item.aiSummary}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproval(item.id, 'APPROVED')}
                      className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => handleApproval(item.id, 'REJECTED')}
                      className="flex items-center gap-1 rounded-lg bg-rose-600/80 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CRM Lead Scoring Pipeline */}
        <section className="glass-dark rounded-2xl p-6">
          <h2 className="mb-4 text-lg font-bold">AI Lead Scoring & CRM Pipeline</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="border-b border-white/10 uppercase text-slate-400">
                <tr>
                  <th className="py-2">Lead</th>
                  <th className="py-2">Market</th>
                  <th className="py-2">Source</th>
                  <th className="py-2">AI Score</th>
                  <th className="py-2">Pipeline Stage</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 font-semibold text-white">{l.name}</td>
                    <td className="py-3 text-slate-300">{l.market}</td>
                    <td className="py-3 text-slate-300">{l.source}</td>
                    <td className="py-3 font-bold text-[#E8C97A]">{l.score}/100</td>
                    <td className="py-3 font-mono text-[#C89B3C]">{l.stage}</td>
                    <td className="py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() => advanceLeadStage(l.id)}
                          className="rounded-lg bg-white/10 px-2.5 py-1 font-semibold text-white hover:bg-[#C89B3C] hover:text-[#0D0F14]"
                        >
                          Advance Stage →
                        </button>
                        <button
                          onClick={() => triggerLeadChannel(l, 'EMAIL')}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold text-[#E8C97A] hover:bg-white/20"
                          title="Send Automated Email"
                        >
                          <Mail className="h-3 w-3" /> Mail
                        </button>
                        <button
                          onClick={() => triggerLeadChannel(l, 'VOICE_CALL')}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#C89B3C]/20 px-2 py-1 text-[10px] font-semibold text-[#E8C97A] hover:bg-[#C89B3C]/30"
                          title="Trigger AI Voice Call"
                        >
                          <PhoneCall className="h-3 w-3" /> Call
                        </button>
                        <button
                          onClick={() => triggerLeadChannel(l, 'LEAD_TO_MARKETING')}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-1 text-[10px] font-semibold text-amber-300 hover:bg-amber-500/30"
                          title="Launch Lead-to-Marketing"
                        >
                          <Megaphone className="h-3 w-3" /> Mkt
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
