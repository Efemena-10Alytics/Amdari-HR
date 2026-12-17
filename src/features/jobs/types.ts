/** Shapes returned by the API's /hr/manage/jobs and /hr/manage/applications. */

export type JobStatus = "draft" | "open" | "closed" | "archived";

export type ApplicationStage =
  | "new"
  | "screening"
  | "interview"
  | "offer_sent"
  | "hired"
  | "not_proceeding";

export type JobSection = {
  heading: string;
  bullets: string[];
};

export type HrJob = {
  id: number;
  slug: string;
  title: string;
  detail_title: string;
  department: string;
  employment_type: string | null;
  workplace: string | null;
  location: string | null;
  experience_level: string | null;
  years_experience: string | null;
  openings: number;
  work_days: string | null;
  work_time: string | null;
  show_salary: boolean;
  /** Absent entirely unless the role publishes its band. */
  salary?: { min: string | null; max: string | null; currency: string | null };
  about_role: string | null;
  sections: JobSection[];
  deadline: string | null;
  status: JobStatus;
  is_accepting_applications: boolean;
  application_settings: {
    require_cv: boolean;
    require_portfolio_link: boolean;
    ask_cover_letter: boolean;
  };
  hiring_manager?: { id: number; name: string; email: string } | null;
  applicants_count?: number;
  new_applicants_count?: number;
  /** Set while the role is deleted but still recoverable. */
  deleted_at: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type JobStats = {
  open: number;
  drafts: number;
  closed: number;
  archived: number;
  deleted: number;
  closing_soon: number;
};

export type Pagination = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  has_more_pages: boolean;
};

export type JobListResponse = {
  jobs: HrJob[];
  stats: JobStats;
  pagination: Pagination;
};

export type JobMeta = {
  statuses: { value: JobStatus; label: string }[];
  stages: { value: ApplicationStage; label: string }[];
  departments: string[];
};

/** A colleague who can be assigned as a role's hiring manager. */
export type StaffMember = {
  id: number;
  name: string;
  email: string;
  jobTitle: string | null;
  staff: string[];
};

export type StaffListResponse = {
  staff: StaffMember[];
  roles: { value: string; label: string }[];
};

export type Upload = { name: string | null; url: string | null } | null;

/**
 * Result of screening a CV against the role. The API does not produce this
 * yet, so the card treats a missing `ats` as "not screened" rather than as
 * a zero score, and every detail inside is optional too: a provider that
 * returns only a number still renders.
 */
export type AtsScore = {
  /** 0-100. */
  score: number;
  /** The provider's own verdict. Null means it gave none, so we judge by score. */
  recommended?: boolean | null;
  /** Shown in the warning, e.g. "CVMatchly". Omitted leaves generic wording. */
  provider?: string | null;
  matched_count?: number | null;
  missing_count?: number | null;
  experience_score?: number | null;
  matched_keywords?: string[] | null;
  missing_keywords?: string[] | null;
  screened_at?: string | null;
};

export type HrApplication = {
  id: number;
  job?: {
    id: number;
    slug: string;
    title: string;
    department: string;
    employment_type: string | null;
    workplace: string | null;
  };
  first_name: string;
  last_name: string;
  full_name: string;
  initials: string;
  email: string;
  phone: string | null;
  location: string | null;
  linkedin_url: string | null;
  years_experience: string | null;
  availability_start: string | null;
  remote_available: string | null;
  salary_expectation: string | null;
  nysc_status: string | null;
  relevant_experience: string | null;
  relevant_skills: string | null;
  industry_experience: string | null;
  edtech_familiarity: string | null;
  cover_letter: string | null;
  /** Absent from an API older than the education migration. */
  education?: { degree: string | null; school: string | null; year: string | null } | null;
  /** `relevant_skills` split on commas. Absent on an older API. */
  skills?: string[] | null;
  portfolio_link: string | null;
  uploads: { cv: Upload; video: Upload; portfolio_file: Upload };
  source: string;
  stage: ApplicationStage;
  stage_label: string;
  internal_note: string | null;
  rejection_reason: string | null;
  candidate_notified: boolean;
  decided_at: string | null;
  reviewed_by?: { id: number; name: string } | null;
  /** Absent until CV screening is wired up on the API. */
  ats?: AtsScore | null;
  applied_at: string | null;
  updated_at: string | null;
};

export type ApplicationStats = {
  total: number;
  new: number;
  screening: number;
  interview: number;
  offer_sent: number;
  hired: number;
  not_proceeding: number;
};

export type ApplicationListResponse = {
  applications: HrApplication[];
  stats: ApplicationStats;
  pagination: Pagination;
};

/** What the create/edit form sends. Every field is optional on a PATCH. */
export type JobPayload = {
  title?: string;
  department?: string;
  employment_type?: string | null;
  workplace?: string | null;
  location?: string | null;
  experience_level?: string | null;
  years_experience?: string | null;
  openings?: number | null;
  work_days?: string | null;
  work_time?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  show_salary?: boolean;
  detail_title?: string | null;
  about_role?: string | null;
  sections?: JobSection[];
  deadline?: string | null;
  status?: JobStatus;
  require_cv?: boolean;
  require_portfolio_link?: boolean;
  ask_cover_letter?: boolean;
  hiring_manager_id?: number | null;
};
