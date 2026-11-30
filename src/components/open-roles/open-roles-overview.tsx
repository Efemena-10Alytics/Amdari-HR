"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Archive,
  Ban,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  ArrowUpRight,
  ArrowDownNarrowWide,
  Pencil,
  Plus,
  Search,
  Share2,
  User,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEPARTMENT_FILTERS,
  EMPLOYMENT_FILTERS,
  ROLES,
  ROLE_STATS,
  ROLE_TABS,
  type Role,
  type RoleStatus,
} from "./data";
import { RoleActionDialog, type RoleAction } from "./role-modals";

const STAT_ICONS = {
  briefcase: BriefcaseBusiness,
  user: User,
  calendar: CalendarDays,
  pencil: Pencil,
};

const STATUS_STYLE: Record<RoleStatus, string> = {
  Open: "bg-[#DCF5E4] text-[#1F7A4A]",
  "Closing soon": "bg-[#FFF2CC] text-[#8A6D1B]",
};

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
function RoleActionsMenu({
  role,
  onAction,
}: {
  role: Role;
  onAction: (action: RoleAction) => void;
}) {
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
        aria-label={`Actions for ${role.title}`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F6]"
      >
        <span className="text-lg leading-none" aria-hidden>
          ⋯
        </span>
      </button>

      {open && (
        <div className="absolute top-full right-0 z-20 mt-1 w-64 overflow-hidden rounded-xl border border-[#EEF2F6] bg-white py-2 shadow-xl">
          <div className="px-4 pt-1 pb-3">
            <p className="text-xs tracking-wide text-[#94A3B8] uppercase">Role actions</p>
            <p className="mt-1 truncate text-sm font-semibold text-[#092A31]">{role.title}</p>
          </div>

          <Link href={`/open-roles/${role.id}`} className={cn(item, "text-[#092A31]")}>
            <FileText className="size-4 text-[#64748B]" aria-hidden />
            View role
          </Link>
          <Link
            href={`/open-roles/${role.id}/applicants`}
            className={cn(item, "justify-between text-[#092A31]")}
          >
            <span className="flex items-center gap-3">
              <Users className="size-4 text-[#64748B]" aria-hidden />
              View applicants
            </span>
            <span className="text-sm text-[#94A3B8]">{role.applicants}</span>
          </Link>
          <Link href={`/open-roles/${role.id}/edit`} className={cn(item, "text-[#092A31]")}>
            <Pencil className="size-4 text-[#64748B]" aria-hidden />
            Edit role
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onAction("duplicate");
            }}
            className={cn(item, "text-[#092A31]")}
          >
            <Copy className="size-4 text-[#64748B]" aria-hidden />
            Duplicate role
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onAction("share");
            }}
            className={cn(item, "text-[#092A31]")}
          >
            <Share2 className="size-4 text-[#64748B]" aria-hidden />
            Share role
          </button>

          <hr className="my-2 border-[#EEF2F6]" />

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onAction("close");
            }}
            className={cn(item, "text-[#C0392B]")}
          >
            <Ban className="size-4" aria-hidden />
            Close role
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onAction("archive");
            }}
            className={cn(item, "text-[#C0392B]")}
          >
            <Archive className="size-4" aria-hidden />
            Archive role
          </button>
        </div>
      )}
    </div>
  );
}

export function OpenRolesOverview() {
  const [tab, setTab] = useState<string>(ROLE_TABS[0].key);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(DEPARTMENT_FILTERS[0]);
  const [employment, setEmployment] = useState(EMPLOYMENT_FILTERS[0]);
  const [dialog, setDialog] = useState<{ action: RoleAction; role: Role } | null>(null);

  const roles = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return ROLES.filter((role) => {
      const matchesDepartment =
        department === DEPARTMENT_FILTERS[0] || role.department === department;
      const matchesEmployment =
        employment === EMPLOYMENT_FILTERS[0] || role.employmentType === employment;
      const matchesSearch =
        !needle ||
        role.title.toLowerCase().includes(needle) ||
        role.department.toLowerCase().includes(needle);
      return matchesDepartment && matchesEmployment && matchesSearch;
    });
  }, [department, employment, search]);

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Open roles</h1>
          <p className="mt-2 text-base text-[#64748B]">
            Manage your openings and keep every hiring journey moving.
          </p>
        </div>
        <Link
          href="/jobs/create"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          <Plus className="size-4" aria-hidden />
          Create a role
        </Link>
      </div>

      {/* Metrics */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {ROLE_STATS.map((stat) => {
          const Icon = STAT_ICONS[stat.icon];
          return (
            <div
              key={stat.label}
              className="min-w-0 overflow-hidden rounded-2xl border border-[#EEF2F6] border-t-2 border-t-[#156374] bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-[#475569]">{stat.label}</p>
                <Icon className="size-5 shrink-0 text-[#156374]" aria-hidden />
              </div>
              <p className="mt-2 font-clash-display text-4xl font-semibold text-[#092A31]">
                {stat.value}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF3F4] px-1.5 py-0.5 text-xs font-medium text-[#0C3640]">
                  <ArrowUpRight className="size-3" aria-hidden />
                  {stat.chip}
                </span>
                <span className="text-xs text-[#94A3B8]">{stat.note}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Roles table */}
      <section className="app-card mt-5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EEF2F6] px-6">
          <div className="flex gap-6">
            {ROLE_TABS.map((item) => (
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

          <a
            href="https://www.amdari.io/hr-job-listing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-4 text-sm font-semibold text-[#156374]"
          >
            View careers page
            <span className="flex size-5 items-center justify-center rounded-full bg-[#156374] text-white">
              <ExternalLink className="size-3" aria-hidden />
            </span>
          </a>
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
              placeholder="Search by role or name of applicant"
              aria-label="Search roles"
              className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
            />
          </div>
          <div className="w-full sm:w-44">
            <FilterSelect
              id="department-filter"
              options={DEPARTMENT_FILTERS}
              value={department}
              onChange={setDepartment}
            />
          </div>
          <div className="w-full sm:w-44">
            <FilterSelect
              id="employment-filter"
              options={EMPLOYMENT_FILTERS}
              value={employment}
              onChange={setEmployment}
            />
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
                <th className="py-3 pl-6 font-medium">Role / Department</th>
                <th className="py-3 font-medium">Location</th>
                <th className="py-3 font-medium">Applicants</th>
                <th className="py-3 font-medium">Hiring lead</th>
                <th className="py-3 font-medium">Deadline</th>
                <th className="py-3 font-medium">Status</th>
                <th className="py-3 pr-6 font-medium" />
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.id} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-6">
                    <Link
                      href={`/open-roles/${role.id}`}
                      className="font-semibold text-[#092A31] hover:underline"
                    >
                      {role.title}
                    </Link>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {role.department} · {role.employmentType}
                    </p>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{role.location}</td>
                  <td className="py-5">
                    <p className="text-sm font-semibold text-[#156374]">{role.applicants}</p>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      {role.newApplicants > 0 ? `+${role.newApplicants} new` : "No new"}
                    </p>
                  </td>
                  <td className="py-5">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
                      >
                        {role.hiringLeadInitials}
                      </span>
                      <span className="text-sm text-[#475569]">{role.hiringLead}</span>
                    </span>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{role.deadline}</td>
                  <td className="py-5">
                    <span
                      className={cn(
                        "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
                        STATUS_STYLE[role.status],
                      )}
                    >
                      {role.status}
                    </span>
                  </td>
                  <td className="py-5 pr-6">
                    <RoleActionsMenu
                      role={role}
                      onAction={(action) => setDialog({ action, role })}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F6] px-6 py-4">
          <p className="text-sm text-[#64748B]">
            Showing 1–{roles.length} of {ROLE_TABS[0].count} open roles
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
            <button type="button" className="px-3 py-1.5 text-[#64748B]">
              Next →
            </button>
          </nav>
        </div>
      </section>

      <RoleActionDialog
        action={dialog?.action ?? null}
        role={dialog?.role ?? null}
        onClose={() => setDialog(null)}
      />
    </div>
  );
}
