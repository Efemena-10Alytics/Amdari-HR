import { request } from "@/lib/api";
import type {
  ApplicationListResponse,
  ApplicationStage,
  HrApplication,
  HrJob,
  JobListResponse,
  JobMeta,
  JobPayload,
  StaffListResponse,
} from "./types";

/**
 * Calls against the API's HR section.
 *
 * Everything under /hr/manage requires an HR-minted token, so each function
 * takes one explicitly rather than reaching into the auth context — that keeps
 * them usable from anywhere, including tests.
 */

function query(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

/* ------------------------------------------------------------------ Jobs */

export type JobFilters = {
  status?: string;
  department?: string;
  employment_type?: string;
  search?: string;
  per_page?: number;
  page?: number;
};

export function listJobs(token: string, filters: JobFilters = {}): Promise<JobListResponse> {
  return request<JobListResponse>(`hr/manage/jobs${query(filters)}`, { token });
}

export async function getJob(token: string, id: number | string): Promise<HrJob> {
  const data = await request<{ job: HrJob }>(`hr/manage/jobs/${id}`, { token });
  return data.job;
}

export async function createJob(token: string, payload: JobPayload): Promise<HrJob> {
  const data = await request<{ job: HrJob }>("hr/manage/jobs", {
    method: "POST",
    token,
    body: payload,
  });
  return data.job;
}

export async function updateJob(
  token: string,
  id: number | string,
  payload: JobPayload,
): Promise<HrJob> {
  const data = await request<{ job: HrJob }>(`hr/manage/jobs/${id}`, {
    method: "PATCH",
    token,
    body: payload,
  });
  return data.job;
}

export function deleteJob(token: string, id: number | string): Promise<null> {
  return request<null>(`hr/manage/jobs/${id}`, { method: "DELETE", token });
}

/**
 * Copies a role into a new draft. Done server-side so the salary band
 * survives even when the role hides it from the payload.
 */
export async function duplicateJob(token: string, id: number | string): Promise<HrJob> {
  const data = await request<{ job: HrJob }>(`hr/manage/jobs/${id}/duplicate`, {
    method: "POST",
    token,
  });
  return data.job;
}

/**
 * Removes a deleted role for good, along with its applications.
 * The API refuses unless the role was already soft-deleted.
 */
export function forceDeleteJob(
  token: string,
  id: number | string,
): Promise<{ applications_removed: number }> {
  return request<{ applications_removed: number }>(`hr/manage/jobs/${id}/permanent`, {
    method: "DELETE",
    token,
  });
}

/** Brings a deleted role back to the status it had. */
export async function restoreJob(token: string, id: number | string): Promise<HrJob> {
  const data = await request<{ job: HrJob }>(`hr/manage/jobs/${id}/restore`, {
    method: "POST",
    token,
  });
  return data.job;
}

export function getJobMeta(token: string): Promise<JobMeta> {
  return request<JobMeta>("hr/manage/jobs/meta", { token });
}

/* ----------------------------------------------------------------- Staff */

/** Colleagues who can be picked as a hiring manager. */
export function listStaff(token: string, role?: string): Promise<StaffListResponse> {
  return request<StaffListResponse>(`hr/manage/staff${query({ role })}`, { token });
}

/* ---------------------------------------------------------- Applications */

export type ApplicationFilters = {
  stage?: string;
  source?: string;
  job?: string;
  search?: string;
  per_page?: number;
  page?: number;
};

export function listApplications(
  token: string,
  filters: ApplicationFilters = {},
): Promise<ApplicationListResponse> {
  return request<ApplicationListResponse>(`hr/manage/applications${query(filters)}`, { token });
}

export async function getApplication(token: string, id: number | string): Promise<HrApplication> {
  const data = await request<{ application: HrApplication }>(
    `hr/manage/applications/${id}`,
    { token },
  );
  return data.application;
}

export async function moveApplicationStage(
  token: string,
  id: number | string,
  stage: ApplicationStage,
  internalNote?: string,
): Promise<HrApplication> {
  const data = await request<{ application: HrApplication; previous_stage: string | null }>(
    `hr/manage/applications/${id}/stage`,
    { method: "PATCH", token, body: { stage, internal_note: internalNote } },
  );
  return data.application;
}

export async function rejectApplication(
  token: string,
  id: number | string,
  payload: { rejection_reason: string; internal_note?: string; notify_candidate?: boolean },
): Promise<HrApplication> {
  const data = await request<{ application: HrApplication }>(
    `hr/manage/applications/${id}/decision`,
    { method: "POST", token, body: payload },
  );
  return data.application;
}
