"use client";

import { Suspense, useCallback, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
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
import { useAuth } from "@/features/auth/auth-context";
import { listApplications, listJobs } from "@/features/jobs/hr-jobs-api";
import type { ApplicationStage, HrApplication } from "@/features/jobs/types";
import { useApiResource } from "@/features/use-api-resource";
import type { Stage } from "./data";
import { ExportApplicantsModal } from "./export-applicants-modal";
import { Avatar, StagePill } from "./ui";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { RowMenu } from "@/components/ui/row-menu";

const ALL_ROLES = "All roles";
const ALL_SOURCES = "All sources";
const SOURCES = [ALL_SOURCES, "Careers page", "Referral", "LinkedIn"];

const TABS: { key: string; label: string; stage: ApplicationStage | null }[] = [
  { key: "all", label: "All", stage: null },
  { key: "new", label: "New", stage: "new" },
  { key: "screening", label: "Screening", stage: "screening" },
  { key: "interview", label: "Interview", stage: "interview" },
  { key: "offer", label: "Offer sent", stage: "offer_sent" },
  { key: "hired", label: "Hired", stage: "hired" },
];

/** The API's snake_case stage mapped onto the pill component's labels. */
const STAGE_LABEL: Record<ApplicationStage, Stage> = {
  new: "New",
  screening: "Screening",
  interview: "Interview",
  offer_sent: "Offer sent",
  hired: "Hired",
  not_proceeding: "Not proceeding",
};

function formatDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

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
    <SelectDropdown
      id={id}
      options={options}
      value={value}
      onChange={onChange}
    />
  );
}

/** The ⋯ menu on each row. */
function ApplicantActionsMenu({ application }: { application: HrApplication }) {
  const item =
    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#F4F8F9]";

  return (
    <RowMenu label={`Actions for ${application.full_name}`}>
      {() => (
        <>
          <div className="px-4 pt-1 pb-3">
            <p className="text-xs tracking-wide text-[#94A3B8] uppercase">Applicant actions</p>
            <p className="mt-1 truncate text-sm font-semibold text-[#092A31]">
              {application.full_name}
            </p>
          </div>

          <Link href={`/applicants/${application.id}`} className={cn(item, "text-[#092A31]")}>
            <FileText className="size-4 text-[#64748B]" aria-hidden />
            View profile
          </Link>
          <Link
            href={`/applicants/${application.id}/email`}
            className={cn(item, "text-[#092A31]")}
          >
            <Mail className="size-4 text-[#64748B]" aria-hidden />
            Email applicant
          </Link>
          <Link href={`/applicants/${application.id}`} className={cn(item, "text-[#092A31]")}>
            <Workflow className="size-4 text-[#64748B]" aria-hidden />
            Move stage
          </Link>

          <hr className="my-2 border-[#EEF2F6]" />

          <Link
            href={`/applicants/${application.id}/decision`}
            className={cn(item, "text-[#C0392B]")}
          >
            <UserX className="size-4" aria-hidden />
            Reject applicant
          </Link>
        </>
      )}
    </RowMenu>
  );
}

function ApplicantsContent() {
  const { token } = useAuth();
  const searchParams = useSearchParams();
  const jobFromUrl = searchParams.get("job");

  const [tab, setTab] = useState(TABS[0].key);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState(ALL_ROLES);
  const [source, setSource] = useState(ALL_SOURCES);
  const [selected, setSelected] = useState<number[]>([]);
  const [exporting, setExporting] = useState(false);

  const stage = TABS.find((item) => item.key === tab)?.stage ?? null;

  // Role filter options come from the roles themselves, not the current page
  // of applicants, so a role with no applicants is still selectable.
  const loadJobs = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return listJobs(token, { per_page: 100 });
  }, [token]);

  const jobsResource = useApiResource(token ? loadJobs : null);
  const jobOptions = jobsResource.data?.jobs ?? [];
  const roleNames = [ALL_ROLES, ...jobOptions.map((job) => job.title)];
  const selectedJobSlug =
    jobFromUrl ?? (role === ALL_ROLES ? undefined : jobOptions.find((j) => j.title === role)?.slug);

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return listApplications(token, {
      stage: stage ?? undefined,
      source: source === ALL_SOURCES ? undefined : source,
      job: selectedJobSlug,
      search: search.trim() || undefined,
      per_page: 25,
    });
  }, [token, stage, source, selectedJobSlug, search]);

  const { status: loadStatus, data, error } = useApiResource(
    token ? load : null,
    "We could not load applicants.",
  );

  const applications = data?.applications ?? [];
  const stats = data?.stats;

  const allShown =
    applications.length > 0 && applications.every((a) => selected.includes(a.id));

  const toggleAll = () =>
    setSelected(allShown ? [] : applications.map((application) => application.id));

  const toggleOne = (id: number) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );

  const box =
    "size-4.5 shrink-0 cursor-pointer appearance-none rounded border border-[#CBD5E1] bg-white checked:border-[#156374] checked:bg-[#156374]";

  const tabCount = (key: string) => {
    if (!stats) return "–";
    switch (key) {
      case "all":
        return stats.total;
      case "new":
        return stats.new;
      case "screening":
        return stats.screening;
      case "interview":
        return stats.interview;
      case "offer":
        return stats.offer_sent;
      default:
        return stats.hired;
    }
  };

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
        <MetricCard
          label="Total applications"
          value={String(stats?.total ?? 0)}
          chip={`${jobOptions.length} roles`}
          period="All time"
          chipTone="tint"
        />
        <MetricCard
          label="New applications"
          value={String(stats?.new ?? 0)}
          chip="Need review"
          period="All time"
          chipTone="tint"
        />
        <MetricCard
          label="In screening"
          value={String(stats?.screening ?? 0)}
          chip="Ready for review"
          period="All time"
          chipTone="tint"
        />
        <MetricCard
          label="Interview / offer"
          value={`${stats?.interview ?? 0} / ${stats?.offer_sent ?? 0}`}
          chip="Next steps"
          period="All time"
          chipTone="tint"
        />
      </div>

      {/* Applicants table */}
      <section className="app-card mt-5 min-w-0">
        <div className="flex flex-wrap gap-6 border-b border-[#EEF2F6] px-6">
          {TABS.map((item) => (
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
              {item.label} <span className="ml-1 text-[#94A3B8]">{tabCount(item.key)}</span>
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
          <div className="w-full sm:w-52">
            <FilterSelect id="role-filter" options={roleNames} value={role} onChange={setRole} />
          </div>
          <div className="w-full sm:w-44">
            <FilterSelect
              id="source-filter"
              options={SOURCES}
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
              {applications.map((application) => (
                <tr key={application.id} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-6">
                    <input
                      type="checkbox"
                      checked={selected.includes(application.id)}
                      onChange={() => toggleOne(application.id)}
                      aria-label={`Select ${application.full_name}`}
                      className={box}
                    />
                  </td>
                  <td className="py-5">
                    <span className="flex items-center gap-3">
                      <Avatar initials={application.initials} />
                      <span className="min-w-0">
                        <Link
                          href={`/applicants/${application.id}`}
                          className="font-semibold text-[#092A31] hover:underline"
                        >
                          {application.full_name}
                        </Link>
                        <span className="mt-0.5 block text-sm text-[#64748B]">
                          {application.location || application.email}
                        </span>
                      </span>
                    </span>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">
                    {application.job?.title ?? "—"}
                  </td>
                  <td className="py-5">
                    <StagePill stage={STAGE_LABEL[application.stage]} />
                  </td>
                  <td className="py-5 text-sm text-[#475569]">
                    {formatDate(application.applied_at)}
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{application.source}</td>
                  <td className="py-5 pr-6">
                    <ApplicantActionsMenu application={application} />
                  </td>
                </tr>
              ))}

              {loadStatus === "idle" && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    Sign in as HR personnel to see applicants.{" "}
                    <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
                      Sign in
                    </Link>
                    .
                  </td>
                </tr>
              )}

              {loadStatus === "loading" && applications.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    Loading applicants…
                  </td>
                </tr>
              )}

              {loadStatus === "error" && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#C0392B]">
                    {error}
                  </td>
                </tr>
              )}

              {loadStatus === "ready" && applications.length === 0 && (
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
            Showing {applications.length} of {data?.pagination.total ?? 0} applicants
          </p>
        </div>
      </section>

      <ExportApplicantsModal open={exporting} onClose={() => setExporting(false)} />
    </div>
  );
}

export function ApplicantsOverview() {
  // useSearchParams needs a boundary; the page is otherwise statically shelled.
  return (
    <Suspense
      fallback={<div className="px-4 py-8 text-sm text-[#64748B] lg:px-8">Loading…</div>}
    >
      <ApplicantsContent />
    </Suspense>
  );
}
