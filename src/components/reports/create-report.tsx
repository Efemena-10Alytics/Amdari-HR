"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Info } from "lucide-react";
import { PREVIEW_SOURCES, REPORT_ID, REPORT_NAME } from "./data";

const METRICS = [
  "Application count and current pipeline stage",
  "Reached Screening, Interview and Offer",
  "Source share and progression rates",
  "Applications by role",
];

const SCOPE_OPTIONS = [
  "Include all application sources",
  "Show counts and percentages",
  "Include written insights and definitions",
];

const ROLE_FILTERS = ["All 12 open roles", "Design & Engineering", "Data Team", "Product Team"];

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-[#092A31]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`flex size-4.5 shrink-0 items-center justify-center rounded transition-colors ${
          checked ? "bg-[#156374] text-white" : "border border-[#CBD5E1] bg-white"
        }`}
      >
        {checked && <Check className="size-3" strokeWidth={3.5} />}
      </span>
      {label}
    </label>
  );
}

function ReadOnly({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-sm text-[#092A31]">{label}</p>
      <p className="flex h-12 items-center rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31]">
        {value}
      </p>
    </div>
  );
}

export function CreateReport() {
  const [name, setName] = useState(REPORT_NAME);
  const [roleFilter, setRoleFilter] = useState(ROLE_FILTERS[0]);
  const [metrics, setMetrics] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(METRICS.map((metric) => [metric, true])),
  );
  const [scope, setScope] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SCOPE_OPTIONS.map((option) => [option, true])),
  );

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/reports"
        className="text-sm font-medium text-[#156374] transition-opacity hover:opacity-80"
      >
        ← Back to reports
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">
        Create report
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        Choose a clear scope and the measures that matter to your hiring team.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#ECFBF1] p-4">
        <Check className="mt-0.5 size-4 shrink-0 text-[#1F7A4A]" aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#092A31]">Report created</p>
          <p className="mt-0.5 text-sm text-[#475569]">
            {REPORT_NAME} is saved to Reports. Open the report to see the complete funnel, source
            insights and role breakdown.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Report details */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Report details
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">Saved report configuration</p>

            <div className="mt-6 flex flex-col gap-5">
              <div>
                <label htmlFor="report-name" className="mb-1.5 block text-sm text-[#092A31]">
                  Report name *
                </label>
                <input
                  id="report-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-12 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ReadOnly label="Report type" value="Hiring funnel & sources" />
                <ReadOnly label="Date range" value="1–31 Oct 2026" />
              </div>

              <div className="min-w-0">
                <label htmlFor="role-filter" className="mb-1.5 block text-sm text-[#092A31]">
                  Role filter
                </label>
                <div className="relative">
                  <select
                    id="role-filter"
                    value={roleFilter}
                    onChange={(event) => setRoleFilter(event.target.value)}
                    className="h-12 w-full appearance-none rounded-xl bg-[#F7F9FA] pr-10 pl-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
                  >
                    {ROLE_FILTERS.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#092A31]"
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Metrics & dimensions */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Metrics &amp; dimensions
            </h2>

            <p className="mt-5 text-sm font-semibold text-[#092A31]">Metrics</p>
            <div className="mt-3 flex flex-col gap-3.5">
              {METRICS.map((metric) => (
                <CheckRow
                  key={metric}
                  label={metric}
                  checked={metrics[metric]}
                  onChange={(checked) =>
                    setMetrics((current) => ({ ...current, [metric]: checked }))
                  }
                />
              ))}
            </div>

            <p className="mt-6 text-sm font-semibold text-[#092A31]">Group by</p>
            <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ReadOnly label="Primary dimension" value="Application source" />
              <ReadOnly label="Secondary dimension" value="Open role" />
            </div>

            <p className="mt-4 text-xs text-[#94A3B8]">
              Metric definitions are included in the saved report.
            </p>
          </section>

          {/* Scope & display */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Scope &amp; display
            </h2>

            <div className="mt-5 flex flex-col gap-3.5">
              {SCOPE_OPTIONS.map((option) => (
                <CheckRow
                  key={option}
                  label={option}
                  checked={scope[option]}
                  onChange={(checked) =>
                    setScope((current) => ({ ...current, [option]: checked }))
                  }
                />
              ))}
            </div>

            <p className="mt-4 text-xs text-[#94A3B8]">
              Snapshot: 19 Oct 2026 · Timezone: WAT (UTC+1)
            </p>
          </section>
        </div>

        {/* Preview */}
        <section className="app-card min-w-0 p-6 xl:sticky xl:top-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Report preview
          </h2>

          <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
            Saved preview
          </span>

          <h3 className="mt-4 font-clash-display text-2xl font-semibold text-[#092A31]">
            {name || REPORT_NAME}
          </h3>
          <p className="mt-1 text-sm text-[#64748B]">All roles · October 2026</p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <p className="font-clash-display text-4xl font-semibold text-[#092A31]">248</p>
              <p className="mt-1 text-sm text-[#64748B]">Applications</p>
            </div>
            <div>
              <p className="font-clash-display text-4xl font-semibold text-[#092A31]">42.7%</p>
              <p className="mt-1 text-sm text-[#64748B]">Beyond New</p>
            </div>
          </div>

          <table className="mt-6 w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="py-3 font-medium">Source</th>
                <th className="py-3 font-medium">Applications</th>
              </tr>
            </thead>
            <tbody>
              {PREVIEW_SOURCES.map((row) => (
                <tr key={row.source} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-4 text-sm text-[#092A31]">{row.source}</td>
                  <td className="py-4 text-sm text-[#475569]">{row.applications}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#EEF3F4] p-4">
            <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">
                Preview users real workspace data
              </p>
              <p className="mt-0.5 text-sm text-[#475569]">
                248 applications across 12 roles. The report includes the remaining 32
                applications across six other roles.
              </p>
            </div>
          </div>
        </section>
      </div>

      <hr className="mt-8 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p className="text-sm text-[#64748B]">✓ All changes saved · 19 Oct 2026</p>
        <Link
          href={`/reports/${REPORT_ID}`}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          View report
        </Link>
      </div>
    </div>
  );
}
