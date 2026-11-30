/**
 * HR authentication endpoints, from the HR Portal Auth & Staff Roles guide
 * sections 1 and 2. Account-level password endpoints are shared with the main
 * portal — only the `/hr/...` routes are HR-specific.
 */

import { request } from "@/lib/api";

/** The staff slug `hr.only` checks for; without it login returns 403. */
export const HR_STAFF_ROLE = "hr-personnel";

/** All valid `users.staff` slugs (guide section 1). */
export const STAFF_ROLES = [
  "super-admin",
  "executive-management",
  "operations-lead",
  "department-head",
  "internship-team-lead",
  "internship-specialist",
  "finance",
  "finance-tier-2",
  "finance-tier-3",
  HR_STAFF_ROLE,
  "sales",
  "affiliate",
] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export type HrUser = {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  role: string;
  staff: string[] | null;
  jobTitle: string | null;
  email_verified_at: string | null;
};

export type HrLoginResponse = { token: string; user: HrUser };

/** 2.1 — POST /hr/auth/login. 401 on bad credentials, 403 without hr-personnel. */
export function hrLogin(email: string, password: string): Promise<HrLoginResponse> {
  return request<HrLoginResponse>("hr/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

/** 2.2 — GET /hr/auth/me. 401 without a token, 403 with a non-HR token. */
export async function hrProfile(token: string, signal?: AbortSignal): Promise<HrUser> {
  const data = await request<{ user: HrUser }>("hr/auth/me", { token, signal });
  return data.user;
}

/** 2.3 — POST /hr/auth/logout. Revokes the current HR Bearer token. */
export function hrLogout(token: string): Promise<null> {
  return request<null>("hr/auth/logout", { method: "POST", token });
}

/**
 * 1 — PUT /users/staff. Assigning `hr-personnel` is what lets someone sign in
 * here at all; an empty array clears a user's staff roles.
 */
export function assignStaffRoles(
  userId: number,
  staff: string[],
  token: string,
): Promise<{ id: number; staff: string[] | null }> {
  return request<{ id: number; staff: string[] | null }>("users/staff", {
    method: "PUT",
    token,
    body: { user_id: userId, staff },
  });
}

/* ------------------------------------------- Shared account-level endpoints */

/** Emails a reset token. Not HR-specific: the guide documents no `/hr` variant. */
export function requestPasswordReset(email: string): Promise<null> {
  return request<null>("forgot-password", { method: "POST", body: { email } });
}

export function resetPassword(payload: {
  token: string;
  password: string;
  password_confirmation: string;
}): Promise<null> {
  return request<null>("reset-password", { method: "POST", body: payload });
}

export function verifyEmail(token: string): Promise<null> {
  return request<null>("verify-email", { method: "POST", body: { token } });
}

export function resendVerificationEmail(token: string): Promise<null> {
  return request<null>("resend-verification-email", { method: "POST", token });
}

/** Normalises `staff`, which the API sends as an array, a bare string, or null. */
export function staffRolesOf(user: HrUser | null): string[] {
  if (!user?.staff) return [];
  const values = Array.isArray(user.staff) ? user.staff : [user.staff];
  return values
    .map((value) => (typeof value === "string" ? value.trim().toLowerCase() : ""))
    .filter(Boolean);
}

export function isHrPersonnel(user: HrUser | null): boolean {
  return staffRolesOf(user).includes(HR_STAFF_ROLE);
}
