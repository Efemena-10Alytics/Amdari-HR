"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { Banner, CheckRow, ContextCard, SelectRow } from "@/components/hiring-team/ui";
import { RECOMMENDATIONS, type Interview } from "./data";

function Shell({
  title,
  subtitle,
  children,
  context,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  context: React.ReactNode;
}) {
  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/interviews"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to interviews
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">{title}</h1>
      <p className="mt-2 text-base text-[#64748B]">{subtitle}</p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.6fr)]">
        {children}
        {context}
      </div>
    </div>
  );
}

function Panel({
  heading,
  caption,
  children,
  backHref,
  backLabel,
}: {
  heading: string;
  caption: string;
  children: React.ReactNode;
  backHref: string;
  backLabel: string;
}) {
  return (
    <section className="app-card relative min-w-0 p-6">
      <Link
        href="/interviews"
        aria-label="Close"
        className="absolute top-6 right-6 text-[#64748B] transition-opacity hover:opacity-70"
      >
        <X className="size-5" aria-hidden />
      </Link>

      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">{heading}</h2>
      <p className="mt-1 text-sm text-[#64748B]">{caption}</p>

      {children}

      <hr className="my-5 border-[#EEF2F6]" />

      <div className="flex items-center justify-between gap-3">
        <Link
          href="/interviews"
          className="text-sm font-medium text-[#64748B] transition-opacity hover:opacity-80"
        >
          Close
        </Link>
        <Link
          href={backHref}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          {backLabel}
        </Link>
      </div>
    </section>
  );
}

export function CancelInterview({ interview }: { interview: Interview }) {
  const [reason, setReason] = useState("Panel availability changed");
  const [message, setMessage] = useState(
    `Hi ${interview.candidate.split(" ")[0]}, we're sorry that we need to cancel this interview due to a panel scheduling change. We'll contact you separately to arrange another conversation.`,
  );
  const [emailCandidate, setEmailCandidate] = useState(true);
  const [notifyPanel, setNotifyPanel] = useState(true);

  return (
    <Shell
      title="Cancel interview"
      subtitle={`${interview.candidate} · ${interview.role}`}
      context={
        <ContextCard
          heading={`${interview.candidate} · ${interview.role}`}
          lines={[
            `${interview.kind} · 19 Oct 2026`,
            `${interview.time} WAT · Google Meet`,
            "Panel: Emem and Zainab Akinfenwa",
            "Interview status: Cancelled",
            "Application stage: Interview",
          ]}
        />
      }
    >
      <Panel
        heading="Interview cancelled"
        caption="The calendar event and attendee notifications are updated."
        backHref="/interviews"
        backLabel="Back to interviews"
      >
        <div className="mt-5">
          <Banner tone="amber" title="Only this interview has been cancelled">
            {interview.candidate.split(" ")[0]}&apos;s application remains in Interview. The
            candidate record and hiring feedback are retained.
          </Banner>
        </div>

        <div className="mt-5">
          <label htmlFor="reason" className="mb-1.5 block text-sm text-[#092A31]">
            Cancellation reason
          </label>
          <input
            id="reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
          />
        </div>

        <div className="mt-5">
          <label htmlFor="message" className="mb-1.5 block text-sm text-[#092A31]">
            Message to candidate
          </label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
          />
        </div>

        <div className="mt-5 flex flex-col gap-3.5">
          <CheckRow
            label="Send cancellation email to candidate"
            checked={emailCandidate}
            onChange={setEmailCandidate}
          />
          <CheckRow
            label="Notify all panel members and remove calendar event"
            checked={notifyPanel}
            onChange={setNotifyPanel}
          />
        </div>

        <div className="mt-5">
          <Banner tone="green" title="Cancellation confirmed">
            Candidate and panel notified. Calendar invitation removed; no replacement interview
            scheduled.
          </Banner>
        </div>

        <p className="mt-5 text-sm text-[#64748B]">
          Confirmed by Zainab Akinfenwa · 19 Oct 2026, 09:50 WAT
        </p>
      </Panel>
    </Shell>
  );
}

export function RescheduleInterview({ interview }: { interview: Interview }) {
  const [date, setDate] = useState("Tuesday, 20 Oct 2026");
  const [time, setTime] = useState("11:00–11:45");
  const [timezone, setTimezone] = useState("West Africa Time — Africa/Lagos (UTC+1)");
  const [message, setMessage] = useState(
    `Hi ${interview.candidate.split(" ")[0]}, your technical interview has moved to Tuesday, 20 October at 11:00 WAT. The duration and meeting link are unchanged. Thank you for your flexibility.`,
  );
  const [notify, setNotify] = useState(true);

  return (
    <Shell
      title="Reschedule interview"
      subtitle={`${interview.candidate} · ${interview.role}`}
      context={
        <ContextCard
          heading={`${interview.candidate} · ${interview.role}`}
          lines={[
            `${interview.kind} · ${interview.duration}`,
            "Panel: Emem and Zainab Akinfenwa",
            "Google Meet",
            interview.meetingLink,
            "Confirmed: 20 Oct, 11:00–11:45 WAT",
          ]}
        />
      }
    >
      <Panel
        heading="Interview rescheduled"
        caption="Your updated time and attendee notifications are saved."
        backHref={`/interviews/${interview.id}`}
        backLabel="Back to interview"
      >
        <p className="mt-5 text-sm text-[#64748B]">
          Previous time: Monday, 19 Oct 2026 · {interview.time} WAT
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="new-date" className="mb-1.5 block text-sm text-[#092A31]">
              New date
            </label>
            <input
              id="new-date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="new-time" className="mb-1.5 block text-sm text-[#092A31]">
              New time
            </label>
            <input
              id="new-time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="timezone" className="mb-1.5 block text-sm text-[#092A31]">
            Timezone
          </label>
          <input
            id="timezone"
            value={timezone}
            onChange={(event) => setTimezone(event.target.value)}
            className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
          />
        </div>

        <div className="mt-5">
          <label htmlFor="notify-message" className="mb-1.5 block text-sm text-[#092A31]">
            Notification message
          </label>
          <textarea
            id="notify-message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
          />
        </div>

        <div className="mt-5">
          <CheckRow
            label="Updated invitations sent to candidate and panel"
            checked={notify}
            onChange={setNotify}
          />
        </div>

        <div className="mt-5">
          <Banner tone="green" title="New time confirmed">
            20 Oct 2026 · 11:00–11:45 WAT. Previous calendar event replaced; all attendees
            notified.
          </Banner>
        </div>
      </Panel>
    </Shell>
  );
}

export function InterviewScorecard({ interview }: { interview: Interview }) {
  const [recommendation, setRecommendation] = useState("Strong hire");
  const [summary, setSummary] = useState(
    "Strong React foundation and excellent communication. Recommend advancing to the final team conversation. Probe accessibility testing experience and discuss ownership of a production feature.",
  );

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/interviews"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to interviews
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">
        Interview scorecard
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        {interview.candidate} · {interview.role} · {interview.kind} · 19 Oct 2026
      </p>

      <div className="mt-6">
        <Banner tone="green" title="Feedback submitted">
          Your scorecard is visible to the hiring team. Submitted by Zainab Akinfenwa at 11:35
          WAT.
        </Banner>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.6fr)]">
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Overall recommendation
          </h2>

          <div className="mt-5">
            <SelectRow
              id="recommendation"
              label="Recommendation"
              options={RECOMMENDATIONS}
              value={recommendation}
              onChange={setRecommendation}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="summary" className="mb-1.5 block text-sm text-[#092A31]">
              Summary &amp; next steps
            </label>
            <textarea
              id="summary"
              rows={4}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
            />
          </div>

          <p className="mt-5 text-sm text-[#64748B]">
            Evidence-based assessment · No sensitive personal information included
          </p>
        </section>

        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Candidate &amp; interview
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
              >
                {interview.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">{interview.candidate}</p>
                <p className="truncate text-sm text-[#64748B]">{interview.role}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">
              19 Oct 2026 · {interview.time} WAT {interview.kind} · Video call · Panel: Emem,
              Zainab Akinfenwa
            </p>

            <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
              Submitted
            </span>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Your evaluation
            </h2>

            <p className="mt-5 font-clash-display text-5xl font-semibold text-[#092A31]">
              4.0 / 5
            </p>

            <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
              {recommendation}
            </span>

            <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
              4 criteria evaluated. Emem&apos;s scorecard is still pending.
            </p>
          </section>
        </div>
      </div>

      <hr className="mt-8 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p className="text-sm text-[#64748B]">✓ All changes saved · 19 Oct 2026</p>
        <Link
          href={`/interviews/${interview.id}`}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Back to interview
        </Link>
      </div>
    </div>
  );
}
