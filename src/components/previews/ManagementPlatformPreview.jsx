import { useState } from 'react';

const VIEWS = {
  overview: {
    title: 'Operations Overview',
    meta: 'Demo Data · Structural Preview',
    summary: [
      { label: 'Active Streams', value: '04' },
      { label: 'Pending Review', value: '02' },
      { label: 'API Sync', value: 'OK' },
    ],
    rows: [
      { id: 'WRK-101', name: 'Onboarding Workflow', status: 'In Review', progress: 82 },
      { id: 'WRK-102', name: 'Client Portal Module', status: 'In Build', progress: 64 },
      { id: 'WRK-103', name: 'Webhook Integration', status: 'Ready', progress: 100 },
    ],
  },
  workstreams: {
    title: 'Active Workstreams',
    meta: 'Ledger View · Click rows to inspect',
    summary: [
      { label: 'Design', value: '01' },
      { label: 'Engineering', value: '02' },
      { label: 'QA Check', value: '01' },
    ],
    rows: [
      { id: 'MOD-01', name: 'Role & Access Layer', status: 'Scoped', progress: 35 },
      { id: 'MOD-02', name: 'Billing Integration', status: 'In Build', progress: 58 },
      { id: 'MOD-03', name: 'Reporting Export', status: 'In Review', progress: 90 },
    ],
  },
  directory: {
    title: 'Workspace Directory',
    meta: 'Structured Entity Records',
    summary: [
      { label: 'Teams', value: '03' },
      { label: 'Regions', value: '02' },
      { label: 'Records', value: 'Ready' },
    ],
    rows: [
      { id: 'GRP-A', name: 'Product Operations', status: 'Active', progress: 100 },
      { id: 'GRP-B', name: 'Systems Engineering', status: 'Active', progress: 100 },
      { id: 'GRP-C', name: 'Quality Assurance', status: 'Active', progress: 100 },
    ],
  },
};

const VIEW_KEYS = [
  { id: 'overview', label: 'Overview' },
  { id: 'workstreams', label: 'Workstreams' },
  { id: 'directory', label: 'Directory' },
];

export default function ManagementPlatformPreview({ expanded = false }) {
  const [viewId, setViewId] = useState('overview');
  const [selectedRow, setSelectedRow] = useState(null);
  const view = VIEWS[viewId];

  const handleView = (id) => {
    setViewId(id);
    setSelectedRow(null);
  };

  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col overflow-hidden bg-[#101827] text-cloud select-none ${
        expanded ? 'text-sm' : 'text-[11px] sm:text-xs'
      }`}
    >
      {/* Minimal chrome */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-lavender/15 bg-navy-deep px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-lavender sm:tracking-[0.16em]">
            Concept · Platform
          </span>
          <span className="hidden h-3 w-px bg-lavender/20 sm:inline-block" aria-hidden="true" />
          <span className="hidden truncate font-sans text-[10px] text-cloud/50 sm:inline">
            operations-console
          </span>
        </div>
        <span className="whitespace-nowrap font-sans text-[9px] uppercase tracking-[0.12em] text-cloud/45 sm:tracking-[0.14em]">
          Demo UI
        </span>
      </div>

      {/* Split sidebar + ledger body */}
      <div className="grid min-w-0 flex-1 sm:grid-cols-12">
        {/* Sidebar */}
        <div className="flex flex-wrap gap-px border-b border-lavender/15 bg-lavender/15 sm:col-span-3 sm:flex-col sm:flex-nowrap sm:border-b-0 sm:border-r">
          {VIEW_KEYS.map((item) => {
            const active = item.id === viewId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleView(item.id)}
                className={`min-h-[40px] flex-1 basis-auto whitespace-nowrap px-2.5 py-2.5 text-center font-sans text-[9px] uppercase tracking-[0.08em] transition-colors sm:min-h-0 sm:flex-none sm:px-4 sm:py-3 sm:text-left sm:text-[10px] sm:tracking-[0.12em] ${
                  active
                    ? 'bg-deep-blue text-white'
                    : 'bg-navy-deep text-cloud/45 hover:bg-navy hover:text-cloud/85'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="hidden flex-1 bg-navy-deep sm:block" aria-hidden="true" />
        </div>

        {/* Workspace main panel */}
        <div className="flex min-w-0 flex-col justify-between p-4 sm:col-span-9 sm:p-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="font-heading text-sm font-bold text-white sm:text-base">
                {view.title}
              </h4>
              <span className="font-sans text-[9px] uppercase tracking-[0.12em] text-cloud/45 sm:tracking-[0.14em]">
                {view.meta}
              </span>
            </div>

            {/* Crisp hairline summary row */}
            <div className="mt-4 grid grid-cols-3 border border-lavender/15">
              {view.summary.map((item, idx) => (
                <div
                  key={item.label}
                  className={`min-w-0 p-2 sm:p-3 ${idx < 2 ? 'border-r border-lavender/15' : ''}`}
                >
                  <p className="break-words font-sans text-[8px] uppercase leading-tight tracking-[0.06em] text-cloud/50 sm:text-[9px] sm:tracking-[0.14em]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold leading-none text-white sm:text-lg">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive ledger rows */}
          <div className="mt-5 min-w-0 border-t border-lavender/15">
            {view.rows.map((row) => {
              const isPicked = selectedRow === row.id;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedRow(isPicked ? null : row.id)}
                  className={`flex min-h-[44px] w-full flex-col gap-1.5 border-b border-lavender/12 px-2 py-2.5 text-left transition-colors sm:min-h-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-3 ${
                    isPicked ? 'bg-deep-blue/55' : 'hover:bg-deep-blue/25'
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-2.5 sm:flex-1 sm:items-center sm:gap-3">
                    <span className="w-14 shrink-0 font-sans text-[10px] text-lavender/80">
                      {row.id}
                    </span>
                    <span className="min-w-0 flex-1 break-words font-sans text-xs font-medium leading-snug text-white sm:truncate">
                      {row.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:shrink-0 sm:justify-end">
                    <div className="h-[2px] max-w-[140px] flex-1 bg-lavender/15 sm:w-14 sm:flex-none">
                      <div
                        className="h-full bg-lavender"
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="shrink-0 font-sans text-[9px] uppercase tracking-[0.12em] text-cloud/60">
                      {row.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
