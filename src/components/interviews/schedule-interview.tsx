"use client";

import { Suspense, useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { errorMessage, fieldErrors } from "@/lib/api";
import { DateInput } from "@/components/ui/date-input";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/features/auth/auth-context";
import { createInterview, getInterviewMeta } from "@/features/interviews/interviews-api";
import { useApiResource } from "@/features/use-api-resource";

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]";

function Field({ id, label, children }: { id?: string; label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm text-[#092A31]">
        {label}
      </label>
      {children}
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-[#092A31]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "flex size-4.5 shrink-0 items-center justify-center rounded transition-colors",
          checked ? "bg-[#156374] text-white" : "border border-[#CBD5E1] bg-white",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3.5} />}
      </span>
      {label}
    </label>
  );
}

function ScheduleForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { token } = useAuth();
  const toast = useToast();

  // Arriving from an applicant's profile preselects them.
  const applicantParam = searchParams.get("applicant");

  const loadMeta = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getInterviewMeta(token);
  }, [token]);

  const meta = useApiResource(token ? loadMeta : null, "We could not load the options.");
  const candidates = meta.data?.candidates ?? [];
  const panel = meta.data?.panel ?? [];

  const preselected = applicantParam
    ? candidates.find((c) => String(c.id) === applicantParam)
    : undefined;

  const [form, setForm] = useState({
    candidate: "",
    kind: "",
    date: "",
    time: "10:00",
    duration: "30",
    timezone: "",
    locationType: "",
    meetingLink: "",
    message: "",
    emailInvite: true,
    remind: true,
  });
  const [panelIds, setPanelIds] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set =
    <K extends keyof typeof form>(key: K) =>
    (value: (typeof form)[K]) =>
      setForm((current) => ({ ...current, [key]: value }));

  // The link's applicant wins until someone picks a different one.
  const candidateName = form.candidate || preselected?.name || "";
  const candidateId = candidates.find((c) => c.name === candidateName)?.id;
  const candidateRole = candidates.find((c) => c.id === candidateId)?.role;

  const kind = form.kind || meta.data?.kinds[0] || "";
  const timezone = form.timezone || meta.data?.timezones[0] || "";
  const locationType = form.locationType || meta.data?.location_types[0] || "";

  const togglePanel = (id: number) =>
    setPanelIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );

  const submit = async () => {
    if (!token) {
      const message = "Your session has expired. Sign in again to schedule.";
      setFormError(message);
      toast.error("Not signed in", message);
      return;
    }

    if (!candidateId) {
      setFormError("Choose the applicant this interview is for.");
      return;
    }
    if (!form.date) {
      setFormError("Pick a date for the interview.");
      return;
    }

    setSaving(true);
    setFormError("");
    setErrors({});

    try {
      const created = await createInterview(token, {
        hr_job_application_id: candidateId,
        kind,
        scheduled_at: `${form.date} ${form.time || "10:00"}:00`,
        duration_minutes: Number(form.duration) || 30,
        timezone,
        location_type: locationType,
        meeting_link: form.meetingLink.trim() || null,
        panel: panelIds,
        message: form.message.trim() || null,
        email_invite: form.emailInvite,
        send_reminder: form.remind,
      });

      toast.success(
        "Interview scheduled",
        `${created.applicant?.full_name ?? "The candidate"} is booked for ${kind.toLowerCase()}.`,
      );
      router.push(`/interviews/${created.id}`);
    } catch (error) {
      const byField = fieldErrors(error);
      setErrors(byField);
      const message =
        Object.keys(byField).length > 0
          ? "Please correct the highlighted fields."
          : errorMessage(error, "We could not schedule this interview.");
      setFormError(message);
      toast.error("Could not schedule interview", message);
      setSaving(false);
    }
  };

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
        Schedule interview
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        Bring the right people together for the next conversation.
      </p>

      {meta.status === "idle" && (
        <p className="mt-6 text-sm text-[#64748B]">
          Sign in as HR personnel to schedule an interview.{" "}
          <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
            Sign in
          </Link>
          .
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Candidate &amp; interview
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              {preselected
                ? `Preselected from ${preselected.name}'s profile.`
                : "Who you are meeting and what kind of conversation it is."}
            </p>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="candidate" label="Candidate *">
                <SelectDropdown
                  id="candidate"
                  options={candidates.map((c) => c.name)}
                  value={candidateName}
                  onChange={set("candidate")}
                  placeholder={
                    meta.status === "loading" ? "Loading candidates…" : "Select a candidate"
                  }
                  triggerClassName="h-13 border-0 bg-[#F7F9FA]"
                />
                {candidateRole && (
                  <p className="mt-1.5 text-sm text-[#64748B]">Applying for {candidateRole}</p>
                )}
              </Field>

              <Field id="kind" label="Interview type *">
                <SelectDropdown
                  id="kind"
                  options={meta.data?.kinds ?? []}
                  value={kind}
                  onChange={set("kind")}
                  triggerClassName="h-13 border-0 bg-[#F7F9FA]"
                />
              </Field>

              <div>
                <p className="mb-1.5 text-sm text-[#092A31]">Panel</p>
                <div className="flex flex-col gap-3 rounded-xl bg-[#F7F9FA] p-4">
                  {panel.length === 0 && (
                    <p className="text-sm text-[#94A3B8]">No staff available to pick from.</p>
                  )}
                  {panel.map((person) => (
                    <CheckRow
                      key={person.id}
                      label={`${person.name}${person.jobTitle ? ` · ${person.jobTitle}` : ""}`}
                      checked={panelIds.includes(person.id)}
                      onChange={() => togglePanel(person.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Date, time &amp; location
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="date" label="Interview date *">
                  <DateInput
                    id="date"
                    value={form.date}
                    onChange={set("date")}
                    className="h-13 border-0 bg-[#F7F9FA]"
                  />
                </Field>
                <Field id="time" label="Start time *">
                  <input
                    id="time"
                    type="time"
                    value={form.time}
                    onChange={(e) => set("time")(e.target.value)}
                    className={CONTROL}
                  />
                </Field>
                <Field id="duration" label="Duration (minutes) *">
                  <SelectDropdown
                    id="duration"
                    options={(meta.data?.durations ?? [30]).map(String)}
                    value={form.duration}
                    onChange={set("duration")}
                    triggerClassName="h-13 border-0 bg-[#F7F9FA]"
                  />
                </Field>
                <Field id="timezone" label="Timezone">
                  <SelectDropdown
                    id="timezone"
                    options={meta.data?.timezones ?? []}
                    value={timezone}
                    onChange={set("timezone")}
                    triggerClassName="h-13 border-0 bg-[#F7F9FA]"
                  />
                </Field>
              </div>

              <Field id="location-type" label="Location type">
                <SelectDropdown
                  id="location-type"
                  options={meta.data?.location_types ?? []}
                  value={locationType}
                  onChange={set("locationType")}
                  triggerClassName="h-13 border-0 bg-[#F7F9FA]"
                />
              </Field>

              <Field id="meeting-link" label="Meeting link">
                <input
                  id="meeting-link"
                  value={form.meetingLink}
                  onChange={(e) => set("meetingLink")(e.target.value)}
                  placeholder="meet.google.com/…"
                  className={CONTROL}
                />
              </Field>
            </div>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Invitation &amp; notifications
            </h2>

            <div className="mt-6">
              <label htmlFor="message" className="mb-1.5 block text-sm text-[#092A31]">
                Message to candidate
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => set("message")(e.target.value)}
                placeholder="A short note that goes out with the invitation."
                className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              <CheckRow
                label="Email calendar invitation to candidate and panel"
                checked={form.emailInvite}
                onChange={set("emailInvite")}
              />
              <CheckRow
                label="Send a reminder 24 hours before the interview"
                checked={form.remind}
                onChange={set("remind")}
              />
            </div>

            <p className="mt-4 text-xs text-[#94A3B8]">
              These preferences are saved with the interview. Sending is not wired up yet.
            </p>
          </section>
        </div>

        <div className="flex min-w-0 flex-col gap-5 xl:sticky xl:top-6">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Summary</h2>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              {[
                ["Candidate", candidateName || "Not chosen"],
                ["Role", candidateRole ?? "—"],
                ["Type", kind || "—"],
                ["When", form.date ? `${form.date} at ${form.time}` : "Not chosen"],
                ["Duration", `${form.duration} minutes`],
                ["Where", locationType || "—"],
                [
                  "Panel",
                  panelIds.length
                    ? panel
                        .filter((p) => panelIds.includes(p.id))
                        .map((p) => p.name)
                        .join(", ")
                    : "Nobody yet",
                ],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-3">
                  <span className="shrink-0 text-[#64748B]">{label}</span>
                  <span className="truncate text-right font-semibold text-[#092A31]">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {formError && (
              <p role="alert" className="mt-5 text-sm font-medium text-[#C0392B]">
                {formError}
                {Object.keys(errors).length > 0 && (
                  <span className="mt-1 block font-normal">
                    {Object.entries(errors)
                      .map(([field, message]) => `${field}: ${message}`)
                      .join(" · ")}
                  </span>
                )}
              </p>
            )}

            <button
              type="button"
              disabled={saving || meta.status === "idle"}
              onClick={() => void submit()}
              className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
            >
              {saving ? "Scheduling…" : "Schedule interview"}
            </button>

            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
              Scheduling moves the applicant into the Interview stage.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function ScheduleInterview() {
  // useSearchParams needs a boundary; the page is otherwise a static shell.
  return (
    <Suspense
      fallback={<div className="px-4 py-8 text-sm text-[#64748B] lg:px-8">Loading…</div>}
    >
      <ScheduleForm />
    </Suspense>
  );
}
