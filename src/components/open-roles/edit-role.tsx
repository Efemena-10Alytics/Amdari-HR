"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { errorMessage, fieldErrors } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import { listStaff, updateJob } from "@/features/jobs/hr-jobs-api";
import { useApiResource } from "@/features/use-api-resource";
import type { HrJob } from "@/features/jobs/types";
import {
  ArrowLeft,
  Check,
  Info,
} from "lucide-react";
import {
  DEPARTMENTS,
  EMPLOYMENT_TYPES,
  LOCATIONS,
  RECRUITERS,
  REQUIREMENT_LEVELS,
  ROLE_ABOUT,
  WORK_ARRANGEMENTS,
  type Role,
} from "./data";
import { DateInput } from "@/components/ui/date-input";
import { RichTextEditor } from "@/components/ui/editor";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useToast } from "@/components/ui/toast";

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
    <SelectDropdown
      id={id}
      options={options}
      value={value}
      onChange={onChange}
      triggerClassName="h-13 border-0 bg-[#F7F9FA]"
    />
  );
}

function Editor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-sm text-[#092A31]">{label}</p>
      <RichTextEditor initialData={value} onChange={(_, editor) => onChange(editor.getData())} />
    </div>
  );
}

export function EditRole({
  role,
  job,
  onSaved,
}: {
  role: Role;
  job: HrJob;
  onSaved: () => void;
}) {
  const router = useRouter();
  const { token } = useAuth();
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const loadStaff = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return listStaff(token);
  }, [token]);

  const staffResource = useApiResource(token ? loadStaff : null);
  const staff = staffResource.data?.staff ?? [];
  const hiringLeadNames = staff.map((person) => person.name);

  // Seeded from the API row; the long-form copy falls back to the sample
  // sections until a role carries its own.
  const [form, setForm] = useState({
    title: job.title,
    department: job.department,
    employmentType: job.employment_type ?? "",
    workArrangement: job.workplace ?? "Remote",
    location: job.location ?? "",
    about: job.about_role ?? ROLE_ABOUT,
    hiringLead: job.hiring_manager?.name ?? "",
    recruiter: RECRUITERS[0],
    deadline: job.deadline ?? "",
    personalDetails: REQUIREMENT_LEVELS[0],
    cv: REQUIREMENT_LEVELS[0],
    portfolio: REQUIREMENT_LEVELS[0],
  });

  const set =
    <K extends keyof typeof form>(key: K) =>
    (value: (typeof form)[K]) =>
      setForm((current) => ({ ...current, [key]: value }));

  const save = async () => {
    if (!token) {
      const message = "Your session has expired. Sign in again to save.";
      setSaveError(message);
      toast.error("Not signed in", message);
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      await updateJob(token, job.id, {
        title: form.title.trim(),
        department: form.department,
        employment_type: form.employmentType || null,
        workplace: form.workArrangement || null,
        location: form.location.trim() || null,
        about_role: form.about.trim() || null,
        deadline: form.deadline || null,
        hiring_manager_id:
          staff.find((person) => person.name === form.hiringLead)?.id ?? null,
      });
      onSaved();
      toast.success("Changes saved", `${form.title.trim() || job.title} has been updated.`);
      router.push(`/open-roles/${job.id}`);
    } catch (error) {
      const byField = fieldErrors(error);
      const message =
        Object.keys(byField).length > 0
          ? Object.entries(byField).map(([f, m]) => `${f}: ${m}`).join(" · ")
          : errorMessage(error, "We could not save your changes.");
      setSaveError(message);
      toast.error("Could not save changes", message);
      setSaving(false);
    }
  };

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
                  options={hiringLeadNames}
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
                <DateInput
                  id="deadline"
                  value={form.deadline}
                  onChange={set("deadline")}
                  className="h-13 border-0 bg-[#F7F9FA]"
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
        {saveError ? (
          <p role="alert" className="text-sm font-medium text-[#C0392B]">
            {saveError}
          </p>
        ) : (
          <p className="text-sm text-[#64748B]">Your changes will apply when you save.</p>
        )}
        <div className="flex items-center gap-3">
          <Link
            href={`/open-roles/${role.id}`}
            className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea]"
          >
            Cancel
          </Link>
          <button
            type="button"
            disabled={saving}
            onClick={() => void save()}
            className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
