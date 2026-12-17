"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FileText, Film, Link2, Mail, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HrApplication, Upload } from "@/features/jobs/types";
import { AtsCard } from "./ats-card";
import { PROFILE_TABS, type Applicant } from "./data";
import { StageModal } from "./stage-modal";
import { Avatar, StagePill } from "./ui";

type Tab = (typeof PROFILE_TABS)[number];

function formatMoment(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

/** A heading plus the applicant's own words, hidden when they said nothing. */
function Answer({ label, value }: { label: string; value: string | null }) {
  if (!value || !value.trim()) return null;

  return (
    <div className="min-w-0">
      <p className="font-semibold text-[#092A31]">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-[#475569]">
        {value}
      </p>
    </div>
  );
}

function AboutCard({ application }: { application: HrApplication }) {
  const answers = [
    ["Relevant professional / technical experience", application.relevant_experience],
    ["Industry or role-specific experience", application.industry_experience],
    ["Familiarity with tech / EdTech", application.edtech_familiarity],
    ["Cover letter", application.cover_letter],
  ] as const;

  const given = answers.filter(([, value]) => value && value.trim());

  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        About {application.first_name}
      </h2>

      {given.length === 0 ? (
        <p className="mt-4 text-sm text-[#94A3B8]">
          {application.first_name} did not answer the open questions on the application.
        </p>
      ) : (
        <div className="mt-5 flex flex-col gap-5">
          {given.map(([label, value]) => (
            <Answer key={label} label={label} value={value} />
          ))}
        </div>
      )}
    </section>
  );
}

function UploadRow({
  icon,
  label,
  upload,
}: {
  icon: React.ReactNode;
  label: string;
  upload: Upload;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#EEF2F6] p-4">
      <span className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            upload ? "bg-[#E8EFF1] text-[#156374]" : "bg-[#F1F5F6] text-[#94A3B8]",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#092A31]">{label}</span>
          <span className="block truncate text-sm text-[#64748B]">
            {upload?.name ?? "Not provided"}
          </span>
        </span>
      </span>

      {upload?.url && (
        <a
          href={upload.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#E4EDEF] px-3 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
        >
          <Download className="size-4" aria-hidden />
          Open
        </a>
      )}
    </div>
  );
}

function AttachmentsCard({ application }: { application: HrApplication }) {
  const { cv, video, portfolio_file: portfolioFile } = application.uploads;

  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Attachments</h2>
      <p className="mt-1 text-sm text-[#64748B]">What {application.first_name} submitted.</p>

      <div className="mt-5 flex flex-col gap-3">
        <UploadRow icon={<FileText className="size-4" />} label="CV / resume" upload={cv} />
        <UploadRow icon={<Film className="size-4" />} label="Intro video" upload={video} />
        <UploadRow
          icon={<FileText className="size-4" />}
          label="Portfolio file"
          upload={portfolioFile}
        />

        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#EEF2F6] p-4">
          <span className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg",
                application.portfolio_link
                  ? "bg-[#E8EFF1] text-[#156374]"
                  : "bg-[#F1F5F6] text-[#94A3B8]",
              )}
            >
              <Link2 className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[#092A31]">Portfolio link</span>
              <span className="block truncate text-sm text-[#64748B]">
                {application.portfolio_link ?? "Not provided"}
              </span>
            </span>
          </span>

          {application.portfolio_link && (
            <a
              href={application.portfolio_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 shrink-0 items-center rounded-lg bg-[#E4EDEF] px-3 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
            >
              Visit
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function NotesCard({ application }: { application: HrApplication }) {
  // Assembled from the timestamps the row carries; there is no event log yet.
  const activity = [
    `${formatMoment(application.applied_at)} · Application received from ${application.source}`,
    application.uploads.cv
      ? `${formatMoment(application.applied_at)} · CV attached`
      : `${formatMoment(application.applied_at)} · No CV attached`,
    application.decided_at
      ? `${formatMoment(application.decided_at)} · Marked ${application.stage_label}${
          application.candidate_notified ? " and candidate notified" : ""
        }`
      : null,
  ].filter(Boolean) as string[];

  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Notes &amp; activity
      </h2>

      {application.internal_note ? (
        <>
          <div className="mt-5 flex items-center gap-3">
            <Avatar initials={initialsOf(application.reviewed_by?.name)} />
            <div className="min-w-0">
              <p className="font-semibold text-[#092A31]">
                {application.reviewed_by?.name ?? "Unassigned"}
              </p>
              <p className="text-sm text-[#64748B]">
                {formatMoment(application.updated_at)} · Internal note
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            {application.internal_note}
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm text-[#94A3B8]">
          No internal note yet. One is saved when you move this applicant to another stage.
        </p>
      )}

      {application.rejection_reason && (
        <p className="mt-4 rounded-xl bg-[#FDEFEF] p-4 text-sm text-[#C0392B]">
          <span className="font-semibold">Decision:</span> {application.rejection_reason}
        </p>
      )}

      <hr className="my-5 border-[#EEF2F6]" />

      <div className="flex flex-col gap-1">
        {activity.map((line) => (
          <p key={line} className="text-sm text-[#64748B]">
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}

function initialsOf(name: string | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "—";
}

/** Scoring has no table behind it yet, so this says so rather than inventing one. */
function EvaluationCard({ application }: { application: HrApplication }) {
  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Hiring evaluation
      </h2>

      <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#EEF3F4] px-3 text-xs font-medium text-[#0C3640]">
        {application.stage_label}
      </span>

      <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
        Scorecards are not available yet. For now the stage and the internal note carry the
        team&apos;s view of this applicant.
      </p>

      <Link
        href={`/interviews/schedule?applicant=${application.id}`}
        className="mt-5 inline-flex h-12 items-center rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
      >
        Schedule interview
      </Link>
    </section>
  );
}

export function ApplicantProfile({
  applicant,
  application,
  onChanged,
}: {
  applicant: Applicant;
  application: HrApplication;
  onChanged: () => void;
}) {
  const [tab, setTab] = useState<Tab>(PROFILE_TABS[0]);
  const [movingStage, setMovingStage] = useState(false);

  const showAbout = tab === "Overview";
  const showAttachments = tab === "Overview" || tab === "Resume";
  const showNotes = tab === "Overview" || tab === "Notes & activity";
  const showEvaluation = tab === "Evaluation";

  // Both arrived with a later migration, so an older API simply omits them
  // and the cards fall back to their empty states.
  const education = application.education ?? null;
  const skills = application.skills ?? [];
  const hasEducation = Boolean(education?.degree || education?.school || education?.year);

  const details = [
    ["Years of experience", application.years_experience],
    ["Available to start", application.availability_start],
    ["Open to fully remote", application.remote_available],
    ["Salary expectation", application.salary_expectation],
    ["NYSC status", application.nysc_status],
  ].filter(([, value]) => value) as [string, string][];

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/applicants"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to applicants
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            {applicant.name}
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            {applicant.appliedFor} · {applicant.department} · {applicant.employmentType} ·{" "}
            {applicant.workplace}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/applicants/${applicant.id}/email`}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Mail className="size-4" aria-hidden />
            Email applicant
          </Link>
          <Link
            href={`/applicants/${applicant.id}/decision`}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FDECEC] px-5 text-sm font-semibold text-[#C0392B] transition-colors hover:bg-[#fbdede]"
          >
            <X className="size-4" aria-hidden />
            Reject applicant
          </Link>
          <button
            type="button"
            onClick={() => setMovingStage(true)}
            className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Move stage
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StagePill stage={applicant.stage} />
        <p className="text-sm text-[#475569]">
          Applied {applicant.applied} · {applicant.source} · Managed by {applicant.managedBy}
        </p>
      </div>

      <nav className="mt-6 flex flex-wrap gap-8 border-b border-[#E2E8F0]">
        {PROFILE_TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            aria-current={tab === item ? "true" : undefined}
            className={cn(
              "-mb-px border-b-2 pb-3 text-sm transition-colors",
              tab === item
                ? "border-[#156374] font-semibold text-[#092A31]"
                : "border-transparent text-[#64748B] hover:text-[#092A31]",
            )}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {showAbout && <AboutCard application={application} />}
          {showAttachments && <AttachmentsCard application={application} />}
          {showNotes && <NotesCard application={application} />}
          {showEvaluation && <EvaluationCard application={application} />}
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <AtsCard applicant={applicant} application={application} onChanged={onChanged} />

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Contact details
            </h2>

            <div className="mt-5">
              <Avatar initials={application.initials} size="lg" />
            </div>

            <p className="mt-4 font-semibold break-words text-[#092A31]">{application.email}</p>
            <div className="mt-3 flex flex-col gap-1 text-sm leading-relaxed text-[#475569]">
              {application.phone && <span>{application.phone}</span>}
              {application.location && <span>{application.location}</span>}
              {application.linkedin_url && (
                <a
                  href={
                    application.linkedin_url.startsWith("http")
                      ? application.linkedin_url
                      : `https://${application.linkedin_url}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold break-words text-[#156374] hover:underline"
                >
                  {application.linkedin_url}
                </a>
              )}
            </div>

            {details.length > 0 && (
              <>
                <hr className="my-5 border-[#EEF2F6]" />
                <div className="flex flex-col gap-2.5">
                  {details.map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-3">
                      <span className="shrink-0 text-sm text-[#64748B]">{label}</span>
                      <span className="truncate text-sm font-semibold text-[#092A31]">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Skills &amp; education
            </h2>

            {skills.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex h-7 items-center rounded-full bg-[#EEF3F4] px-3 text-xs font-medium text-[#0C3640]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#94A3B8]">No skills listed.</p>
            )}

            {hasEducation ? (
              <>
                <p className="mt-5 text-base text-[#092A31]">{education?.degree}</p>
                <p className="text-base text-[#092A31]">
                  {[education?.school, education?.year].filter(Boolean).join(" · ")}
                </p>
              </>
            ) : (
              <p className="mt-5 text-sm text-[#94A3B8]">No education details provided.</p>
            )}

            {application.years_experience && (
              <p className="mt-4 text-sm text-[#64748B]">
                {application.years_experience} years of relevant experience
              </p>
            )}
          </section>

        </div>
      </div>

      <StageModal
        applicant={applicant}
        applicationId={application.id}
        open={movingStage}
        onClose={() => setMovingStage(false)}
        onSaved={onChanged}
      />
    </div>
  );
}
