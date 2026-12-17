import type { Applicant, Stage } from "@/components/applicants/data";
import type { Role } from "@/components/open-roles/data";
import type { ApplicationStage, HrApplication, HrJob } from "./types";

/**
 * Bridges the API's payloads onto the prop shapes the screens were built
 * against, so the detail views keep working unchanged while their data now
 * comes from the server.
 */

export function initialsOf(name: string | null | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "—";
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function isClosingSoon(job: HrJob): boolean {
  if (job.status !== "open" || !job.deadline) return false;
  const deadline = new Date(job.deadline).getTime();
  const now = Date.now();
  return deadline >= now && deadline <= now + 7 * 24 * 60 * 60 * 1000;
}

export function toRole(job: HrJob): Role {
  return {
    id: String(job.id),
    title: job.title,
    department: job.department,
    employmentType: job.employment_type ?? "—",
    location: job.location ?? job.workplace ?? "—",
    workplace: job.workplace ?? "—",
    applicants: job.applicants_count ?? 0,
    newApplicants: job.new_applicants_count ?? 0,
    hiringLead: job.hiring_manager?.name ?? "Unassigned",
    hiringLeadInitials: initialsOf(job.hiring_manager?.name),
    deadline: formatDate(job.deadline),
    status: isClosingSoon(job) ? "Closing soon" : "Open",
  };
}

const STAGE_LABEL: Record<ApplicationStage, Stage> = {
  new: "New",
  screening: "Screening",
  interview: "Interview",
  offer_sent: "Offer sent",
  hired: "Hired",
  not_proceeding: "Not proceeding",
};

export function toApplicant(application: HrApplication): Applicant {
  return {
    id: String(application.id),
    name: application.full_name,
    initials: application.initials,
    headline: application.years_experience
      ? `${application.years_experience} years experience`
      : (application.job?.title ?? "Applicant"),
    location: application.location ?? "—",
    appliedFor: application.job?.title ?? "—",
    department: application.job?.department ?? "—",
    employmentType: application.job?.employment_type ?? "—",
    workplace: application.job?.workplace ?? "—",
    stage: STAGE_LABEL[application.stage],
    applied: formatDate(application.applied_at),
    source: application.source,
    email: application.email,
    phone: application.phone ?? "—",
    linkedin: application.linkedin_url ?? "—",
    availability: application.availability_start
      ? `Available ${application.availability_start}`
      : "Availability not stated",
    managedBy: application.reviewed_by?.name ?? "Unassigned",
  };
}

/** The UI shows labels; the API stores snake_case stages. */
const STAGE_VALUE: Record<Stage, ApplicationStage> = {
  New: "new",
  Screening: "screening",
  Interview: "interview",
  "Offer sent": "offer_sent",
  Hired: "hired",
  "Not proceeding": "not_proceeding",
};

export { STAGE_LABEL, STAGE_VALUE };
