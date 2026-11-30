"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ChevronDown, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CANDIDATES,
  DURATIONS,
  INTERVIEW_TYPES,
  LOCATION_TYPES,
  PANELS,
  PANEL_AVAILABILITY,
  SCHEDULE_ROLES,
  TIMEZONES,
} from "./data";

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

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]";

function TextInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={CONTROL} />
  );
}

function SelectInput({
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
        onChange={(e) => onChange(e.target.value)}
        className={cn(CONTROL, "appearance-none pr-10")}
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

export function ScheduleInterview() {
  const [form, setForm] = useState({
    candidate: CANDIDATES[0],
    role: SCHEDULE_ROLES[0],
    type: INTERVIEW_TYPES[0],
    duration: DURATIONS[0],
    panel: PANELS[0],
    timezone: TIMEZONES[0],
    date: "Wednesday, 21 Oct 2026",
    startTime: "09:00",
    locationType: LOCATION_TYPES[0],
    endTime: "09:30 WAT",
    meetingLink: "meet.google.com/amd-adao-021",
    message:
      "Hi Adaora, we look forward to discussing your experience and the Data Analysis Associate opportunity. Please join using the Google Meet link. The conversation will take 30 minutes.",
    emailInvite: true,
    remind: true,
  });

  const set =
    <K extends keyof typeof form>(key: K) =>
    (value: (typeof form)[K]) =>
      setForm((current) => ({ ...current, [key]: value }));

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

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#ECFBF1] p-4">
        <Check className="mt-0.5 size-4 shrink-0 text-[#1F7A4A]" aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#092A31]">
            Interview scheduled for Adaora Okafor
          </p>
          <p className="mt-0.5 text-sm text-[#475569]">
            21 Oct 2026, 09:00–09:30 WAT. Calendar invitations sent to Adaora and Zainab
            Akinfenwa.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Candidate & interview */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Candidate &amp; interview
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">Scheduled details</p>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="candidate" label="Candidate *">
                <SelectInput
                  id="candidate"
                  options={CANDIDATES}
                  value={form.candidate}
                  onChange={set("candidate")}
                />
              </Field>
              <Field id="role" label="Role *">
                <SelectInput
                  id="role"
                  options={SCHEDULE_ROLES}
                  value={form.role}
                  onChange={set("role")}
                />
              </Field>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="type" label="Interview type *">
                  <TextInput id="type" value={form.type} onChange={set("type")} />
                </Field>
                <Field id="duration" label="Duration *">
                  <TextInput id="duration" value={form.duration} onChange={set("duration")} />
                </Field>
              </div>

              <Field id="panel" label="Panel *">
                <SelectInput
                  id="panel"
                  options={PANELS}
                  value={form.panel}
                  onChange={set("panel")}
                />
              </Field>
            </div>
          </section>

          {/* Date, time & location */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Date, time &amp; location
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="timezone" label="Timezone *">
                <SelectInput
                  id="timezone"
                  options={TIMEZONES}
                  value={form.timezone}
                  onChange={set("timezone")}
                />
              </Field>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="date" label="Interview date *">
                  <TextInput id="date" value={form.date} onChange={set("date")} />
                </Field>
                <Field id="start-time" label="Start time *">
                  <TextInput
                    id="start-time"
                    value={form.startTime}
                    onChange={set("startTime")}
                  />
                </Field>
                <Field id="location-type" label="Location type *">
                  <TextInput
                    id="location-type"
                    value={form.locationType}
                    onChange={set("locationType")}
                  />
                </Field>
                <Field id="end-time" label="End time">
                  <TextInput id="end-time" value={form.endTime} onChange={set("endTime")} />
                </Field>
              </div>

              <Field id="meeting-link" label="Meeting link">
                <TextInput
                  id="meeting-link"
                  value={form.meetingLink}
                  onChange={set("meetingLink")}
                />
              </Field>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#ECFBF1] p-4">
              <Check className="mt-0.5 size-4 shrink-0 text-[#1F7A4A]" aria-hidden />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#092A31]">No panel conflicts</p>
                <p className="mt-0.5 text-sm text-[#475569]">
                  Zainab is available 09:00–10:00 WAT; Adaora confirmed availability by email.
                </p>
              </div>
            </div>
          </section>

          {/* Invitation */}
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
          </section>
        </div>

        {/* Right rail */}
        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Interview summary
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
              >
                AO
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">Adaora Okafor</p>
                <p className="truncate text-sm text-[#64748B]">Data Analysis Associate</p>
              </div>
            </div>

            <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
              Scheduled
            </span>

            <p className="mt-5 font-semibold text-[#092A31]">Wednesday, 21 October</p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              09:00–09:30 WAT Screening conversation · Google Meet
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Stage: Screening · Host: Zainab Akinfenwa
            </p>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Panel availability
            </h2>
            <p className="mt-4 text-sm text-[#64748B]">Wednesday, 21 Oct · WAT</p>

            <div className="mt-4 flex flex-col gap-3">
              {PANEL_AVAILABILITY.map((slot) =>
                slot.state === "Selected" ? (
                  <div key={slot.slot} className="flex items-start gap-3 rounded-xl bg-[#EEF3F4] p-4">
                    <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#092A31]">
                        {slot.slot} · {slot.state}
                      </p>
                      <p className="mt-0.5 text-sm text-[#475569]">{slot.note}</p>
                    </div>
                  </div>
                ) : (
                  <p key={slot.slot} className="text-sm text-[#475569]">
                    {slot.slot} · {slot.state}
                  </p>
                ),
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
              Availability checked before invitations were sent.
            </p>
          </section>
        </div>
      </div>

      <hr className="mt-8 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p className="text-sm text-[#64748B]">✓ All changes saved · 19 Oct 2026</p>
        <Link
          href="/interviews"
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Back to interviews
        </Link>
      </div>
    </div>
  );
}
