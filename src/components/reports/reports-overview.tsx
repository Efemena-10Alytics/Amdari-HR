"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Plus, Upload } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import {
  PIPELINE_STAGES,
  REPORT_STATS,
  ROLE_BREAKDOWN,
  ROLE_BREAKDOWN_TOTAL,
  TIME_TO_HIRE,
  TIME_TO_HIRE_MAX,
} from "./data";
import { ExportReportModal } from "./export-modal";

function FilterButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex h-12 items-center gap-3 rounded-xl border border-[#E6EDEF] bg-white px-4 text-sm text-[#092A31]"
    >
      {label}
      <ChevronDown className="size-4 text-[#64748B]" aria-hidden />
    </button>
  );
}

export function ReportsOverview() {
  const [exportOpen, setExportOpen] = useState(false);
  const pipelineMax = Math.max(...PIPELINE_STAGES.map((row) => row.count));

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Reports</h1>
          <p className="mt-2 text-base text-[#64748B]">
            Understand your hiring progress and where your best candidates come from.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Upload className="size-4" aria-hidden />
            Export Report
          </button>
          <Link
            href="/reports/create"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Create Report
            <Plus className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <FilterButton label="1–31 Oct 2026" />
        <FilterButton label="All roles" />
        <p className="text-sm text-[#64748B]">October overview · Updated 19 Oct 2026, 09:00 WAT</p>
      </div>

      {/* Metric cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {REPORT_STATS.map((stat) => (
          <MetricCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* Hiring pipeline */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
            Hiring pipeline
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">Applications by current stage</p>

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

          <hr className="my-5 border-[#EEF2F6]" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="font-clash-display text-3xl font-semibold text-[#092A31]">42.7%</p>
              <p className="mt-1 text-sm text-[#64748B]">Advanced beyond New · 106 / 248</p>
            </div>
            <div>
              <p className="font-clash-display text-3xl font-semibold text-[#092A31]">35.8%</p>
              <p className="mt-1 text-sm text-[#64748B]">Screened to interview · 38 / 106</p>
            </div>
          </div>
        </section>

        {/* Time to hire */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">Time to hire</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Average days · Hires completed in October
          </p>

          <div className="mt-5 flex flex-col gap-4">
            {TIME_TO_HIRE.map((row) => (
              <div key={row.team}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-[#475569]">{row.team}</span>
                  <span className="text-sm font-semibold text-[#092A31]">{row.days} days</span>
                </div>
                <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-[#F1F5F6]">
                  <span
                    className="block h-full rounded-full bg-[#156374]"
                    style={{ width: `${(row.days / TIME_TO_HIRE_MAX) * 100}%` }}
                  />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[#94A3B8]">
            <span>0 days</span>
            <span>{TIME_TO_HIRE_MAX} days</span>
          </div>

          <p className="mt-3 text-sm text-[#64748B]">
            From application to accepted offer · 8 hires
          </p>
        </section>
      </div>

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
              <tr className="border-b border-[#EEF2F6] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="pb-3 font-medium">Open role</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Applications</th>
                <th className="pb-3 font-medium">Share of total</th>
              </tr>
            </thead>
            <tbody>
              {ROLE_BREAKDOWN.map((row) => (
                <tr key={row.role} className="border-b border-[#F4F7F8]">
                  <td className="py-4 font-semibold text-[#092A31]">{row.role}</td>
                  <td className="py-4 text-sm text-[#475569]">{row.department}</td>
                  <td className="py-4 text-sm text-[#475569]">{row.applications}</td>
                  <td className="py-4 text-sm text-[#475569]">{row.share}</td>
                </tr>
              ))}
              <tr>
                <td className="py-4 font-semibold text-[#092A31]">{ROLE_BREAKDOWN_TOTAL.role}</td>
                <td className="py-4 text-sm text-[#475569]">
                  {ROLE_BREAKDOWN_TOTAL.department}
                </td>
                <td className="py-4 text-sm font-semibold text-[#092A31]">
                  {ROLE_BREAKDOWN_TOTAL.applications}
                </td>
                <td className="py-4 text-sm font-semibold text-[#092A31]">
                  {ROLE_BREAKDOWN_TOTAL.share}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-6 text-sm text-[#64748B]">
        October is in progress. Pipeline counts reflect the 19 Oct snapshot. Hires and
        time-to-hire reflect completed outcomes this month, including applications received
        before October.
      </p>

      <ExportReportModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
