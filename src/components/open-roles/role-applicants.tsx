"use client";

import { useMemo, useState } from "react";
import { ArrowDownNarrowWide, ChevronDown, ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { APPLICANTS, APPLICANT_TABS, type ApplicantStage, type Role } from "./data";
import { RoleHeader } from "./role-header";

const STAGE_STYLE: Record<ApplicantStage, string> = {
  New: "bg-[#E8EFF1] text-[#0C3640]",
  Screening: "bg-[#E8EFF1] text-[#0C3640]",
  Interview: "bg-[#E8EFF1] text-[#0C3640]",
  Offer: "bg-[#DCF5E4] text-[#1F7A4A]",
  "Not proceeding": "bg-[#EEF1F2] text-[#64748B]",
};

const STAGE_FILTERS = ["All Stages", "New", "Screening", "Interview", "Offer", "Not proceeding"];
const SORT_FIELDS = ["Applied Date", "Name", "Stage"];

function Select({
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
        className="h-13 w-full appearance-none rounded-xl border border-[#E6EDEF] bg-white pr-10 pl-4 text-sm text-[#092A31] outline-none focus:border-[#156374]"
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

export function RoleApplicants({ role }: { role: Role }) {
  const [tab, setTab] = useState<string>(APPLICANT_TABS[0].key);
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState(STAGE_FILTERS[0]);
  const [sort, setSort] = useState(SORT_FIELDS[0]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const applicants = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return APPLICANTS.filter((person) => {
      const matchesStage = stage === STAGE_FILTERS[0] || person.stage === stage;
      const matchesSearch = !needle || person.name.toLowerCase().includes(needle);
      return matchesStage && matchesSearch;
    });
  }, [search, stage]);

  const allChecked =
    applicants.length > 0 && applicants.every((person) => selected[person.name]);

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <RoleHeader role={role} tab="applicants" />

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Applicants</h2>
          <p className="mt-2 text-base text-[#64748B]">
            {role.applicants} people in this pipeline · {role.newApplicants} new applications to
            review
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-12 items-center rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#F1F5F6]"
        >
          Export applicants
        </button>
      </div>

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
              {item.label}{" "}
              <span className="ml-1 rounded bg-[#F1F5F6] px-1.5 py-0.5 text-xs text-[#64748B]">
                {item.count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 px-6 py-5">
          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search applicants by name"
              aria-label="Search applicants"
              className="h-13 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
            />
          </div>
          <div className="w-full sm:w-50">
            <Select id="stage-filter" options={STAGE_FILTERS} value={stage} onChange={setStage} />
          </div>
          <div className="w-full sm:w-50">
            <Select id="sort-field" options={SORT_FIELDS} value={sort} onChange={setSort} />
          </div>
          <button
            type="button"
            className="ml-auto inline-flex items-center gap-2 text-sm text-[#475569]"
          >
            <ArrowDownNarrowWide className="size-4" aria-hidden />
            Newest first
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="py-3 pl-6">
                  <input
                    type="checkbox"
                    aria-label="Select all applicants"
                    checked={allChecked}
                    onChange={(event) =>
                      setSelected(
                        event.target.checked
                          ? Object.fromEntries(applicants.map((p) => [p.name, true]))
                          : {},
                      )
                    }
                    className="size-4 accent-[#156374]"
                  />
                </th>
                <th className="py-3 font-medium">Applicant</th>
                <th className="py-3 font-medium">Skills</th>
                <th className="py-3 font-medium">Stage</th>
                <th className="py-3 font-medium">Applied</th>
                <th className="py-3 font-medium">Source</th>
                <th className="py-3 pr-6" />
              </tr>
            </thead>
            <tbody>
              {applicants.map((person) => (
                <tr key={person.name} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-6">
                    <input
                      type="checkbox"
                      aria-label={`Select ${person.name}`}
                      checked={Boolean(selected[person.name])}
                      onChange={(event) =>
                        setSelected((current) => ({
                          ...current,
                          [person.name]: event.target.checked,
                        }))
                      }
                      className="size-4 accent-[#156374]"
                    />
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
                      >
                        {person.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#092A31]">{person.name}</p>
                        <p className="truncate text-sm text-[#64748B]">{person.headline}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{person.skills}</td>
                  <td className="py-5">
                    <span
                      className={cn(
                        "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
                        STAGE_STYLE[person.stage],
                      )}
                    >
                      {person.stage}
                    </span>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{person.applied}</td>
                  <td className="py-5 text-sm text-[#475569]">{person.source}</td>
                  <td className="py-5 pr-6 text-right">
                    <ChevronRight className="inline size-4 text-[#94A3B8]" aria-hidden />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F6] px-6 py-4">
          <p className="text-sm text-[#64748B]">
            Showing 1–{applicants.length} of {role.applicants} applicants
          </p>
          <nav aria-label="Pagination" className="flex items-center gap-1 text-sm">
            <button type="button" className="px-3 py-1.5 text-[#64748B]">
              ← Previous
            </button>
            <span className="flex size-8 items-center justify-center rounded-md bg-[#156374] font-semibold text-white">
              1
            </span>
            {["2", "3"].map((page) => (
              <button
                key={page}
                type="button"
                className="flex size-8 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F6F8FA]"
              >
                {page}
              </button>
            ))}
            <span className="px-1 text-[#94A3B8]" aria-hidden>
              …
            </span>
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F6F8FA]"
            >
              8
            </button>
            <button type="button" className="px-3 py-1.5 text-[#64748B]">
              Next →
            </button>
          </nav>
        </div>
      </section>
    </div>
  );
}
