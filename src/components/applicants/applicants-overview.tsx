"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  FileText,
  Mail,
  Plus,
  Search,
  Upload,
  UserX,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MetricCard } from "@/components/metric-card";
import {
  APPLICANTS,
  APPLICANT_STATS,
  APPLICANT_TABS,
  ROLE_FILTERS,
  SOURCE_FILTERS,
  STAGE_FILTERS,
  TAB_STAGE,
  type Applicant,
} from "./data";
import { ExportApplicantsModal } from "./export-applicants-modal";
import { Avatar, StagePill } from "./ui";

function FilterSelect({
  id,
  options,
  value,
  onChange,
}: {
  id: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-xl border border-[#E6EDEF] bg-white pr-10 pl-4 text-sm text-[#092A31] outline-none focus:border-[#156374]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#092A31]"
        aria-hidden
      />
    </div>
  );
}

/** The ⋯ menu on each row. */
function ApplicantActionsMenu({ applicant }: { applicant: Applicant }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item =
    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#F4F8F9]";

  return (
    <div ref={wrapRef} className="relative flex justify-end">
      <button
        type="button"
        aria-label={`Actions for ${applicant.name}`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F6]"
      >
        <span className="text-lg leading-none" aria-hidden>
          ⋯
        </span>
      </button>

      {open && (
        <div className="absolute top-full right-0 z-20 mt-1 w-60 overflow-hidden rounded-xl border border-[#EEF2F6] bg-white py-2 shadow-xl">
          <div className="px-4 pt-1 pb-3">
            <p className="text-xs tracking-wide text-[#94A3B8] uppercase">Applicant actions</p>
            <p className="mt-1 truncate text-sm font-semibold text-[#092A31]">{applicant.name}</p>
          </div>

          <Link href={`/applicants/${applicant.id}`} className={cn(item, "text-[#092A31]")}>
            <FileText className="size-4 text-[#64748B]" aria-hidden />
            View profile
          </Link>
          <Link href={`/applicants/${applicant.id}/email`} className={cn(item, "text-[#092A31]")}>
            <Mail className="size-4 text-[#64748B]" aria-hidden />
            Email applicant
          </Link>
          <Link
            href={`/applicants/${applicant.id}?stage=moved`}
            className={cn(item, "text-[#092A31]")}
          >
            <Workflow className="size-4 text-[#64748B]" aria-hidden />
            Move stage
          </Link>

          <hr className="my-2 border-[#EEF2F6]" />

          <Link
            href={`/applicants/${applicant.id}/decision`}
            className={cn(item, "text-[#C0392B]")}
          >
            <UserX className="size-4" aria-hidden />
            Reject applicant
          </Link>
        </div>
      )}
    </div>
  );
}

export function ApplicantsOverview() {
  const [tab, setTab] = useState<string>(APPLICANT_TABS[0].key);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState(ROLE_FILTERS[0]);
  const [stage, setStage] = useState(STAGE_FILTERS[0]);
  const [source, setSource] = useState(SOURCE_FILTERS[0]);
  const [selected, setSelected] = useState<string[]>([]);
  const [exporting, setExporting] = useState(false);

  const applicants = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const tabStage = TAB_STAGE[tab];
    return APPLICANTS.filter((applicant) => {
      const matchesTab = !tabStage || applicant.stage === tabStage;
      const matchesRole = role === ROLE_FILTERS[0] || applicant.appliedFor === role;
      const matchesStage = stage === STAGE_FILTERS[0] || applicant.stage === stage;
      const matchesSource = source === SOURCE_FILTERS[0] || applicant.source === source;
      const matchesSearch = !needle || applicant.name.toLowerCase().includes(needle);
      return matchesTab && matchesRole && matchesStage && matchesSource && matchesSearch;
    });
  }, [role, search, source, stage, tab]);

  const allShown = applicants.length > 0 && applicants.every((a) => selected.includes(a.id));

  const toggleAll = () =>
    setSelected(allShown ? [] : applicants.map((applicant) => applicant.id));

  const toggleOne = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );

  const box =
    "size-4.5 shrink-0 cursor-pointer appearance-none rounded border border-[#CBD5E1] bg-white checked:border-[#156374] checked:bg-[#156374]";

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Applicants</h1>
          <p className="mt-2 text-base text-[#64748B]">
            Find great people and keep every application moving.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setExporting(true)}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Upload className="size-4" aria-hidden />
            Export applicants
          </button>
          <button
            type="button"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            <Plus className="size-4" aria-hidden />
            Add applicant
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {APPLICANT_STATS.map((stat) => (
          <MetricCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            chip={stat.chip}
            period={stat.period}
            chipTone="tint"
          />
        ))}
      </div>

      {/* Applicants table */}
      <section className="app-card mt-5 min-w-0">
        <div className="flex flex-wrap gap-6 border-b border-[#EEF2F6] px-6">
          {APPLICANT_TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              aria-current={tab === item.key ? "true" : undefined}
              className={cn(
                "-mb-px border-b-2 py-4 text-sm transition-colors",
                tab === item.key
                  ? "border-[#156374] font-semibold text-[#092A31]"
                  : "border-transparent text-[#64748B] hover:text-[#092A31]",
              )}
            >
              {item.label} <span className="ml-1 text-[#94A3B8]">{item.count}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 px-6 py-5">
          <div className="relative w-full sm:w-78">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search applicants by name"
              aria-label="Search applicants by name"
              className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
            />
          </div>
          <div className="w-full sm:w-46">
            <FilterSelect
              id="role-filter"
              options={ROLE_FILTERS}
              value={role}
              onChange={setRole}
            />
          </div>
          <div className="w-full sm:w-44">
            <FilterSelect
              id="stage-filter"
              options={STAGE_FILTERS}
              value={stage}
              onChange={setStage}
            />
          </div>
          <div className="w-full sm:w-44">
            <FilterSelect
              id="source-filter"
              options={SOURCE_FILTERS}
              value={source}
              onChange={setSource}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="w-12 py-3 pl-6">
                  <input
                    type="checkbox"
                    checked={allShown}
                    onChange={toggleAll}
                    aria-label="Select all applicants"
                    className={box}
                  />
                </th>
                <th className="py-3 font-medium">Applicant</th>
                <th className="py-3 font-medium">Applied for</th>
                <th className="py-3 font-medium">Stage</th>
                <th className="py-3 font-medium">Applied</th>
                <th className="py-3 font-medium">Source</th>
                <th className="py-3 pr-6 font-medium" />
              </tr>
            </thead>
            <tbody>
              {applicants.map((applicant) => (
                <tr key={applicant.id} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-6">
                    <input
                      type="checkbox"
                      checked={selected.includes(applicant.id)}
                      onChange={() => toggleOne(applicant.id)}
                      aria-label={`Select ${applicant.name}`}
                      className={box}
                    />
                  </td>
                  <td className="py-5">
                    <span className="flex items-center gap-3">
                      <Avatar initials={applicant.initials} />
                      <span className="min-w-0">
                        <Link
                          href={`/applicants/${applicant.id}`}
                          className="font-semibold text-[#092A31] hover:underline"
                        >
                          {applicant.name}
                        </Link>
                        <span className="mt-0.5 block text-sm text-[#64748B]">
                          {applicant.headline} · {applicant.location}
                        </span>
                      </span>
                    </span>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{applicant.appliedFor}</td>
                  <td className="py-5">
                    <StagePill stage={applicant.stage} />
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{applicant.applied}</td>
                  <td className="py-5 text-sm text-[#475569]">{applicant.source}</td>
                  <td className="py-5 pr-6">
                    <ApplicantActionsMenu applicant={applicant} />
                  </td>
                </tr>
              ))}

              {applicants.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    No applicants match these filters yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F6] px-6 py-4">
          <p className="text-sm text-[#64748B]">
            Showing 1–{applicants.length} of {APPLICANT_TABS[0].count} applicants
          </p>
          <nav aria-label="Pagination" className="flex items-center gap-1 text-sm">
            <button type="button" className="px-3 py-1.5 text-[#64748B]">
              ← Previous
            </button>
            <span className="flex size-8 items-center justify-center rounded-md bg-[#156374] font-semibold text-white">
              1
            </span>
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F6F8FA]"
            >
              2
            </button>
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F6F8FA]"
            >
              3
            </button>
            <span className="px-1 text-[#94A3B8]" aria-hidden>
              …
            </span>
            <button type="button" className="px-3 py-1.5 text-[#64748B]">
              Next →
            </button>
          </nav>
        </div>
      </section>

      <ExportApplicantsModal open={exporting} onClose={() => setExporting(false)} />
    </div>
  );
}
