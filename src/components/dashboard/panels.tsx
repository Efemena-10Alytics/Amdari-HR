"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  LineChart,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  Overview,
  OverviewApplicant,
  OverviewInterview,
  OverviewRole,
} from "@/features/overview/overview-api";

/* ------------------------------------------------------------- formatting */

function shortDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function clockTime(value: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

/** "2 hours ago", "3 days ago" — how recent an application is. */
function sinceLabel(value: string | null): string {
  if (!value) return "—";
  const then = new Date(value).getTime();
  if (Number.isNaN(then)) return value;

  const minutes = Math.max(0, Math.round((Date.now() - then) / 60000));
  if (minutes < 60) return minutes <= 1 ? "just now" : `${minutes} minutes ago`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "an hour ago" : `${hours} hours ago`;

  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

/** "+18.1%" against last month, or null when there is nothing to compare. */
function percentDelta(now: number, before: number): string | null {
  if (before === 0) return now > 0 ? "New this month" : null;
  const change = ((now - before) / before) * 100;
  const rounded = Math.round(change * 10) / 10;
  return `${rounded >= 0 ? "+" : ""}${rounded}%`;
}

const STAGE_TONE: Record<string, string> = {
  new: "#156374",
  screening: "#7FAEB6",
  interview: "#B6CFD4",
  offer_sent: "#FFE082",
  hired: "#1F7A4A",
  not_proceeding: "#E2E8F0",
};

const STAGE_PILL: Record<string, string> = {
  new: "bg-[#E8EFF1] text-[#0C3640]",
  screening: "bg-[#DDEBF2] text-[#1B5674]",
  interview: "bg-[#FFF2CC] text-[#8A6D1B]",
  offer_sent: "bg-[#DCF5E4] text-[#1F7A4A]",
  hired: "bg-[#156374] text-white",
  not_proceeding: "bg-[#FDECEC] text-[#C0392B]",
};

/* ----------------------------------------------------------------- shared */

function Panel({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("app-card min-w-0 p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-sm text-[#94A3B8]">{children}</p>;
}

/* ------------------------------------------------------------- stat cards */

const STAT_ICONS = {
  briefcase: BriefcaseBusiness,
  user: User,
  calendar: CalendarDays,
  chart: LineChart,
};

export function StatCards({ overview }: { overview: Overview }) {
  const { stats } = overview;

  const cards = [
    {
      label: "Open roles",
      value: stats.open_roles,
      delta:
        stats.open_roles_added_this_month > 0
          ? `+${stats.open_roles_added_this_month} this month`
          : "No new this month",
      icon: "briefcase" as const,
    },
    {
      label: "Total applications",
      value: stats.total_applications,
      delta:
        percentDelta(stats.applications_this_month, stats.applications_last_month) ??
        `${stats.applications_this_month} this month`,
      icon: "user" as const,
    },
    {
      label: "Interviews scheduled",
      value: stats.interviews_scheduled,
      delta: `${stats.interviews_this_month} this month`,
      icon: "calendar" as const,
    },
    {
      label: "Hires this month",
      value: stats.hires_this_month,
      delta:
        stats.hires > 0 ? `${stats.hires} all time` : `${stats.offers_sent} offers out`,
      icon: "chart" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = STAT_ICONS[card.icon];
        return (
          <div
            key={card.label}
            className="min-w-0 overflow-hidden rounded-2xl border border-[#EEF2F6] border-t-2 border-t-[#156374] bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm text-[#475569]">{card.label}</p>
              <Icon className="size-5 shrink-0 text-[#156374]" aria-hidden />
            </div>
            <p className="mt-2 font-clash-display text-4xl font-semibold text-[#092A31]">
              {card.value}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF3F4] px-1.5 py-0.5 text-xs font-medium text-[#0C3640]">
                <ArrowUpRight className="size-3" aria-hidden />
                {card.delta}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------- applications chart */

export function ApplicationOverview({ overview }: { overview: Overview }) {
  const series = overview.applications_by_day;
  const peak = Math.max(1, ...series.map((point) => point.count));
  const total = series.reduce((sum, point) => sum + point.count, 0);

  // Six evenly spaced labels, so the axis stays readable at any width.
  const tickEvery = Math.max(1, Math.floor(series.length / 6));

  return (
    <Panel title="Application overview">
      <p className="mt-1 text-sm text-[#64748B]">
        {total} application{total === 1 ? "" : "s"} in the last 30 days
      </p>

      {total === 0 ? (
        <Empty>No applications yet. They will appear here as they arrive.</Empty>
      ) : (
        <>
          <div className="mt-5 flex gap-3">
            <div className="flex h-45 flex-col justify-between py-1 text-xs text-[#94A3B8]">
              <span>{peak}</span>
              <span>{Math.round(peak / 2)}</span>
              <span>0</span>
            </div>

            <div className="flex h-45 flex-1 items-end gap-1" role="img" aria-label="Applications per day over the last 30 days">
              {series.map((point) => (
                <div
                  key={point.date}
                  title={`${point.count} on ${shortDate(point.date)}`}
                  className="group flex-1 rounded-t bg-[#E8EFF1] transition-colors hover:bg-[#B6CFD4]"
                  style={{
                    // A day with none still shows a sliver, so the axis reads
                    // as a continuous 30 days rather than gaps.
                    height: point.count === 0 ? "2px" : `${(point.count / peak) * 100}%`,
                    backgroundColor: point.count > 0 ? "#156374" : undefined,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-2 flex justify-between pl-9 text-xs text-[#94A3B8]">
            {series
              .filter((_, index) => index % tickEvery === 0)
              .map((point) => (
                <span key={point.date}>
                  {new Date(point.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              ))}
          </div>
        </>
      )}
    </Panel>
  );
}

/* --------------------------------------------------------------- pipeline */

export function HiringPipeline({ overview }: { overview: Overview }) {
  const stages = overview.pipeline;
  const total = stages.reduce((sum, stage) => sum + stage.count, 0);

  return (
    <Panel
      title="Hiring pipeline"
      action={
        <Link href="/applicants" className="text-sm font-semibold text-[#156374] hover:underline">
          View all
        </Link>
      }
    >
      {total === 0 ? (
        <Empty>Nobody in the pipeline yet.</Empty>
      ) : (
        <div className="mt-5 flex flex-col gap-4">
          {stages.map((stage) => (
            <Link
              key={stage.stage}
              href={`/applicants?stage=${stage.stage}`}
              className="min-w-0 transition-opacity hover:opacity-80"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-[#475569]">{stage.label}</span>
                <span className="text-sm font-semibold text-[#092A31]">{stage.count}</span>
              </div>
              <span
                aria-hidden
                className="mt-1.5 block h-2 rounded-full bg-[#F1F5F6]"
              >
                <span
                  className="block h-2 rounded-full"
                  style={{
                    width: `${total ? (stage.count / total) * 100 : 0}%`,
                    backgroundColor: STAGE_TONE[stage.stage] ?? "#B6CFD4",
                  }}
                />
              </span>
            </Link>
          ))}
        </div>
      )}
    </Panel>
  );
}

/* ------------------------------------------------------------- open roles */

function RoleRow({ role }: { role: OverviewRole }) {
  return (
    <tr className="border-b border-[#F4F7F8] last:border-b-0">
      <td className="py-4">
        <Link
          href={`/open-roles/${role.id}`}
          className="font-semibold text-[#092A31] hover:underline"
        >
          {role.title}
        </Link>
        <p className="mt-0.5 text-sm text-[#64748B]">
          {role.department}
          {role.employment_type ? ` · ${role.employment_type}` : ""}
        </p>
      </td>
      <td className="py-4 text-sm text-[#475569]">{role.location ?? "—"}</td>
      <td className="py-4 text-sm font-semibold text-[#156374]">{role.applicants_count}</td>
      <td className="py-4 text-sm text-[#475569]">{shortDate(role.deadline)}</td>
      <td className="py-4">
        <span
          className={cn(
            "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
            role.closing_soon
              ? "bg-[#FFF2CC] text-[#8A6D1B]"
              : "bg-[#DCF5E4] text-[#1F7A4A]",
          )}
        >
          {role.closing_soon ? "Closing soon" : "Open"}
        </span>
      </td>
    </tr>
  );
}

export function OpenRolesTable({ overview }: { overview: Overview }) {
  const roles = overview.open_roles;

  return (
    <Panel
      title="Open roles"
      action={
        <Link href="/open-roles" className="text-sm font-semibold text-[#156374] hover:underline">
          View all
        </Link>
      }
    >
      {roles.length === 0 ? (
        <Empty>
          No roles are open.{" "}
          <Link href="/jobs/create" className="font-semibold text-[#156374]">
            Create one
          </Link>
          .
        </Empty>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-150 border-collapse text-left">
            <thead>
              <tr className="border-b border-[#EEF2F6] text-xs tracking-wide text-[#94A3B8] uppercase">
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Location</th>
                <th className="pb-3 font-medium">Applicants</th>
                <th className="pb-3 font-medium">Deadline</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <RoleRow key={role.id} role={role} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

/* ------------------------------------------------------- recent applicants */

function ApplicantRow({ applicant }: { applicant: OverviewApplicant }) {
  return (
    <Link
      href={`/applicants/${applicant.id}`}
      className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F4F8F9]"
    >
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
      >
        {applicant.initials}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-[#092A31]">
          {applicant.full_name}
        </span>
        <span className="block truncate text-sm text-[#64748B]">
          {applicant.role ?? "—"} · {sinceLabel(applicant.applied_at)}
        </span>
      </span>
      <span
        className={cn(
          "inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs font-medium",
          STAGE_PILL[applicant.stage] ?? "bg-[#F1F5F6] text-[#64748B]",
        )}
      >
        {applicant.stage_label}
      </span>
    </Link>
  );
}

export function RecentApplicants({ overview }: { overview: Overview }) {
  const applicants = overview.recent_applicants;

  return (
    <Panel
      title="Recent applicants"
      action={
        <Link href="/applicants" className="text-sm font-semibold text-[#156374] hover:underline">
          View all
        </Link>
      }
    >
      {applicants.length === 0 ? (
        <Empty>No applications yet.</Empty>
      ) : (
        <div className="mt-4 flex flex-col gap-1">
          {applicants.map((applicant) => (
            <ApplicantRow key={applicant.id} applicant={applicant} />
          ))}
        </div>
      )}
    </Panel>
  );
}

/* ----------------------------------------------------- upcoming interviews */

function InterviewRow({ interview }: { interview: OverviewInterview }) {
  const panel = interview.panel.map((p) => p.name.split(" ")[0]).join(" · ");

  return (
    <Link
      href={`/interviews/${interview.id}`}
      className="block rounded-xl border border-[#EEF2F6] p-4 transition-colors hover:border-[#D3E0E4] hover:bg-[#FAFCFC]"
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="truncate font-semibold text-[#092A31]">
          {interview.candidate ?? "Unknown candidate"}
        </p>
        <p className="shrink-0 text-sm font-semibold text-[#156374]">
          {clockTime(interview.scheduled_at)}
          {interview.ends_at ? `–${clockTime(interview.ends_at)}` : ""}
        </p>
      </div>
      <p className="mt-0.5 truncate text-sm text-[#64748B]">{interview.role ?? "—"}</p>
      <p className="mt-1 truncate text-sm text-[#94A3B8]">
        {interview.kind}
        {panel ? ` · with ${panel}` : ""}
      </p>
      <p className="mt-1 text-xs text-[#94A3B8]">{shortDate(interview.scheduled_at)}</p>
    </Link>
  );
}

export function UpcomingInterviews({ overview }: { overview: Overview }) {
  const interviews = overview.upcoming_interviews;

  return (
    <Panel
      title="Upcoming interviews"
      className="h-fit"
      action={
        <Link href="/interviews" className="text-sm font-semibold text-[#156374] hover:underline">
          View all
        </Link>
      }
    >
      {interviews.length === 0 ? (
        <Empty>
          Nothing booked.{" "}
          <Link href="/interviews/schedule" className="font-semibold text-[#156374]">
            Schedule one
          </Link>
          .
        </Empty>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {interviews.map((interview) => (
            <InterviewRow key={interview.id} interview={interview} />
          ))}
        </div>
      )}
    </Panel>
  );
}
