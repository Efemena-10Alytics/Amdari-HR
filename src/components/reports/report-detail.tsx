"use client";

import { useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import {
  PIPELINE_STAGES,
  REPORT_NAME,
  ROLE_BREAKDOWN,
  ROLE_BREAKDOWN_TOTAL,
  SOURCE_BREAKDOWN,
} from "./data";
import { ExportReportModal } from "./export-modal";

const SCOPE_LABEL = "All 12 open roles";

const DETAIL_STATS = [
  { label: "Applications", value: "248", chip: "12 roles", period: "October 2026" },
  { label: "Advanced beyond New", value: "106", chip: "42.7%", period: "October 2026" },
  { label: "Reached interview", value: "38", chip: "35.8% of screened", period: "October 2026" },
  { label: "Offers accepted", value: "8", chip: "80% accepted", period: "October 2026" },
];

export function ReportDetail() {
  const [exportOpen, setExportOpen] = useState(false);
  const pipelineMax = Math.max(...PIPELINE_STAGES.map((row) => row.count));

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/reports"
        className="text-sm font-medium text-[#156374] transition-opacity hover:opacity-80"
      >
        ← Back to reports
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            {REPORT_NAME}
          </h1>
          <p className="mt-2 text-base text-[#64748B]">{SCOPE_LABEL} · 1–31 Oct 2026</p>
        </div>
        <button
          type="button"
          onClick={() => setExportOpen(true)}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Export report
        </button>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#EEF3F4] p-4">
        <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#092A31]">Report scope</p>
          <p className="mt-0.5 text-sm text-[#475569]">
            248 applications in October 2026 across 12 open roles. Figures reflect the 19 Oct
            snapshot and are accurate to that moment, not live. Percentages are rounded to one
            decimal place and may not total exactly.
          </p>
        </div>
      </div>

      {/* Metric cards */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {DETAIL_STATS.map((stat) => (
          <MetricCard key={stat.label} {...stat} chipTone="tint" />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* Current hiring */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Current hiring
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Stages are mutually exclusive: each application is counted once, at the stage it sits
            in today.
          </p>

          <div className="mt-5 flex flex-col gap-4">
            {PIPELINE_STAGES.map((row) => (
              <div key={row.stage} className="flex items-center gap-3">
                <span className="w-33 shrink-0 text-sm text-[#475569]">{row.stage}</span>
                <span className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#F1F5F6]">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${(row.count / pipelineMax) * 100}%`, background: row.tone }}
                  />
                </span>
                <span className="w-9 shrink-0 text-right text-sm font-semibold text-[#092A31]">
                  {row.count}
                </span>
                <span className="w-12 shrink-0 text-right text-sm text-[#64748B]">
                  {row.share}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-[#64748B]">
            Current-stage snapshot · 248 applications across 12 open roles
          </p>
          <p className="mt-1 text-sm text-[#64748B]">Screening or later: 106 of 248 · 42.7%</p>
        </section>

        {/* Insights */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            What stands out this month
          </h2>

          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-[#475569]">
            <p>
              <span className="font-semibold text-[#092A31]">Employee referrals convert best.</span>{" "}
              They account for 15.3% of applications but produce 5 of the 14 offers sent, the
              strongest rate of any source.
            </p>
            <p>
              <span className="font-semibold text-[#092A31]">The careers page carries volume.</span>{" "}
              At 136 applications it is the largest volume source, though only 18 of those
              applicants who applied there reached interview.
            </p>
            <p>
              <span className="font-semibold text-[#092A31]">Screening is the bottleneck.</span>{" "}
              68 applications are waiting at Screening, more than the Interview and Offer stages
              combined.
            </p>
          </div>
        </section>
      </div>

      {/* Source breakdown */}
      <section className="app-card mt-5 min-w-0 p-6">
        <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
          Source breakdown
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Reached Interview includes Offer; Reached Offer is a subset, not an additional stage.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-175 border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="py-3 pl-4 font-medium">Source</th>
                <th className="py-3 font-medium">Applications</th>
                <th className="py-3 font-medium">Share</th>
                <th className="py-3 font-medium">Reached interview</th>
                <th className="py-3 font-medium">Reached offer</th>
              </tr>
            </thead>
            <tbody>
              {SOURCE_BREAKDOWN.map((row) => (
                <tr key={row.source} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-4 text-sm text-[#092A31]">{row.source}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.applications}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.share}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.interview}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.offer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Applications by role */}
      <section className="app-card mt-5 min-w-0 p-6">
        <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
          Applications by role
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          The six largest roles account for 216 of 248 applications.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-150 border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="py-3 pl-4 font-medium">Open role</th>
                <th className="py-3 font-medium">Department</th>
                <th className="py-3 font-medium">Applications</th>
                <th className="py-3 font-medium">Share of total</th>
              </tr>
            </thead>
            <tbody>
              {ROLE_BREAKDOWN.map((row) => (
                <tr key={row.role} className="border-b border-[#F4F7F8]">
                  <td className="py-5 pl-4 text-sm text-[#092A31]">{row.role}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.department}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.applications}</td>
                  <td className="py-5 text-sm text-[#475569]">{row.share}</td>
                </tr>
              ))}
              <tr>
                <td className="py-5 pl-4 text-sm font-semibold text-[#092A31]">
                  {ROLE_BREAKDOWN_TOTAL.role}
                </td>
                <td className="py-5 text-sm text-[#475569]">{ROLE_BREAKDOWN_TOTAL.department}</td>
                <td className="py-5 text-sm font-semibold text-[#092A31]">
                  {ROLE_BREAKDOWN_TOTAL.applications}
                </td>
                <td className="py-5 text-sm font-semibold text-[#092A31]">
                  {ROLE_BREAKDOWN_TOTAL.share}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <ExportReportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        scopeLabel={SCOPE_LABEL}
      />
    </div>
  );
}
