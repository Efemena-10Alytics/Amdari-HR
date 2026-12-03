/** Shapes returned by the API's /hr/manage/interviews endpoints. */

export type InterviewStatus = "scheduled" | "awaiting_reply" | "completed" | "cancelled";

export type PanelMember = { id: number; name: string };

export type Interview = {
  id: number;
  kind: string;
  scheduled_at: string | null;
  ends_at: string | null;
  duration_minutes: number;
  timezone: string | null;
  location_type: string | null;
  meeting_link: string | null;
  panel: PanelMember[];
  status: InterviewStatus;
  status_label: string;
  message: string | null;
  email_invite: boolean;
  send_reminder: boolean;
  cancel_reason: string | null;
  cancelled_at: string | null;
  rescheduled_from: string | null;
  /** Present only once feedback has been submitted. */
  scorecard?: {
    recommendation: string | null;
    summary: string | null;
    submitted_at: string | null;
    submitted_by?: string | null;
  };
  has_scorecard: boolean;
  applicant: {
    id: number;
    full_name: string;
    initials: string;
    email: string;
    stage: string;
  } | null;
  job: { id: number; title: string; department: string } | null;
  created_at: string | null;
  updated_at: string | null;
};

export type InterviewStats = {
  this_month: number;
  this_week: number;
  awaiting_reply: number;
  pending_feedback: number;
  upcoming: number;
  completed: number;
  cancelled: number;
};

export type InterviewListResponse = {
  interviews: Interview[];
  stats: InterviewStats;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more_pages: boolean;
  };
};

export type InterviewMeta = {
  candidates: { id: number; name: string; role: string | null; stage: string }[];
  panel: { id: number; name: string; jobTitle: string | null }[];
  statuses: { value: InterviewStatus; label: string }[];
  kinds: string[];
  durations: number[];
  timezones: string[];
  location_types: string[];
  recommendations: string[];
};

export type InterviewPayload = {
  hr_job_application_id?: number;
  kind?: string;
  /** "YYYY-MM-DD HH:mm:ss" */
  scheduled_at?: string;
  duration_minutes?: number;
  timezone?: string | null;
  location_type?: string | null;
  meeting_link?: string | null;
  panel?: number[];
  status?: InterviewStatus;
  message?: string | null;
  email_invite?: boolean;
  send_reminder?: boolean;
};
