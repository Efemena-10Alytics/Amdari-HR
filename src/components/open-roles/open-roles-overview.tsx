"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowDownNarrowWide,
  ArrowUpRight,
  Ban,
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  Copy,
  ExternalLink,
  FileText,
  Pencil,
  Plus,
  Search,
  Share2,
  RotateCcw,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { errorMessage } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import {
  deleteJob,
  duplicateJob,
  forceDeleteJob,
  listJobs,
  restoreJob,
  updateJob,
} from "@/features/jobs/hr-jobs-api";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import type { HrJob, JobStatus } from "@/features/jobs/types";
import { useApiResource } from "@/features/use-api-resource";
import { DEPARTMENT_FILTERS, EMPLOYMENT_FILTERS } from "./data";
import { RoleActionDialog, type RoleAction } from "./role-modals";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useToast } from "@/components/ui/toast";
import { RowMenu } from "@/components/ui/row-menu";

const TABS: { key: string; label: string; status: JobStatus }[] = [
  { key: "open", label: "Open roles", status: "open" },
  { key: "drafts", label: "Drafts", status: "draft" },
  { key: "closed", label: "Closed", status: "closed" },
  { key: "archived", label: "Archived", status: "archived" },
];

const STATUS_STYLE: Record<JobStatus, string> = {
  open: "bg-[#DCF5E4] text-[#1F7A4A]",
  draft: "bg-[#EEF3F4] text-[#0C3640]",
  closed: "bg-[#FDECEC] text-[#C0392B]",
  archived: "bg-[#F1F5F6] text-[#64748B]",
};

const STATUS_LABEL: Record<JobStatus, string> = {
  open: "Open",
  draft: "Draft",
  closed: "Closed",
  archived: "Archived",
};

/** Roles whose deadline falls inside the next week get the warning pill. */
function isClosingSoon(job: HrJob): boolean {
  if (job.status !== "open" || !job.deadline) return false;
  const deadline = new Date(job.deadline).getTime();
  const now = Date.now();
  return deadline >= now && deadline <= now + 7 * 24 * 60 * 60 * 1000;
}

function formatDate(value: string | null): string {
  if (!value) return "No deadline";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function initialsOf(name: string | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "—";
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

/** Confirmable actions that change a role's state. */
export type RoleStateAction =
  | "close"
  | "reopen"
  | "archive"
  | "delete"
  | "restore"
  | "purge"
  | "duplicate";

/** The ⋯ menu on each row. */
function RoleActionsMenu({
  job,
  onAction,
  onStateAction,
}: {
  job: HrJob;
  onAction: (action: RoleAction) => void;
  onStateAction: (action: RoleStateAction) => void;
}) {
  const isDeleted = Boolean(job.deleted_at);
  // A closed or archived role can be reopened; offering to close it again
  // would do nothing.
  const isLive = job.status === "open" || job.status === "draft";
  const item =
    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#F4F8F9]";

  return (
    <RowMenu label={`Actions for ${job.title}`}>
      {(close) => (
        <>
          <div className="px-4 pt-1 pb-3">
            <p className="text-xs tracking-wide text-[#94A3B8] uppercase">Role actions</p>
            <p className="mt-1 truncate text-sm font-semibold text-[#092A31]">{job.title}</p>
          </div>

          <Link href={`/open-roles/${job.id}`} className={cn(item, "text-[#092A31]")}>
            <FileText className="size-4 text-[#64748B]" aria-hidden />
            View role
          </Link>
          <Link
            href={`/applicants?job=${job.id}`}
            className={cn(item, "justify-between text-[#092A31]")}
          >
            <span className="flex items-center gap-3">
              <Users className="size-4 text-[#64748B]" aria-hidden />
              View applicants
            </span>
            <span className="text-sm text-[#94A3B8]">{job.applicants_count ?? 0}</span>
          </Link>
          <Link href={`/open-roles/${job.id}/edit`} className={cn(item, "text-[#092A31]")}>
            <Pencil className="size-4 text-[#64748B]" aria-hidden />
            Edit role
          </Link>
          <button
            type="button"
            onClick={() => {
              close();
              onStateAction("duplicate");
            }}
            className={cn(item, "text-[#092A31]")}
          >
            <Copy className="size-4 text-[#64748B]" aria-hidden />
            Duplicate role
          </button>
          <button
            type="button"
            onClick={() => {
              close();
              onAction("share");
            }}
            className={cn(item, "text-[#092A31]")}
          >
            <Share2 className="size-4 text-[#64748B]" aria-hidden />
            Share role
          </button>

          <hr className="my-2 border-[#EEF2F6]" />

          {isDeleted ? (
            <>
              <button
                type="button"
                onClick={() => {
                  close();
                  onStateAction("restore");
                }}
                className={cn(item, "text-[#092A31]")}
              >
                <RotateCcw className="size-4 text-[#64748B]" aria-hidden />
                Restore role
              </button>
              <button
                type="button"
                onClick={() => {
                  close();
                  onStateAction("purge");
                }}
                className={cn(item, "text-[#C0392B]")}
              >
                <Trash2 className="size-4" aria-hidden />
                Delete permanently
              </button>
            </>
          ) : (
            <>
              {isLive ? (
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onStateAction("close");
                  }}
                  className={cn(item, "text-[#C0392B]")}
                >
                  <Ban className="size-4" aria-hidden />
                  Close role
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onStateAction("reopen");
                  }}
                  className={cn(item, "text-[#092A31]")}
                >
                  <CircleCheck className="size-4 text-[#64748B]" aria-hidden />
                  Reopen role
                </button>
              )}
              {job.status !== "archived" && (
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onStateAction("archive");
                  }}
                  className={cn(item, "text-[#C0392B]")}
                >
                  <Archive className="size-4" aria-hidden />
                  Archive role
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  close();
                  onStateAction("delete");
                }}
                className={cn(item, "text-[#C0392B]")}
              >
                <Trash2 className="size-4" aria-hidden />
                Delete role
              </button>
            </>
          )}
        </>
      )}
    </RowMenu>
  );
}

export function OpenRolesOverview() {
  const { token } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState(TABS[0].key);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(DEPARTMENT_FILTERS[0]);
  const [employment, setEmployment] = useState(EMPLOYMENT_FILTERS[0]);
  const [dialog, setDialog] = useState<{ action: RoleAction; job: HrJob } | null>(null);
  const [confirming, setConfirming] = useState<{ action: RoleStateAction; job: HrJob } | null>(
    null,
  );
  const [actionError, setActionError] = useState("");

  const status = TABS.find((item) => item.key === tab)?.status ?? "open";

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return listJobs(token, {
      status,
      department: department === DEPARTMENT_FILTERS[0] ? undefined : department,
      employment_type: employment === EMPLOYMENT_FILTERS[0] ? undefined : employment,
      search: search.trim() || undefined,
      per_page: 25,
    });
  }, [token, status, department, employment, search]);

  const { status: loadStatus, data, error, reload } = useApiResource(
    token ? load : null,
    "We could not load your roles.",
  );

  const jobs = data?.jobs ?? [];
  const stats = data?.stats;

  const runStateAction = async () => {
    if (!token || !confirming) return;
    const { action, job } = confirming;
    setActionError("");

    try {
      if (action === "close") {
        await updateJob(token, job.id, { status: "closed" });
        toast.success("Role closed", `${job.title} no longer accepts applications.`);
      } else if (action === "reopen") {
        await updateJob(token, job.id, { status: "open" });
        toast.success("Role reopened", `${job.title} is live on the careers page again.`);
      } else if (action === "archive") {
        await updateJob(token, job.id, { status: "archived" });
        toast.success("Role archived", `${job.title} moved to Archived.`);
      } else if (action === "delete") {
        await deleteJob(token, job.id);
        toast.success(
          "Role deleted",
          `${job.title} moved to Archived. Its applicants are still available.`,
        );
      } else if (action === "duplicate") {
        const copy = await duplicateJob(token, job.id);
        toast.success("Draft copy created", `${copy.title} is waiting in Drafts.`);
      } else if (action === "restore") {
        await restoreJob(token, job.id);
        toast.success("Role restored", `${job.title} is back in your roles.`);
      } else {
        const result = await forceDeleteJob(token, job.id);
        toast.success(
          "Role permanently deleted",
          result.applications_removed > 0
            ? `${job.title} and ${result.applications_removed} application(s) were removed.`
            : `${job.title} was removed.`,
        );
      }

      setConfirming(null);
      reload();
    } catch (caught) {
      const message = errorMessage(caught, "We could not complete that action.");
      setActionError(message);
      toast.error("Action failed", message);
      setConfirming(null);
    }
  };

  const confirmCopy = (action: RoleStateAction, job: HrJob) =>
    ({
      close: {
        title: "Close this role?",
        body: `${job.title} will stop accepting applications and leave the careers page. Its applicants stay available, and you can reopen it later.`,
        confirmLabel: "Close role",
        tone: "warning" as const,
      },
      reopen: {
        title: "Reopen this role?",
        body: `${job.title} will go back on the careers page and start accepting applications again.`,
        confirmLabel: "Reopen role",
        tone: "neutral" as const,
      },
      archive: {
        title: "Archive this role?",
        body: `${job.title} will move to Archived and leave the careers page. Nothing is deleted — you can set it back to open at any time.`,
        confirmLabel: "Archive role",
        tone: "warning" as const,
      },
      delete: {
        title: "Delete this role?",
        body: `${job.title} will leave the careers page and move to Archived, marked as deleted. Its ${job.applicants_count ?? 0} applicant(s) stay available, and you can restore the role.`,
        confirmLabel: "Delete role",
        tone: "danger" as const,
      },
      duplicate: {
        title: "Create a draft copy?",
        body: `A copy of ${job.title} will be created as a draft, with the same details, salary and application settings. It stays private until you publish it.`,
        confirmLabel: "Create draft copy",
        tone: "neutral" as const,
      },
      restore: {
        title: "Restore this role?",
        body: `${job.title} will return to your roles with the status it had before it was deleted.`,
        confirmLabel: "Restore role",
        tone: "neutral" as const,
      },
      purge: {
        title: "Permanently delete this role?",
        body: `This cannot be undone. ${job.title} and its ${job.applicants_count ?? 0} applicant(s), including their CVs and notes, will be removed for good.`,
        confirmLabel: "Delete permanently",
        tone: "danger" as const,
      },
    })[action];

  const statCards = [
    { label: "Open roles", value: stats?.open ?? 0, chip: "Live", icon: BriefcaseBusiness },
    {
      label: "Total applications",
      value: jobs.reduce((total, job) => total + (job.applicants_count ?? 0), 0),
      chip: "This view",
      icon: User,
    },
    { label: "Closing soon", value: stats?.closing_soon ?? 0, chip: "Next 7 days", icon: CalendarDays },
    { label: "Draft roles", value: stats?.drafts ?? 0, chip: "Not published", icon: Pencil },
  ];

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
        {statCards.map((stat) => {
          const Icon = stat.icon;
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
              </div>
            </div>
          );
        })}
      </div>

      {/* Roles table */}
      <section className="app-card mt-5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EEF2F6] px-6">
          <div className="flex gap-6">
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
                {item.label}{" "}
                <span className="ml-1 rounded bg-[#F1F5F6] px-1.5 py-0.5 text-xs text-[#64748B]">
                  {stats
                    ? item.status === "open"
                      ? stats.open
                      : item.status === "draft"
                        ? stats.drafts
                        : item.status === "closed"
                          ? stats.closed
                          : stats.archived + stats.deleted
                    : "–"}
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
              placeholder="Search by role or department"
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

        {actionError && (
          <p role="alert" className="px-6 pb-3 text-sm font-medium text-[#C0392B]">
            {actionError}
          </p>
        )}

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
              {jobs.map((job) => (
                <tr key={job.id} className="border-b border-[#F4F7F8] last:border-b-0">
                  <td className="py-5 pl-6">
                    <Link
                      href={`/open-roles/${job.id}`}
                      className="font-semibold text-[#092A31] hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {job.department}
                      {job.employment_type ? ` · ${job.employment_type}` : ""}
                    </p>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">
                    {job.location || job.workplace || "—"}
                  </td>
                  <td className="py-5">
                    <p className="text-sm font-semibold text-[#156374]">
                      {job.applicants_count ?? 0}
                    </p>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      {(job.new_applicants_count ?? 0) > 0
                        ? `+${job.new_applicants_count} new`
                        : "No new"}
                    </p>
                  </td>
                  <td className="py-5">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
                      >
                        {initialsOf(job.hiring_manager?.name)}
                      </span>
                      <span className="text-sm text-[#475569]">
                        {job.hiring_manager?.name ?? "Unassigned"}
                      </span>
                    </span>
                  </td>
                  <td className="py-5 text-sm text-[#475569]">{formatDate(job.deadline)}</td>
                  <td className="py-5">
                    {job.deleted_at ? (
                      <span className="inline-flex h-7 items-center rounded-full bg-[#FDECEC] px-3 text-xs font-medium text-[#C0392B]">
                        Deleted
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
                          isClosingSoon(job)
                            ? "bg-[#FFF2CC] text-[#8A6D1B]"
                            : STATUS_STYLE[job.status],
                        )}
                      >
                        {isClosingSoon(job) ? "Closing soon" : STATUS_LABEL[job.status]}
                      </span>
                    )}
                  </td>
                  <td className="py-5 pr-6">
                    <RoleActionsMenu
                      job={job}
                      onAction={(action) => setDialog({ action, job })}
                      onStateAction={(action) => setConfirming({ action, job })}
                    />
                  </td>
                </tr>
              ))}

              {loadStatus === "idle" && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    Sign in as HR personnel to see your roles.{" "}
                    <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
                      Sign in
                    </Link>
                    .
                  </td>
                </tr>
              )}

              {loadStatus === "loading" && jobs.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    Loading roles…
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

              {loadStatus === "ready" && jobs.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                    No roles here yet.{" "}
                    <Link href="/jobs/create" className="font-semibold text-[#156374]">
                      Create one
                    </Link>
                    .
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F6] px-6 py-4">
          <p className="text-sm text-[#64748B]">
            Showing {jobs.length} of {data?.pagination.total ?? 0} roles
          </p>
        </div>
      </section>

      {confirming && (
        <ConfirmDialog
          open
          title={confirmCopy(confirming.action, confirming.job).title}
          description={confirmCopy(confirming.action, confirming.job).body}
          confirmLabel={confirmCopy(confirming.action, confirming.job).confirmLabel}
          tone={confirmCopy(confirming.action, confirming.job).tone}
          onConfirm={runStateAction}
          onClose={() => setConfirming(null)}
        />
      )}

      <RoleActionDialog
        action={dialog?.action ?? null}
        role={
          dialog
            ? {
                id: String(dialog.job.id),
                title: dialog.job.title,
                department: dialog.job.department,
                employmentType: dialog.job.employment_type ?? "—",
                location: dialog.job.location ?? "—",
                workplace: dialog.job.workplace ?? "—",
                applicants: dialog.job.applicants_count ?? 0,
                newApplicants: dialog.job.new_applicants_count ?? 0,
                hiringLead: dialog.job.hiring_manager?.name ?? "Unassigned",
                hiringLeadInitials: initialsOf(dialog.job.hiring_manager?.name),
                deadline: formatDate(dialog.job.deadline),
                status: dialog.job.status === "open" ? "Open" : "Closing soon",
              }
            : null
        }
        onClose={() => setDialog(null)}
      />
    </div>
  );
}
