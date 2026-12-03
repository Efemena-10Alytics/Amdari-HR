"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Plus, Search, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { MetricCard } from "@/components/metric-card";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useAuth } from "@/features/auth/auth-context";
import { getInterviewMeta, listInterviews } from "@/features/interviews/interviews-api";
import type { Interview, InterviewStatus } from "@/features/interviews/types";
import { useApiResource } from "@/features/use-api-resource";

const TABS = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
] as const;

const ALL_INTERVIEWERS = "All interviewers";
const ALL_STATUSES = "All statuses";

const STATUS_STYLE: Record<InterviewStatus, string> = {
  scheduled: "bg-[#DCF5E4] text-[#1F7A4A]",
  awaiting_reply: "bg-[#FFF2CC] text-[#8A6D1B]",
  completed: "bg-[#E8EFF1] text-[#0C3640]",
  cancelled: "bg-[#FDECEC] text-[#C0392B]",
};

/** "Monday, 19 Oct 2026" */
function dayLabel(value: string | null): string {
  if (!value) return "Unscheduled";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

function timeRange(interview: Interview): string {
  if (!interview.scheduled_at) return "—";
  const start = new Date(interview.scheduled_at);
  if (Number.isNaN(start.getTime())) return "—";

  const fmt = (d: Date) =>
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  const end = interview.ends_at ? new Date(interview.ends_at) : null;
  return end && !Number.isNaN(end.getTime())
    ? `${fmt(start)}–${fmt(end)}`
    : fmt(start);
}

/** Interviews grouped under the day they fall on, in time order. */
function groupByDay(interviews: Interview[]): [string, Interview[]][] {
  const groups = new Map<string, Interview[]>();

  for (const interview of interviews) {
    const key = dayLabel(interview.scheduled_at);
    groups.set(key, [...(groups.get(key) ?? []), interview]);
  }

  return [...groups.entries()];
}

function InterviewRow({ interview }: { interview: Interview }) {
  return (
    <Link
      href={`/interviews/${interview.id}`}
      className="flex flex-wrap items-center gap-4 rounded-xl border border-[#EEF2F6] p-4 transition-colors hover:border-[#D3E0E4] hover:bg-[#FAFCFC]"
    >
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
      >
        {interview.applicant?.initials ?? "—"}
      </span>

      <span className="min-w-45 flex-1">
        <span className="block font-semibold text-[#092A31]">
          {interview.applicant?.full_name ?? "Unknown applicant"}
        </span>
        <span className="block text-sm text-[#64748B]">
          {interview.job?.title ?? "—"} · {interview.kind}
        </span>
      </span>

      <span className="flex items-center gap-1.5 text-sm text-[#475569]">
        <Clock className="size-4 text-[#94A3B8]" aria-hidden />
        {timeRange(interview)}
      </span>

      <span className="flex items-center gap-1.5 text-sm text-[#475569]">
        <Video className="size-4 text-[#94A3B8]" aria-hidden />
        {interview.location_type ?? "—"}
      </span>

      <span className="min-w-0 text-sm text-[#64748B]">
        {interview.panel.length > 0
          ? `with ${interview.panel.map((p) => p.name.split(" ")[0]).join(" · ")}`
          : "No panel set"}
      </span>

      <span
        className={cn(
          "inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs font-medium",
          STATUS_STYLE[interview.status],
        )}
      >
        {interview.status_label}
      </span>
    </Link>
  );
}

export function InterviewsOverview() {
  const { token } = useAuth();
  const [tab, setTab] = useState<string>(TABS[0].key);
  const [search, setSearch] = useState("");
  const [interviewer, setInterviewer] = useState(ALL_INTERVIEWERS);
  const [status, setStatus] = useState(ALL_STATUSES);

  const loadMeta = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getInterviewMeta(token);
  }, [token]);

  const meta = useApiResource(token ? loadMeta : null);
  const panel = meta.data?.panel ?? [];
  const statuses = meta.data?.statuses ?? [];

  const interviewerId =
    interviewer === ALL_INTERVIEWERS
      ? undefined
      : panel.find((p) => p.name === interviewer)?.id;

  const statusValue =
    status === ALL_STATUSES ? undefined : statuses.find((s) => s.label === status)?.value;

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return listInterviews(token, {
      tab,
      interviewer: interviewerId,
      status: statusValue,
      search: search.trim() || undefined,
      per_page: 50,
    });
  }, [token, tab, interviewerId, statusValue, search]);

  const { status: loadStatus, data, error } = useApiResource(
    token ? load : null,
    "We could not load the schedule.",
  );

  const interviews = data?.interviews ?? [];
  const stats = data?.stats;
  const days = groupByDay(interviews);

  const tabCount = (key: string) => {
    if (!stats) return "–";
    if (key === "upcoming") return stats.upcoming;
    if (key === "completed") return stats.completed;
    return stats.cancelled;
  };

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Interviews</h1>
          <p className="mt-2 text-base text-[#64748B]">
            Keep every conversation on the calendar and every scorecard in.
          </p>
        </div>
        <Link
          href="/interviews/schedule"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          <Plus className="size-4" aria-hidden />
          Schedule interview
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Scheduled this month"
          value={String(stats?.this_month ?? 0)}
          chip="Not cancelled"
          period="This month"
          chipTone="tint"
        />
        <MetricCard
          label="This week"
          value={String(stats?.this_week ?? 0)}
          chip="Mon–Sun"
          period="This week"
          chipTone="tint"
        />
        <MetricCard
          label="Awaiting reply"
          value={String(stats?.awaiting_reply ?? 0)}
          chip="Invitations sent"
          period="All time"
          chipTone="tint"
        />
        <MetricCard
          label="Pending feedback"
          value={String(stats?.pending_feedback ?? 0)}
          chip="Scorecards due"
          period="Already held"
          chipTone="tint"
        />
      </div>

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
              placeholder="Search by candidate"
              aria-label="Search interviews by candidate"
              className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
            />
          </div>
          <div className="w-full sm:w-52">
            <SelectDropdown
              id="interviewer-filter"
              options={[ALL_INTERVIEWERS, ...panel.map((p) => p.name)]}
              value={interviewer}
              onChange={setInterviewer}
            />
          </div>
          <div className="w-full sm:w-44">
            <SelectDropdown
              id="status-filter"
              options={[ALL_STATUSES, ...statuses.map((s) => s.label)]}
              value={status}
              onChange={setStatus}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 px-6 pb-6">
          {loadStatus === "idle" && (
            <p className="py-10 text-center text-sm text-[#64748B]">
              Sign in as HR personnel to see the schedule.{" "}
              <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
                Sign in
              </Link>
              .
            </p>
          )}

          {loadStatus === "loading" && interviews.length === 0 && (
            <p className="py-10 text-center text-sm text-[#64748B]">Loading interviews…</p>
          )}

          {loadStatus === "error" && (
            <p className="py-10 text-center text-sm text-[#C0392B]">{error}</p>
          )}

          {loadStatus === "ready" && interviews.length === 0 && (
            <div className="py-10 text-center">
              <CalendarDays className="mx-auto size-6 text-[#CBD5E1]" aria-hidden />
              <p className="mt-3 text-sm text-[#64748B]">
                Nothing {tab === "upcoming" ? "coming up" : `under ${tab}`} yet.{" "}
                <Link href="/interviews/schedule" className="font-semibold text-[#156374]">
                  Schedule one
                </Link>
                .
              </p>
            </div>
          )}

          {days.map(([day, items]) => (
            <div key={day} className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">{day}</p>
              <div className="mt-3 flex flex-col gap-3">
                {items.map((interview) => (
                  <InterviewRow key={interview.id} interview={interview} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
