'use client';

import { useState } from 'react';
import { Crown, CheckCircle2, Sparkles, Rocket, Layers } from 'lucide-react';

interface AgentUnit {
  id: string;
  num: string;
  role: string;
  jobs: string[];
  draftOutput: string;
  priority: 'ABHI' | 'BAAD_MEIN' | 'NAHI';
}

const SEVEN_AGENTS: AgentUnit[] = [
  {
    id: 'ceo',
    num: '1 / 7',
    role: 'CEO Strategist Agent',
    jobs: ['Idea Checker', 'Goal Setter', 'Budget Planner', 'Risk Finder'],
    draftOutput: 'Target Q1 Launch: Focus Dubai & Mumbai Ready-to-Move luxury inventory with 0% founding fee.',
    priority: 'ABHI',
  },
  {
    id: 'pm',
    num: '2 / 7',
    role: 'Product Manager Agent',
    jobs: ['User Stories', 'Feature List', 'Priority Setter', 'Scope Cutter'],
    draftOutput: 'Prioritized 4D Glass Tour + RERA Video Gate + Instant Allotment Letter for Day-1 buyers.',
    priority: 'ABHI',
  },
  {
    id: 'designer',
    num: '3 / 7',
    role: 'Designer Agent',
    jobs: ['Screen Planner', 'Flow Mapper', 'Colour Picker', 'UI Checker'],
    draftOutput: 'Applied SOLVÉRAN® Deep Onyx (#0D0F14) & 24K Gold (#C89B3C) luxury glass design system.',
    priority: 'ABHI',
  },
  {
    id: 'developer',
    num: '4 / 7',
    role: 'Developer Agent',
    jobs: ['Code Writer', 'Small Steps', 'Style Matcher', 'Error Fixer'],
    draftOutput: 'Built REST APIs, Offline PWA queue, RERA compliance gates, and 9:16 video automation.',
    priority: 'ABHI',
  },
  {
    id: 'tester',
    num: '5 / 7',
    role: 'Tester & QA Agent',
    jobs: ['Test Runner', 'Edge Cases', 'Bug Catcher', 'Re-checker'],
    draftOutput: 'Verified RERA-missing hold logic, idempotent booking locks, and role-isolated dashboards.',
    priority: 'ABHI',
  },
  {
    id: 'marketer',
    num: '6 / 7',
    role: 'Marketer Agent',
    jobs: ['Post Writer', 'Landing Copy', 'Launch Plan', 'Hashtag Finder'],
    draftOutput: 'Drafted 1 Jan 2027 Grand Launch Reels, Hinglish/English captions, and SEO/GEO schema.',
    priority: 'ABHI',
  },
  {
    id: 'support',
    num: '7 / 7',
    role: 'Support & Concierge Agent',
    jobs: ['Reply Writer', 'FAQ Maker', 'Bug Reporter', 'Feedback Sorter'],
    draftOutput: 'Prepared 24x7 WhatsApp + Voice AI scripts for buyer qualification and site visit booking.',
    priority: 'ABHI',
  },
];

export function SevenAgentCompanyOS() {
  const [agents, setAgents] = useState<AgentUnit[]>(SEVEN_AGENTS);
  const [selectedId, setSelectedId] = useState<string>('ceo');
  const [launched, setLaunched] = useState(false);

  const selected = agents.find((a) => a.id === selectedId) ?? agents[0];

  const cyclePriority = (id: string) => {
    const order: AgentUnit['priority'][] = ['ABHI', 'BAAD_MEIN', 'NAHI'];
    setAgents((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = order[(order.indexOf(a.priority) + 1) % order.length];
        return { ...a, priority: next };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Human Boss Control Banner (From Video 121385: "AI sirf draft deta hai, final faisla tumhara") */}
      <div className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C89B3C]/20 text-[#E8C97A] ring-1 ring-[#C89B3C]/60">
            <Crown className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C89B3C]">
              7-AGENT AUTONOMOUS REALTY COMPANY • HUMAN BOSS GATE
            </div>
            <h2 className="font-luxury text-2xl font-bold text-white">
              7 AI Drafts Ready — Final Approval Is Yours
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLaunched(true)}
          className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-wider"
        >
          <Rocket className="h-4 w-4" />
          {launched ? 'Company Workflow Launched!' : 'Approve All 7 & Launch'}
        </button>
      </div>

      {launched && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-950/60 px-5 py-3 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          Boss Decision Recorded! All 7 AI Departments (CEO → PM → Designer → Developer → Tester → Marketer → Support) are executing live.
        </div>
      )}

      {/* 7 Agent Org Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a) => (
          <div
            key={a.id}
            onClick={() => setSelectedId(a.id)}
            className={`glass-dark glass-3d-card cursor-pointer rounded-2xl p-5 text-white transition ${
              selected.id === a.id ? 'ring-2 ring-[#C89B3C]' : ''
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold">
              <span className="rounded-full bg-[#C89B3C]/20 px-2.5 py-0.5 text-[#E8C97A]">{a.num}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  cyclePriority(a.id);
                }}
                className={`rounded-full px-2.5 py-0.5 ${
                  a.priority === 'ABHI'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : a.priority === 'BAAD_MEIN'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {a.priority.replace('_', ' ')}
              </button>
            </div>
            <h3 className="font-luxury mt-3 text-lg font-bold text-[#E8C97A]">{a.role}</h3>
            <ul className="mt-3 space-y-1.5 text-[11px] text-slate-300">
              {a.jobs.map((j) => (
                <li key={j} className="flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-[#C89B3C]" /> {j}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Active Draft Preview Card */}
        <div className="glass-light flex flex-col justify-between rounded-2xl p-5 text-[#0D0F14]">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9A7020]">
              <Layers className="h-3.5 w-3.5 text-[#C89B3C]" /> Selected Agent Draft ({selected.num})
            </div>
            <h3 className="font-luxury mt-2 text-xl font-bold">{selected.role}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{selected.draftOutput}</p>
          </div>
          <div className="mt-4 rounded-xl bg-[#0D0F14] px-3 py-2 text-[11px] font-semibold text-[#E8C97A]">
            Priority Tag: {selected.priority.replace('_', ' ')} (Click pill to toggle)
          </div>
        </div>
      </div>
    </div>
  );
}
