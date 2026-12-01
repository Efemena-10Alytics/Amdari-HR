"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ABOUT,
  EDUCATION,
  EVALUATION,
  EXPERIENCE,
  NOTES,
  PROFILE_TABS,
  RESUME,
  SKILLS,
  type Applicant,
} from "./data";
import type { HrApplication } from "@/features/jobs/types";
import { StageModal } from "./stage-modal";
import { Avatar, StagePill } from "./ui";

type Tab = (typeof PROFILE_TABS)[number];

function AboutCard({ applicant }: { applicant: Applicant }) {
  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        About {applicant.name.split(" ")[0]}
      </h2>

      <p className="mt-4 text-sm leading-relaxed text-[#475569]">{ABOUT.join(" ")}</p>

      <h3 className="mt-6 font-semibold text-[#092A31]">Experience</h3>
      <div className="mt-4 flex flex-col gap-5">
        {EXPERIENCE.map((entry) => (
          <div key={entry.title} className="min-w-0">
            <p className="font-semibold text-[#092A31]">{entry.title}</p>
            <p className="mt-0.5 text-sm text-[#64748B]">{entry.meta}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{entry.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ResumeCard() {
  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Resume preview</h2>
      <p className="mt-1 text-sm text-[#64748B]">{RESUME.file}</p>

      <div className="mt-5 rounded-xl border border-[#E6EDEF] bg-[#FBFCFD] p-6">
        <p className="font-clash-display text-xl font-semibold text-[#092A31]">{RESUME.name}</p>
        <p className="mt-2 text-sm text-[#475569]">{RESUME.headline}</p>

        <hr className="my-4 border-[#E6EDEF]" />

        <p className="text-xs tracking-wide text-[#64748B] uppercase">Profile</p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{RESUME.profile}</p>

        <p className="mt-5 text-xs tracking-wide text-[#64748B] uppercase">Selected projects</p>
        <ul className="mt-2 flex flex-col gap-1">
          {RESUME.projects.map((project) => (
            <li key={project} className="text-sm text-[#475569]">
              {project}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs tracking-wide text-[#64748B] uppercase">Education</p>
        <p className="mt-2 text-sm text-[#475569]">{RESUME.education}</p>

        <p className="mt-5 text-xs text-[#94A3B8]">{RESUME.footer}</p>
      </div>
    </section>
  );
}

function NotesCard() {
  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Notes &amp; activity</h2>

      <div className="mt-5 flex items-center gap-3">
        <Avatar initials={NOTES.initials} />
        <div className="min-w-0">
          <p className="font-semibold text-[#092A31]">{NOTES.author}</p>
          <p className="text-sm text-[#64748B]">{NOTES.meta}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#475569]">{NOTES.body}</p>

      <hr className="my-5 border-[#EEF2F6]" />

      <div className="flex flex-col gap-1">
        {NOTES.activity.map((line) => (
          <p key={line} className="text-sm text-[#64748B]">
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}

function EvaluationCard() {
  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Hiring evaluation
      </h2>

      <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#FFF2CC] px-3 text-xs font-medium text-[#8A6D1B]">
        {EVALUATION.status}
      </span>

      <div className="mt-4 flex flex-col gap-1">
        {EVALUATION.lines.map((line) => (
          <p key={line} className="text-base text-[#092A31]">
            {line}
          </p>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#64748B]">{EVALUATION.nextStep}</p>

      <Link
        href="/interviews/schedule"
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
  const showResume = tab === "Overview" || tab === "Resume";
  const showNotes = tab === "Overview" || tab === "Notes & activity";
  const showEvaluation = tab === "Evaluation";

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
          {showAbout && <AboutCard applicant={applicant} />}
          {showResume && <ResumeCard />}
          {showNotes && <NotesCard />}
          {showEvaluation && <EvaluationCard />}
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Contact details
            </h2>

            <div className="mt-5">
              <Avatar initials={applicant.initials} size="lg" />
            </div>

            <p className="mt-4 font-semibold break-words text-[#092A31]">{applicant.email}</p>
            <div className="mt-3 flex flex-col gap-1 text-sm leading-relaxed text-[#475569]">
              <span>{applicant.phone}</span>
              <span>{applicant.location}</span>
              <span className="break-words">{applicant.linkedin}</span>
            </div>

            <hr className="my-5 border-[#EEF2F6]" />

            <p className="text-sm text-[#64748B]">{applicant.availability}</p>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Skills &amp; education
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex h-7 items-center rounded-full bg-[#EEF3F4] px-3 text-xs font-medium text-[#0C3640]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <p className="mt-5 text-base text-[#092A31]">{EDUCATION.degree}</p>
            <p className="text-base text-[#092A31]">{EDUCATION.school}</p>
            <p className="mt-4 text-sm text-[#64748B]">{EDUCATION.experience}</p>
          </section>

          {!showEvaluation && <EvaluationCard />}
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
