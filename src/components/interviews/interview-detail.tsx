"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  ClipboardCheck,
  Clock,
  Link2,
  Users,
  Video,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Interview, InterviewStatus } from "@/features/interviews/types";

const STATUS_STYLE: Record<InterviewStatus, string> = {
  scheduled: "bg-[#DCF5E4] text-[#1F7A4A]",
  awaiting_reply: "bg-[#FFF2CC] text-[#8A6D1B]",
  completed: "bg-[#E8EFF1] text-[#0C3640]",
  cancelled: "bg-[#FDECEC] text-[#C0392B]",
};

function moment(value: string | null, withTime = true): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-[#64748B]" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-[#64748B]">{label}</p>
        <div className="mt-0.5 text-sm font-semibold break-words text-[#092A31]">{value}</div>
      </div>
    </div>
  );
}

export function InterviewDetail({ interview }: { interview: Interview }) {
  const isCancelled = interview.status === "cancelled";

  const timeRange = (() => {
    if (!interview.scheduled_at) return "—";
    const start = new Date(interview.scheduled_at);
    const end = interview.ends_at ? new Date(interview.ends_at) : null;
    const fmt = (d: Date) =>
      d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return end ? `${fmt(start)}–${fmt(end)}` : fmt(start);
  })();

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/interviews"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to interviews
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            {interview.applicant?.full_name ?? "Interview"}
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            {interview.job?.title ?? "—"} · {interview.kind}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isCancelled && (
            <>
              <Link
                href={`/interviews/${interview.id}/reschedule`}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
              >
                <CalendarDays className="size-4" aria-hidden />
                Reschedule
              </Link>
              <Link
                href={`/interviews/${interview.id}/cancel`}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FDECEC] px-5 text-sm font-semibold text-[#C0392B] transition-colors hover:bg-[#fbdede]"
              >
                <X className="size-4" aria-hidden />
                Cancel
              </Link>
              <Link
                href={`/interviews/${interview.id}/scorecard`}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
              >
                <ClipboardCheck className="size-4" aria-hidden />
                {interview.has_scorecard ? "Edit scorecard" : "Add scorecard"}
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span
          className={cn(
            "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
            STATUS_STYLE[interview.status],
          )}
        >
          {interview.status_label}
        </span>
        {interview.applicant && (
          <Link
            href={`/applicants/${interview.applicant.id}`}
            className="text-sm font-semibold text-[#156374] hover:underline"
          >
            View applicant profile →
          </Link>
        )}
      </div>

      {isCancelled && (
        <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#FDEFEF] p-4">
          <X className="mt-0.5 size-4 shrink-0 text-[#C0392B]" aria-hidden />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#092A31]">Interview cancelled</p>
            <p className="mt-0.5 text-sm text-[#475569]">
              {interview.cancel_reason}
              {interview.cancelled_at ? ` · ${moment(interview.cancelled_at)}` : ""}
            </p>
          </div>
        </div>
      )}

      {interview.rescheduled_from && !isCancelled && (
        <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#FFF8E6] p-4">
          <CalendarDays className="mt-0.5 size-4 shrink-0 text-[#8A6D1B]" aria-hidden />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#092A31]">This interview was moved</p>
            <p className="mt-0.5 text-sm text-[#475569]">
              Previously {moment(interview.rescheduled_from)}.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              When &amp; where
            </h2>

            <div className="mt-5 flex flex-col gap-4">
              <Row
                icon={<CalendarDays className="size-4" />}
                label="Date"
                value={moment(interview.scheduled_at, false)}
              />
              <Row
                icon={<Clock className="size-4" />}
                label="Time"
                value={`${timeRange}${interview.timezone ? ` ${interview.timezone}` : ""} · ${interview.duration_minutes} minutes`}
              />
              <Row
                icon={<Video className="size-4" />}
                label="Location"
                value={interview.location_type ?? "Not set"}
              />
              {interview.meeting_link && (
                <Row
                  icon={<Link2 className="size-4" />}
                  label="Meeting link"
                  value={
                    <a
                      href={
                        interview.meeting_link.startsWith("http")
                          ? interview.meeting_link
                          : `https://${interview.meeting_link}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#156374] hover:underline"
                    >
                      {interview.meeting_link}
                    </a>
                  }
                />
              )}
              <Row
                icon={<Users className="size-4" />}
                label="Panel"
                value={
                  interview.panel.length > 0
                    ? interview.panel.map((p) => p.name).join(", ")
                    : "Nobody assigned"
                }
              />
            </div>
          </section>

          {interview.message && (
            <section className="app-card p-6">
              <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
                Message to candidate
              </h2>
              <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-[#475569]">
                {interview.message}
              </p>
            </section>
          )}

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Scorecard
            </h2>

            {interview.has_scorecard && interview.scorecard ? (
              <>
                <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
                  {interview.scorecard.recommendation}
                </span>
                <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-[#475569]">
                  {interview.scorecard.summary}
                </p>
                <p className="mt-4 text-sm text-[#64748B]">
                  Submitted
                  {interview.scorecard.submitted_by
                    ? ` by ${interview.scorecard.submitted_by}`
                    : ""}
                  {interview.scorecard.submitted_at
                    ? ` · ${moment(interview.scorecard.submitted_at)}`
                    : ""}
                </p>
              </>
            ) : (
              <p className="mt-4 text-sm text-[#94A3B8]">
                No feedback yet.
                {!isCancelled && (
                  <>
                    {" "}
                    <Link
                      href={`/interviews/${interview.id}/scorecard`}
                      className="font-semibold text-[#156374]"
                    >
                      Add a scorecard
                    </Link>
                    .
                  </>
                )}
              </p>
            )}
          </section>
        </div>

        <aside className="app-card h-fit p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Candidate</h2>

          {interview.applicant ? (
            <>
              <div className="mt-5 flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-sm font-semibold text-[#156374]"
                >
                  {interview.applicant.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#092A31]">
                    {interview.applicant.full_name}
                  </p>
                  <p className="truncate text-sm text-[#64748B]">{interview.applicant.email}</p>
                </div>
              </div>

              <hr className="my-5 border-[#EEF2F6]" />

              <p className="text-sm text-[#64748B]">
                Applying for {interview.job?.title ?? "—"}
                {interview.job?.department ? ` · ${interview.job.department}` : ""}
              </p>

              <Link
                href={`/applicants/${interview.applicant.id}`}
                className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
              >
                Open applicant profile
              </Link>
            </>
          ) : (
            <p className="mt-4 text-sm text-[#94A3B8]">
              The applicant for this interview has been removed.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
