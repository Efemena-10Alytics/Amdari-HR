"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { errorMessage, fieldErrors } from "@/lib/api";
import { DateInput } from "@/components/ui/date-input";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/features/auth/auth-context";
import {
  cancelInterview,
  submitScorecard,
  updateInterview,
} from "@/features/interviews/interviews-api";
import type { Interview } from "@/features/interviews/types";

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]";

const RECOMMENDATIONS = ["Strong hire", "Hire", "No decision", "Do not hire"];

function moment(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
      });
}

/** Shared frame: back link, heading, the form, and the context rail. */
function Shell({
  interview,
  title,
  subtitle,
  children,
}: {
  interview: Interview;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href={`/interviews/${interview.id}`}
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to interview
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">{title}</h1>
      <p className="mt-2 text-base text-[#64748B]">{subtitle}</p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <section className="app-card min-w-0 p-6">{children}</section>

        <aside className="app-card h-fit p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Context</h2>

          <p className="mt-5 font-semibold text-[#092A31]">
            {interview.applicant?.full_name ?? "Unknown applicant"}
          </p>
          <div className="mt-3 flex flex-col gap-1 text-sm leading-relaxed text-[#475569]">
            <span>{interview.job?.title ?? "—"}</span>
            <span>{interview.kind}</span>
            <span>{moment(interview.scheduled_at)}</span>
            <span>
              {interview.duration_minutes} minutes
              {interview.timezone ? ` · ${interview.timezone}` : ""}
            </span>
            <span>{interview.location_type ?? "Location not set"}</span>
          </div>

          <hr className="my-5 border-[#EEF2F6]" />

          <p className="text-sm text-[#64748B]">
            Panel:{" "}
            {interview.panel.length > 0
              ? interview.panel.map((p) => p.name).join(", ")
              : "nobody assigned"}
          </p>
        </aside>
      </div>
    </div>
  );
}

function Problem({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-5 text-sm font-medium text-[#C0392B]">
      {message}
    </p>
  );
}

/* ------------------------------------------------------------------ Cancel */

export function CancelInterview({
  interview,
  onDone,
}: {
  interview: Interview;
  onDone: () => void;
}) {
  const router = useRouter();
  const { token } = useAuth();
  const toast = useToast();

  const already = interview.status === "cancelled";
  const [reason, setReason] = useState(interview.cancel_reason ?? "");
  const [notify, setNotify] = useState(true);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");

  const submit = async () => {
    if (!token) {
      setProblem("Your session has expired. Sign in again.");
      return;
    }
    if (!reason.trim()) {
      setProblem("Give a reason so the record explains itself later.");
      return;
    }

    setSaving(true);
    setProblem("");

    try {
      await cancelInterview(token, interview.id, {
        cancel_reason: reason.trim(),
        notify_candidate: notify,
      });
      onDone();
      toast.success(
        "Interview cancelled",
        `${interview.applicant?.full_name ?? "The candidate"} is no longer booked.`,
      );
      router.push("/interviews");
    } catch (error) {
      const message = errorMessage(error, "We could not cancel this interview.");
      setProblem(message);
      toast.error("Could not cancel interview", message);
      setSaving(false);
    }
  };

  return (
    <Shell
      interview={interview}
      title="Cancel interview"
      subtitle="Call off the conversation and say why."
    >
      {already ? (
        <div className="rounded-xl bg-[#FDEFEF] p-4">
          <p className="text-sm font-semibold text-[#092A31]">Already cancelled</p>
          <p className="mt-0.5 text-sm text-[#475569]">
            {interview.cancel_reason} · {moment(interview.cancelled_at)}
          </p>
        </div>
      ) : (
        <>
          <label htmlFor="reason" className="mb-1.5 block text-sm text-[#092A31]">
            Reason *
          </label>
          <input
            id="reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Panel unavailable, candidate withdrew…"
            className={CONTROL}
          />

          <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-[#092A31]">
            <input
              type="checkbox"
              checked={notify}
              onChange={(event) => setNotify(event.target.checked)}
              className="size-4.5 accent-[#156374]"
            />
            Let the candidate know
          </label>
          <p className="mt-2 text-xs text-[#94A3B8]">
            The preference is recorded; sending is not wired up yet.
          </p>

          <Problem message={problem} />

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <Link
              href={`/interviews/${interview.id}`}
              className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea]"
            >
              Keep it
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={() => void submit()}
              className="inline-flex h-12 items-center rounded-xl bg-[#C0392B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#a53224] disabled:opacity-60"
            >
              {saving ? "Cancelling…" : "Cancel interview"}
            </button>
          </div>
        </>
      )}
    </Shell>
  );
}

/* -------------------------------------------------------------- Reschedule */

export function RescheduleInterview({
  interview,
  onDone,
}: {
  interview: Interview;
  onDone: () => void;
}) {
  const router = useRouter();
  const { token } = useAuth();
  const toast = useToast();

  const current = interview.scheduled_at ? new Date(interview.scheduled_at) : null;
  const pad = (n: number) => String(n).padStart(2, "0");

  const [date, setDate] = useState(
    current ? `${current.getFullYear()}-${pad(current.getMonth() + 1)}-${pad(current.getDate())}` : "",
  );
  const [time, setTime] = useState(
    current ? `${pad(current.getHours())}:${pad(current.getMinutes())}` : "10:00",
  );
  const [duration, setDuration] = useState(String(interview.duration_minutes));
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");

  const submit = async () => {
    if (!token) {
      setProblem("Your session has expired. Sign in again.");
      return;
    }
    if (!date) {
      setProblem("Pick a new date.");
      return;
    }

    setSaving(true);
    setProblem("");

    try {
      await updateInterview(token, interview.id, {
        scheduled_at: `${date} ${time || "10:00"}:00`,
        duration_minutes: Number(duration) || interview.duration_minutes,
      });
      onDone();
      toast.success("Interview moved", "The candidate needs to confirm the new slot.");
      router.push(`/interviews/${interview.id}`);
    } catch (error) {
      const byField = fieldErrors(error);
      const message =
        Object.keys(byField).length > 0
          ? Object.entries(byField).map(([f, m]) => `${f}: ${m}`).join(" · ")
          : errorMessage(error, "We could not move this interview.");
      setProblem(message);
      toast.error("Could not reschedule", message);
      setSaving(false);
    }
  };

  return (
    <Shell
      interview={interview}
      title="Reschedule interview"
      subtitle="Move it to a slot that works for everyone."
    >
      <div className="rounded-xl bg-[#EEF3F4] p-4">
        <p className="text-sm text-[#475569]">
          Currently <span className="font-semibold text-[#092A31]">{moment(interview.scheduled_at)}</span>
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="new-date" className="mb-1.5 block text-sm text-[#092A31]">
            New date *
          </label>
          <DateInput
            id="new-date"
            value={date}
            onChange={setDate}
            className="h-13 border-0 bg-[#F7F9FA]"
          />
        </div>
        <div>
          <label htmlFor="new-time" className="mb-1.5 block text-sm text-[#092A31]">
            New start time *
          </label>
          <input
            id="new-time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className={CONTROL}
          />
        </div>
        <div>
          <label htmlFor="new-duration" className="mb-1.5 block text-sm text-[#092A31]">
            Duration (minutes)
          </label>
          <SelectDropdown
            id="new-duration"
            options={["15", "30", "45", "60", "90"]}
            value={duration}
            onChange={setDuration}
            triggerClassName="h-13 border-0 bg-[#F7F9FA]"
          />
        </div>
      </div>

      <p className="mt-4 text-xs text-[#94A3B8]">
        Moving an interview sets it back to Awaiting reply, and the old slot is kept on the
        record.
      </p>

      <Problem message={problem} />

      <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
        <Link
          href={`/interviews/${interview.id}`}
          className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea]"
        >
          Cancel
        </Link>
        <button
          type="button"
          disabled={saving}
          onClick={() => void submit()}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
        >
          {saving ? "Moving…" : "Move interview"}
        </button>
      </div>
    </Shell>
  );
}

/* --------------------------------------------------------------- Scorecard */

export function InterviewScorecard({
  interview,
  onDone,
}: {
  interview: Interview;
  onDone: () => void;
}) {
  const router = useRouter();
  const { token } = useAuth();
  const toast = useToast();

  const [recommendation, setRecommendation] = useState(
    interview.scorecard?.recommendation ?? RECOMMENDATIONS[0],
  );
  const [summary, setSummary] = useState(interview.scorecard?.summary ?? "");
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");

  const submit = async () => {
    if (!token) {
      setProblem("Your session has expired. Sign in again.");
      return;
    }
    if (!summary.trim()) {
      setProblem("Add a short summary of how the interview went.");
      return;
    }

    setSaving(true);
    setProblem("");

    try {
      await submitScorecard(token, interview.id, {
        recommendation,
        scorecard_summary: summary.trim(),
      });
      onDone();
      toast.success("Scorecard submitted", "The interview is marked completed.");
      router.push(`/interviews/${interview.id}`);
    } catch (error) {
      const byField = fieldErrors(error);
      const message =
        Object.keys(byField).length > 0
          ? Object.entries(byField).map(([f, m]) => `${f}: ${m}`).join(" · ")
          : errorMessage(error, "We could not save this scorecard.");
      setProblem(message);
      toast.error("Could not submit scorecard", message);
      setSaving(false);
    }
  };

  return (
    <Shell
      interview={interview}
      title="Interview scorecard"
      subtitle="Record what the panel made of the conversation."
    >
      {interview.has_scorecard && (
        <div className="mb-6 rounded-xl bg-[#ECFBF1] p-4">
          <p className="text-sm font-semibold text-[#092A31]">Feedback already submitted</p>
          <p className="mt-0.5 text-sm text-[#475569]">
            {interview.scorecard?.submitted_by
              ? `By ${interview.scorecard.submitted_by} · `
              : ""}
            {moment(interview.scorecard?.submitted_at ?? null)}. Saving again replaces it.
          </p>
        </div>
      )}

      <p className="mb-1.5 text-sm text-[#092A31]">Recommendation *</p>
      <div className="flex flex-wrap gap-2">
        {RECOMMENDATIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setRecommendation(option)}
            aria-pressed={recommendation === option}
            className={cn(
              "inline-flex h-11 items-center rounded-xl px-4 text-sm font-medium transition-colors",
              recommendation === option
                ? "bg-[#156374] text-white"
                : "bg-[#EEF3F4] text-[#0C3640] hover:bg-[#e3eaec]",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <label htmlFor="summary" className="mt-6 mb-1.5 block text-sm text-[#092A31]">
        Summary *
      </label>
      <textarea
        id="summary"
        rows={8}
        value={summary}
        onChange={(event) => setSummary(event.target.value)}
        placeholder="What stood out, what to probe next, and why."
        className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
      />

      <p className="mt-3 text-xs text-[#94A3B8]">
        Submitting marks the interview completed.
      </p>

      <Problem message={problem} />

      <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
        <Link
          href={`/interviews/${interview.id}`}
          className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea]"
        >
          Cancel
        </Link>
        <button
          type="button"
          disabled={saving}
          onClick={() => void submit()}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
        >
          {saving ? "Submitting…" : "Submit scorecard"}
        </button>
      </div>
    </Shell>
  );
}
