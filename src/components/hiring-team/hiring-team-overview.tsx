"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Tags } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/auth-context";
import { useApiResource } from "@/features/use-api-resource";
import {
  listMembers,
  listRoles,
  removeMember,
  type TeamMember,
  type TeamRole,
} from "@/features/team/team-api";
import { AddMemberModal, ManageRoleModal } from "./member-modals";
import { ManageRolesModal } from "./role-modals";
import { Avatar, Pill, SelectRow } from "./ui";

const ALL = "All roles";
const UNASSIGNED = "Unassigned";
const HIRING_MANAGER = "hiring manager";

function Skeleton() {
  return (
    <div className="mt-5 flex flex-col gap-3">
      {[0, 1, 2, 3, 4].map((key) => (
        <div key={key} className="h-14 animate-pulse rounded-xl bg-[#EEF2F6]" />
      ))}
    </div>
  );
}

export function HiringTeamOverview() {
  const { token } = useAuth();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState(ALL);

  const [addingMember, setAddingMember] = useState(false);
  const [managingRoles, setManagingRoles] = useState(false);
  const [managingMember, setManagingMember] = useState<TeamMember | null>(null);
  const [removing, setRemoving] = useState<TeamMember | null>(null);

  // Roles and members land together, so one reload refreshes the whole page
  // after a change in either modal.
  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return Promise.all([listRoles(token), listMembers(token)]).then(([roles, members]) => ({
      roles,
      members,
    }));
  }, [token]);

  const { status, data, error, reload } = useApiResource(
    token ? load : null,
    "We could not load your hiring team.",
  );

  const roles: TeamRole[] = useMemo(() => data?.roles ?? [], [data]);
  const members: TeamMember[] = useMemo(() => data?.members ?? [], [data]);

  // All four counted from the roster the table is already showing, so they
  // move the moment a role is deleted or a member reassigned.
  const stats = useMemo(() => {
    const unassigned = members.filter((member) => member.unassigned).length;
    const assigned = members.length - unassigned;
    // Matched by name: a workspace that renames or deletes this role simply
    // reads zero, which is honest.
    const managers = members.filter(
      (member) => member.role_name.toLowerCase() === HIRING_MANAGER,
    ).length;

    return [
      { label: "Total", value: String(members.length), chip: "On the team" },
      { label: "Assigned", value: String(assigned), chip: "Holds a role" },
      {
        label: "Unassigned",
        value: String(unassigned),
        chip: unassigned === 0 ? "Everyone has a role" : "Needs a role",
      },
      { label: "Hiring manager", value: String(managers), chip: "Own role pipelines" },
    ].map((card) => ({ ...card, period: "Right now" }));
  }, [members]);

  const visible = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return members.filter((member) => {
      const matchesRole =
        roleFilter === ALL ||
        (roleFilter === UNASSIGNED ? member.unassigned : member.role_name === roleFilter);
      const matchesSearch =
        !needle ||
        member.name.toLowerCase().includes(needle) ||
        member.email.toLowerCase().includes(needle);
      return matchesRole && matchesSearch;
    });
  }, [members, roleFilter, search]);

  const confirmRemove = async () => {
    if (!removing) return;

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    try {
      await removeMember(token, removing.id);
      toast.success("Member removed", `${removing.name} is no longer on the hiring team.`);
      reload();
      setRemoving(null);
    } catch (removeError) {
      toast.error(
        "Could not remove member",
        errorMessage(removeError, "We could not remove that member."),
      );
    }
  };

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            Hiring team
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            Give your colleagues the right access to make great hires together.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setManagingRoles(true)}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Tags className="size-4" aria-hidden />
            Manage roles
          </button>
          <button
            type="button"
            onClick={() => setAddingMember(true)}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            <Plus className="size-4" aria-hidden />
            Add members
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <MetricCard key={stat.label} {...stat} chipTone="tint" />
        ))}
      </div>

      <section className="app-card mt-5 min-w-0 p-6">
        <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
          Members <span className="text-[#94A3B8]">{members.length}</span>
        </h2>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <div className="relative w-full sm:w-85">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search members"
              aria-label="Search members"
              className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
            />
          </div>
          <div className="w-full sm:w-50">
            <SelectRow
              id="role-filter"
              options={[ALL, ...roles.map((role) => role.name), UNASSIGNED]}
              value={roleFilter}
              onChange={setRoleFilter}
            />
          </div>
        </div>

        {status === "idle" && (
          <p className="mt-6 text-sm text-[#64748B]">
            Sign in as HR personnel to see your team.{" "}
            <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
              Sign in
            </Link>
            .
          </p>
        )}

        {status === "error" && (
          <p role="alert" className="mt-6 text-sm font-medium text-[#C0392B]">
            {error}
          </p>
        )}

        {status === "loading" && !data && <Skeleton />}

        {data && (
          <>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-150 border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#EEF2F6] text-xs tracking-wide text-[#94A3B8] uppercase">
                    <th className="pb-3 font-medium">Member</th>
                    <th className="pb-3 font-medium">Assigned roles</th>
                    <th className="pb-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((member) => (
                    <tr
                      key={member.id}
                      className={cn(
                        "border-b border-[#F4F7F8] last:border-b-0",
                        // Their role was deleted. Still on the team, but
                        // dimmed until someone gives them a new one.
                        member.unassigned && "opacity-55",
                      )}
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar initials={member.initials} />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#092A31]">
                              {member.name}
                              {member.unassigned && (
                                <span className="ml-2 align-middle text-xs font-medium text-[#94A3B8]">
                                  Unassigned
                                </span>
                              )}
                            </p>
                            <p className="truncate text-sm text-[#64748B]">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <Pill>{member.role_name}</Pill>
                      </td>
                      <td className="py-4">
                        {member.is_owner ? (
                          <span className="text-sm text-[#64748B]">You · Owner</span>
                        ) : (
                          <div className="flex flex-col items-start gap-1">
                            <button
                              type="button"
                              onClick={() => setManagingMember(member)}
                              className="text-left text-sm font-medium text-[#156374] hover:underline"
                            >
                              Manage access
                            </button>
                            <button
                              type="button"
                              onClick={() => setRemoving(member)}
                              className="text-left text-sm font-medium text-[#C0392B] hover:underline"
                            >
                              Remove member
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {visible.length === 0 && (
              <p className="mt-5 text-sm text-[#64748B]">No members match that search.</p>
            )}

            <p className="mt-5 text-sm text-[#64748B]">
              {visible.length === members.length
                ? `Showing all ${members.length} active members`
                : `Showing ${visible.length} of ${members.length} active members`}
            </p>
          </>
        )}
      </section>

      <ManageRolesModal
        open={managingRoles}
        token={token}
        roles={roles}
        onClose={() => setManagingRoles(false)}
        onChanged={reload}
      />
      <AddMemberModal
        open={addingMember}
        token={token}
        roles={roles}
        onClose={() => setAddingMember(false)}
        onAdded={reload}
      />
      <ManageRoleModal
        token={token}
        member={managingMember}
        roles={roles}
        onClose={() => setManagingMember(null)}
        onSaved={reload}
      />

      <ConfirmDialog
        open={removing !== null}
        title={`Remove ${removing?.name ?? "member"}?`}
        description={
          <>
            {removing?.name} will be taken off the hiring team. This cannot be undone, though you
            can add them again later.
          </>
        }
        confirmLabel="Remove member"
        tone="danger"
        onConfirm={confirmRemove}
        onClose={() => setRemoving(null)}
      />
    </div>
  );
}
