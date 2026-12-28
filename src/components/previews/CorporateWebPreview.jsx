import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    headline: 'Precision engineering for global digital products.',
    sub: 'Concept layout demonstrating crisp architectural grid alignment, clear typographic contrast, and minimal navigation.',
    rows: [
      { code: '01', name: 'Digital Strategy', meta: 'Scope & Architecture' },
      { code: '02', name: 'Web Platforms', meta: 'Performance & Scale' },
      { code: '03', name: 'Design Systems', meta: 'Clarity & Consistency' },
    ],
  },
  {
    id: 'practice',
    label: 'Practice',
    headline: 'Built around modular systems that endure.',
    sub: 'Structured content blocks allow teams to scale announcements, case studies, and service lines effortlessly.',
    rows: [
      { code: 'A', name: 'Responsive Core', meta: 'Desktop · Tablet · Mobile' },
      { code: 'B', name: 'Semantic Markup', meta: 'Accessibility Ready' },
      { code: 'C', name: 'Search Indexing', meta: 'Metadata & Sitemap' },
    ],
  },
  {
    id: 'journal',
    label: 'Journal',
    headline: 'Notes on clarity, speed, and modern craft.',
    sub: 'Editorial publishing rhythm optimised for readability and generous negative space.',
    rows: [
      { code: 'Q1', name: 'Why restraint outperforms visual noise', meta: 'Design Note' },
      { code: 'Q2', name: 'Structuring fast component hierarchies', meta: 'Engineering' },
      { code: 'Q3', name: 'Accessible contrast without compromise', meta: 'Standards' },
    ],
  },
];

export default function CorporateWebPreview({ expanded = false }) {
  const [activeId, setActiveId] = useState('overview');
  const active = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col overflow-hidden bg-[#F1F5F9] text-[#101827] select-none ${
        expanded ? 'text-sm' : 'text-[11px] sm:text-xs'
      }`}
    >
      {/* Minimal browser chrome */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#101827]/12 bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#101827]/45 sm:tracking-[0.16em]">
            Concept · Web
          </span>
          <span className="hidden h-3 w-px bg-[#101827]/15 sm:inline-block" aria-hidden="true" />
          <span className="hidden truncate font-sans text-[10px] text-[#101827]/55 sm:inline">
            interactive-preview
          </span>
        </div>
        <span className="whitespace-nowrap font-sans text-[9px] uppercase tracking-[0.12em] text-[#101827]/45 sm:tracking-[0.14em]">
          Click tabs
        </span>
      </div>

      {/* Live site navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#101827]/12 px-4 py-2.5 sm:px-7 sm:py-3">
        <span className="shrink-0 whitespace-nowrap font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#101827] sm:tracking-[0.22em]">
          Demo Studio
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-6" role="tablist" aria-label="Website preview pages">
          {TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex min-h-[32px] items-center whitespace-nowrap border-b py-1 font-sans text-[10px] uppercase tracking-[0.12em] transition-colors sm:min-h-0 sm:py-0.5 sm:tracking-[0.14em] ${
                  isActive
                    ? 'border-[#101827] font-medium text-[#101827]'
                    : 'border-transparent text-[#101827]/45 hover:text-[#101827]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live hero & structured ledger inside frame */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-12 sm:items-end sm:gap-5">
          <div className="min-w-0 sm:col-span-8">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#202B46]/60 sm:tracking-[0.18em]">
              {active.label} / Reference View
            </p>
            <h4
              className={`mt-2 break-words font-heading font-bold leading-[1.08] tracking-[-0.03em] text-[#101827] ${
                expanded ? 'text-xl sm:text-3xl' : 'text-lg sm:text-2xl'
              }`}
            >
              {active.headline}
            </h4>
          </div>
          <div className="min-w-0 sm:col-span-4 sm:text-right">
            <p className="text-[11px] leading-relaxed text-[#202B46]/70">
              {active.sub}
            </p>
          </div>
        </div>

        {/* Hairline index rows */}
        <div className="mt-5 border-t border-[#101827]/15">
          {active.rows.map((row) => (
            <div
              key={row.code}
              className="flex items-center justify-between gap-3 border-b border-[#101827]/12 py-2.5 sm:gap-4 sm:py-3"
            >
              <div className="flex min-w-0 items-baseline gap-3 sm:items-center sm:gap-4">
                <span className="shrink-0 font-sans text-[10px] text-[#202B46]/55">
                  {row.code}
                </span>
                <span className="min-w-0 break-words font-heading text-xs font-semibold leading-snug text-[#101827] sm:text-sm">
                  {row.name}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[#202B46]/60">
                <span className="hidden font-sans text-[10px] uppercase tracking-[0.12em] sm:inline">
                  {row.meta}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
