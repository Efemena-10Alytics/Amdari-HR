"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bold,
  Check,
  ChevronDown,
  Info,
  Italic,
  Link2,
  List,
  Underline,
} from "lucide-react";
import {
  DEADLINES,
  DEPARTMENTS,
  EMPLOYMENT_TYPES,
  HIRING_LEADS,
  LOCATIONS,
  RECRUITERS,
  REQUIREMENT_LEVELS,
  ROLE_ABOUT,
  ROLE_REQUIREMENTS,
  ROLE_RESPONSIBILITIES,
  WORK_ARRANGEMENTS,
  type Role,
} from "./data";

function Field({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm text-[#092A31]">
        {label}
      </label>
      {children}
    </div>
  );
}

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
    <input
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
    />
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
        onChange={(event) => onChange(event.target.value)}
        className="h-13 w-full appearance-none rounded-xl bg-[#F7F9FA] pr-10 pl-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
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

/** Static formatting bar above each description editor. */
function Toolbar() {
  return (
    <div className="flex items-center gap-1 border-b border-[#E6EDEF] px-3 py-2 text-[#475569]">
      {[Bold, Italic, Underline].map((Icon, index) => (
        <button
          key={index}
          type="button"
          className="flex size-7 items-center justify-center rounded hover:bg-[#F1F5F6]"
        >
          <Icon className="size-3.5" aria-hidden />
        </button>
      ))}
      <span className="mx-1 h-5 w-px bg-[#E6EDEF]" aria-hidden />
      {[List, Link2].map((Icon, index) => (
        <button
          key={index}
          type="button"
          className="flex size-7 items-center justify-center rounded hover:bg-[#F1F5F6]"
        >
          <Icon className="size-3.5" aria-hidden />
        </button>
      ))}
    </div>
  );
}

function Editor({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-sm text-[#092A31]">{label}</p>
      <div className="overflow-hidden rounded-xl border border-[#E6EDEF]">
        <Toolbar />
        <textarea
          aria-label={label}
          value={value}
          rows={rows}
          onChange={(event) => onChange(event.target.value)}
          className="w-full resize-y bg-white px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none"
        />
      </div>
    </div>
  );
}

export function EditRole({ role }: { role: Role }) {
  const [form, setForm] = useState({
    title: role.title,
    department: "Design & Engineering",
    employmentType: role.employmentType,
    workArrangement: "Remote",
    location: "Anywhere",
    about: ROLE_ABOUT,
    responsibilities: ROLE_RESPONSIBILITIES.map((line) => `• ${line}`).join("\n"),
    requirements: ROLE_REQUIREMENTS.map((line) => `• ${line}`).join("\n"),
    hiringLead: HIRING_LEADS[0],
    recruiter: RECRUITERS[0],
    deadline: DEADLINES[0],
    personalDetails: REQUIREMENT_LEVELS[0],
    cv: REQUIREMENT_LEVELS[0],
    portfolio: REQUIREMENT_LEVELS[0],
  });

  const set =
    <K extends keyof typeof form>(key: K) =>
    (value: (typeof form)[K]) =>
      setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="min-w-0 px-4 pb-10 lg:px-8">
      <div className="pt-8">
        <Link
          href={`/open-roles/${role.id}`}
          className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Edit role</h1>
        <span className="inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
          {role.status}
        </span>
      </div>
      <p className="mt-2 text-base text-[#64748B]">
        {role.title} · Update the details of this open role.
      </p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Basics */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Role basics
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="job-title" label="Job title *">
                <TextInput id="job-title" value={form.title} onChange={set("title")} />
              </Field>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="department" label="Department *">
                  <SelectInput
                    id="department"
                    options={DEPARTMENTS}
                    value={form.department}
                    onChange={set("department")}
                  />
                </Field>
                <Field id="employment-type" label="Employment type *">
                  <SelectInput
                    id="employment-type"
                    options={EMPLOYMENT_TYPES}
                    value={form.employmentType}
                    onChange={set("employmentType")}
                  />
                </Field>
                <Field id="work-arrangement" label="Work arrangement *">
                  <SelectInput
                    id="work-arrangement"
                    options={WORK_ARRANGEMENTS}
                    value={form.workArrangement}
                    onChange={set("workArrangement")}
                  />
                </Field>
                <Field id="location" label="Location *">
                  <SelectInput
                    id="location"
                    options={LOCATIONS}
                    value={form.location}
                    onChange={set("location")}
                  />
                </Field>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Role description
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Help candidates understand the opportunity and what success looks like.
            </p>

            <div className="mt-6 flex flex-col gap-5">
              <Editor
                label="About this role *"
                value={form.about}
                onChange={set("about")}
                rows={3}
              />
              <Editor
                label="Responsibilities *"
                value={form.responsibilities}
                onChange={set("responsibilities")}
                rows={5}
              />
              <Editor
                label="Requirements *"
                value={form.requirements}
                onChange={set("requirements")}
                rows={4}
              />
            </div>
          </section>

          {/* Application requirements */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Application requirements
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Choose what candidates submit with their application.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Field id="personal-details" label="Personal details *">
                <SelectInput
                  id="personal-details"
                  options={REQUIREMENT_LEVELS}
                  value={form.personalDetails}
                  onChange={set("personalDetails")}
                />
              </Field>
              <Field id="cv" label="CV / résumé *">
                <SelectInput
                  id="cv"
                  options={REQUIREMENT_LEVELS}
                  value={form.cv}
                  onChange={set("cv")}
                />
              </Field>
              <Field id="portfolio" label="Portfolio / work sample *">
                <SelectInput
                  id="portfolio"
                  options={REQUIREMENT_LEVELS}
                  value={form.portfolio}
                  onChange={set("portfolio")}
                />
              </Field>
            </div>
          </section>
        </div>

        {/* Right rail */}
        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Hiring settings
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="hiring-lead" label="Hiring lead *">
                <SelectInput
                  id="hiring-lead"
                  options={HIRING_LEADS}
                  value={form.hiringLead}
                  onChange={set("hiringLead")}
                />
              </Field>
              <Field id="recruiter" label="Recruiter *">
                <SelectInput
                  id="recruiter"
                  options={RECRUITERS}
                  value={form.recruiter}
                  onChange={set("recruiter")}
                />
              </Field>
              <Field id="deadline" label="Application deadline *">
                <SelectInput
                  id="deadline"
                  options={DEADLINES}
                  value={form.deadline}
                  onChange={set("deadline")}
                />
              </Field>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
              Applications remain open until the deadline unless you close the role earlier.
            </p>
          </section>

          <div className="flex items-start gap-3 rounded-2xl bg-[#EEF3F4] p-5">
            <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">Editing an open role</p>
              <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                Saving updates the published role details. The {role.applicants} existing
                applicants and their pipeline stages are preserved.
              </p>
            </div>
          </div>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Before you save
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {[
                "Check the role details and requirements.",
                "Confirm the hiring lead and deadline.",
                "Review changes before updating the role.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
                  <span className="text-sm text-[#475569]">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#94A3B8]">* Required fields</p>
          </section>
        </div>
      </div>

      <div className="app-card mt-5 flex flex-wrap items-center justify-between gap-3 p-6">
        <p className="text-sm text-[#64748B]">Your changes will apply when you save.</p>
        <div className="flex items-center gap-3">
          <Link
            href={`/open-roles/${role.id}`}
            className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea]"
          >
            Cancel
          </Link>
          <button
            type="button"
            className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
