import { request } from "@/lib/api";

/**
 * The dashboard landing page, in one request. The page renders all of it at
 * once, so the API assembles it rather than making the browser fan out.
 */

export type OverviewStats = {
  open_roles: number;
  open_roles_added_this_month: number;
  total_applications: number;
  applications_this_month: number;
  applications_last_month: number;
  interviews_scheduled: number;
  interviews_this_month: number;
  offers_sent: number;
  hires: number;
  hires_this_month: number;
};

export type PipelineStage = { stage: string; label: string; count: number };

export type OverviewRole = {
  id: number;
  slug: string;
  title: string;
  department: string;
  employment_type: string | null;
  location: string | null;
  applicants_count: number;
  deadline: string | null;
  closing_soon: boolean;
};

export type OverviewApplicant = {
  id: number;
  full_name: string;
  initials: string;
  role: string | null;
  stage: string;
  stage_label: string;
  applied_at: string | null;
};

export type OverviewInterview = {
  id: number;
  kind: string;
  candidate: string | null;
  initials: string | null;
  role: string | null;
  panel: { id: number; name: string }[];
  scheduled_at: string | null;
  ends_at: string | null;
  status: string;
};

export type Overview = {
  stats: OverviewStats;
  pipeline: PipelineStage[];
  applications_by_day: { date: string; count: number }[];
  open_roles: OverviewRole[];
  recent_applicants: OverviewApplicant[];
  upcoming_interviews: OverviewInterview[];
};

export function getOverview(token: string): Promise<Overview> {
  return request<Overview>("hr/manage/overview", { token });
}
