import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const FLOWS = [
  {
    id: 'intake',
    label: 'Lead Intake',
    prompt: 'Classify inbound inquiry and prepare structured brief',
    steps: [
      { id: '01', label: 'Parse Message', detail: 'Extract goals, service & urgency' },
      { id: '02', label: 'Match Scope', detail: 'Map to capability directory' },
      { id: '03', label: 'Draft Reply', detail: 'Queue for human review' },
    ],
    output: [
      'CATEGORY: Web Platform / New Build',
      'PRIORITY: Standard Review',
      'ACTION: Draft response ready for approval',
    ],
  },
  {
    id: 'support',
    label: 'Support Assist',
    prompt: 'Summarise customer request against help documentation',
    steps: [
      { id: '01', label: 'Retrieve Context', detail: 'Scan approved knowledge base' },
      { id: '02', label: 'Compose Answer', detail: 'Cite exact policy sections' },
      { id: '03', label: 'Route Edge Case', detail: 'Escalate if confidence low' },
    ],
    output: [
      'CONFIDENCE: High (source matched)',
      'REFERENCES: 2 approved articles',
      'ACTION: Ready to send or refine',
    ],
  },
  {
    id: 'docs',
    label: 'Doc Pipeline',
    prompt: 'Extract structured action items from meeting transcript',
    steps: [
      { id: '01', label: 'Segment Text', detail: 'Group decisions & open items' },
      { id: '02', label: 'Assign Owners', detail: 'Tag stakeholders & milestones' },
      { id: '03', label: 'Sync Webhook', detail: 'Push structured JSON record' },
    ],
    output: [
      'DECISIONS: 3 items captured',
      'FOLLOW-UPS: 2 pending confirmations',
      'ACTION: Webhook payload staged',
    ],
  },
];

export default function AiWorkflowPreview({ expanded = false }) {
  const [flowId, setFlowId] = useState('intake');
  const [stepIdx, setStepIdx] = useState(2);
  const flow = FLOWS.find((f) => f.id === flowId) || FLOWS[0];

  const handleSelectFlow = (id) => {
    setFlowId(id);
    setStepIdx(2);
  };

  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col overflow-hidden bg-[#0B111D] text-cloud select-none ${
        expanded ? 'text-sm' : 'text-[11px] sm:text-xs'
      }`}
    >
      {/* Top chrome */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-lavender/15 bg-navy px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-lavender sm:tracking-[0.16em]">
            Concept · AI Flow
          </span>
          <span className="hidden h-3 w-px bg-lavender/20 sm:inline-block" aria-hidden="true" />
          <span className="hidden truncate font-sans text-[10px] text-cloud/50 sm:inline">
            workflow-orchestrator
          </span>
        </div>
        <span className="whitespace-nowrap font-sans text-[9px] uppercase tracking-[0.12em] text-cloud/45 sm:tracking-[0.14em]">
          Interactive
        </span>
      </div>

      {/* Scenario switcher */}
      <div
        className="flex flex-wrap gap-px border-b border-lavender/15 bg-lavender/15"
        role="tablist"
        aria-label="AI workflow scenarios"
      >
        {FLOWS.map((item) => {
          const active = item.id === flowId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectFlow(item.id)}
              className={`min-h-[40px] flex-1 basis-auto whitespace-nowrap px-2.5 py-2.5 font-sans text-[9px] uppercase tracking-[0.08em] transition-colors sm:min-h-0 sm:px-3 sm:text-[10px] sm:tracking-[0.14em] ${
                active
                  ? 'bg-deep-blue text-white'
                  : 'bg-[#0B111D] text-cloud/45 hover:bg-navy hover:text-cloud/85'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main workflow canvas */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
        {/* Prompt input bar */}
        <div className="min-w-0 border-b border-lavender/20 pb-3.5">
          <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-lavender/80">
            Instruction
          </p>
          <p className="mt-1.5 break-words font-sans text-xs font-medium text-white sm:text-sm">
            {flow.prompt}
          </p>
        </div>

        {/* Clickable pipeline stages */}
        <div className="my-4 grid gap-2.5 sm:my-5 sm:grid-cols-3 sm:gap-3">
          {flow.steps.map((step, idx) => {
            const isSelected = idx <= stepIdx;
            const isCurrent = idx === stepIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`flex w-full min-w-0 flex-col items-start border p-3 text-left transition-colors ${
                  isCurrent
                    ? 'border-lavender bg-deep-blue/70 text-white'
                    : isSelected
                      ? 'border-lavender/30 bg-deep-blue/35 text-cloud/90'
                      : 'border-lavender/12 bg-transparent text-cloud/45 hover:border-lavender/30'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-sans text-[10px] text-lavender">
                    {step.id}
                  </span>
                  {idx < stepIdx ? (
                    <Check className="h-3 w-3 shrink-0 text-lavender" aria-hidden="true" />
                  ) : idx === stepIdx ? (
                    <ArrowRight className="h-3 w-3 shrink-0 text-white" aria-hidden="true" />
                  ) : null}
                </div>
                <span className="mt-2 font-heading text-xs font-semibold">
                  {step.label}
                </span>
                <span className="mt-1 text-[10px] leading-snug text-cloud/60">
                  {step.detail}
                </span>
              </button>
            );
          })}
        </div>

        {/* Structured trace output */}
        <div className="min-w-0 border border-lavender/15 bg-navy/80 p-3 sm:p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className="font-sans text-[9px] uppercase tracking-[0.14em] text-lavender/75 sm:tracking-[0.18em]">
              Output Preview · Stage 0{stepIdx + 1}
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.12em] text-cloud/40 sm:tracking-[0.14em]">
              Human Review Enabled
            </span>
          </div>
          <div className="min-w-0 space-y-1 font-sans text-[10px] leading-relaxed text-cloud/80 sm:text-[11px]">
            {flow.output.slice(0, stepIdx + 1).map((line) => (
              <p key={line} className="break-words whitespace-normal">
                <span className="mr-2 text-lavender/60">&gt;</span>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
