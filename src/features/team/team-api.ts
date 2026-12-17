import { request } from "@/lib/api";

/**
 * The hiring team: the workspace's own roles, and who holds them.
 *
 * Everything here is under /hr/manage, so each call takes an HR token.
 */

export type TeamRole = {
  id: number;
  name: string;
  /** Drives the delete confirmation, so it is always present. */
  members_count: number;
  created_at: string | null;
};

export type TeamMember = {
  id: number;
  name: string;
  email: string;
  initials: string;
  role_id: number | null;
  /** "Owner", the role's name, or "Unassigned". */
  role_name: string;
  is_owner: boolean;
  /** True once the member's role has been deleted; the row is greyed out. */
  unassigned: boolean;
  assigned_roles: string | null;
  last_active_at: string | null;
  created_at: string | null;
};

export type NewMember = {
  name: string;
  email: string;
  role_id: number | null;
};

/* ------------------------------------------------------------------ roles */

export async function listRoles(token: string): Promise<TeamRole[]> {
  const data = await request<{ roles: TeamRole[] }>("hr/manage/team/roles", { token });
  return data.roles;
}

export async function createRole(token: string, name: string): Promise<TeamRole> {
  const data = await request<{ role: TeamRole }>("hr/manage/team/roles", {
    method: "POST",
    token,
    body: { name },
  });
  return data.role;
}

export async function renameRole(
  token: string,
  id: number,
  name: string,
): Promise<TeamRole> {
  const data = await request<{ role: TeamRole }>(`hr/manage/team/roles/${id}`, {
    method: "PATCH",
    token,
    body: { name },
  });
  return data.role;
}

/** Members keep their place and fall back to "Unassigned". */
export async function deleteRole(
  token: string,
  id: number,
): Promise<{ unassigned_members: number }> {
  return request<{ unassigned_members: number }>(`hr/manage/team/roles/${id}`, {
    method: "DELETE",
    token,
  });
}

/* ---------------------------------------------------------------- members */

export async function listMembers(token: string): Promise<TeamMember[]> {
  const data = await request<{ members: TeamMember[] }>("hr/manage/team/members", { token });
  return data.members;
}

export async function addMember(token: string, member: NewMember): Promise<TeamMember> {
  const data = await request<{ member: TeamMember }>("hr/manage/team/members", {
    method: "POST",
    token,
    body: member,
  });
  return data.member;
}

export async function setMemberRole(
  token: string,
  id: number,
  roleId: number | null,
): Promise<TeamMember> {
  const data = await request<{ member: TeamMember }>(`hr/manage/team/members/${id}`, {
    method: "PATCH",
    token,
    body: { role_id: roleId },
  });
  return data.member;
}

export async function removeMember(token: string, id: number): Promise<void> {
  await request(`hr/manage/team/members/${id}`, { method: "DELETE", token });
}
