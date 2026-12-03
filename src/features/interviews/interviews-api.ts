import { request } from "@/lib/api";
import type {
  Interview,
  InterviewListResponse,
  InterviewMeta,
  InterviewPayload,
} from "./types";

/** Calls against /hr/manage/interviews. All of them require an HR token. */

function query(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export type InterviewFilters = {
  /** upcoming | completed | cancelled */
  tab?: string;
  status?: string;
  interviewer?: string | number;
  from?: string;
  to?: string;
  applicant?: string | number;
  search?: string;
  per_page?: number;
};

export function listInterviews(
  token: string,
  filters: InterviewFilters = {},
): Promise<InterviewListResponse> {
  return request<InterviewListResponse>(`hr/manage/interviews${query(filters)}`, { token });
}

export async function getInterview(token: string, id: number | string): Promise<Interview> {
  const data = await request<{ interview: Interview }>(`hr/manage/interviews/${id}`, { token });
  return data.interview;
}

export function getInterviewMeta(token: string): Promise<InterviewMeta> {
  return request<InterviewMeta>("hr/manage/interviews/meta", { token });
}

export async function createInterview(
  token: string,
  payload: InterviewPayload,
): Promise<Interview> {
  const data = await request<{ interview: Interview }>("hr/manage/interviews", {
    method: "POST",
    token,
    body: payload,
  });
  return data.interview;
}

/** Also serves rescheduling: moving the time records the slot it left. */
export async function updateInterview(
  token: string,
  id: number | string,
  payload: InterviewPayload,
): Promise<Interview> {
  const data = await request<{ interview: Interview }>(`hr/manage/interviews/${id}`, {
    method: "PATCH",
    token,
    body: payload,
  });
  return data.interview;
}

export async function cancelInterview(
  token: string,
  id: number | string,
  payload: { cancel_reason: string; notify_candidate?: boolean },
): Promise<Interview> {
  const data = await request<{ interview: Interview }>(`hr/manage/interviews/${id}/cancel`, {
    method: "POST",
    token,
    body: payload,
  });
  return data.interview;
}

export async function submitScorecard(
  token: string,
  id: number | string,
  payload: { recommendation: string; scorecard_summary: string },
): Promise<Interview> {
  const data = await request<{ interview: Interview }>(`hr/manage/interviews/${id}/scorecard`, {
    method: "POST",
    token,
    body: payload,
  });
  return data.interview;
}

export function deleteInterview(token: string, id: number | string): Promise<null> {
  return request<null>(`hr/manage/interviews/${id}`, { method: "DELETE", token });
}
