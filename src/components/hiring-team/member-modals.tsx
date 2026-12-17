"use client";

import { useState } from "react";
import { errorMessage, fieldErrors } from "@/lib/api";
import { Dialog } from "@/components/ui/dialog";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { useToast } from "@/components/ui/toast";
import {
  addMember,
  setMemberRole,
  type TeamMember,
  type TeamRole,
} from "@/features/team/team-api";

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:ring-1 focus:ring-[#156374]";

const LABEL = "mb-1.5 block text-sm text-[#092A31]";

/** Same box as an input, for values a modal shows but does not change. */
const READ_ONLY = "flex h-13 items-center rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31]";

function roleOptions(roles: TeamRole[]) {
  return roles.map((role) => ({ value: String(role.id), label: role.name }));
}

function looksLikeEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-7 h-14 w-full rounded-xl bg-[#156374] text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:cursor-not-allowed disabled:bg-[#9DBAC1]"
    >
      {pending ? label : "Confirm"}
    </button>
  );
}

/* -------------------------------------------------------------- add member */

/**
 * Mounted only while the dialog is open, so each opening starts empty without
 * an effect resetting the fields.
 */
function AddMemberForm({
  token,
  roles,
  onClose,
  onAdded,
}: {
  token: string | null;
  roles: TeamRole[];
  onClose: () => void;
  onAdded: () => void;
}) {
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState("");
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const ready = name.trim().length > 1 && looksLikeEmail(email) && !saving;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!ready) return;

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    setSaving(true);
    setErrors({});

    try {
      const member = await addMember(token, {
        name: name.trim(),
        email: email.trim(),
        role_id: roleId === "" ? null : Number(roleId),
      });
      toast.success("Member added", `${member.name} joined as ${member.role_name}.`);
      onAdded();
      onClose();
    } catch (error) {
      setErrors(fieldErrors(error));
      toast.error("Could not add member", errorMessage(error, "We could not add that member."));
      setSaving(false);
    }
  };

  return (
    <>
      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Add Member</h2>

      <form onSubmit={submit} className="mt-5">
        <label htmlFor="add-member-name" className={LABEL}>
          Full Name
        </label>
        <input
          id="add-member-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="John Doe"
          autoComplete="off"
          className={CONTROL}
        />
        {errors.name && (
          <p role="alert" className="mt-2 text-sm text-[#C0392B]">
            {errors.name}
          </p>
        )}

        <label htmlFor="add-member-email" className={`${LABEL} mt-5`}>
          Email Address
        </label>
        <input
          id="add-member-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="example@gmail.com"
          autoComplete="off"
          className={CONTROL}
        />
        {errors.email && (
          <p role="alert" className="mt-2 text-sm text-[#C0392B]">
            {errors.email}
          </p>
        )}

        <p className={`${LABEL} mt-5`}>Assign Role</p>
        <SelectDropdown
          id="add-member-role"
          options={roleOptions(roles)}
          value={roleId}
          onChange={setRoleId}
          placeholder={roles.length === 0 ? "No roles yet" : "Select role"}
          disabled={roles.length === 0}
          triggerClassName="h-13 border-0 bg-[#F7F9FA]"
        />
        <p className="mt-2 text-xs text-[#94A3B8]">
          Optional. Left blank, they join as Unassigned.
        </p>

        <SubmitButton pending={saving} label="Adding…" />
      </form>
    </>
  );
}

export function AddMemberModal({
  open,
  token,
  roles,
  onClose,
  onAdded,
}: {
  open: boolean;
  token: string | null;
  roles: TeamRole[];
  onClose: () => void;
  onAdded: () => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} label="Add member" width="max-w-162">
      <AddMemberForm token={token} roles={roles} onClose={onClose} onAdded={onAdded} />
    </Dialog>
  );
}

/* ------------------------------------------------------------- manage role */

function ManageRoleForm({
  token,
  member,
  roles,
  onClose,
  onSaved,
}: {
  token: string | null;
  member: TeamMember;
  roles: TeamRole[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const toast = useToast();
  const [roleId, setRoleId] = useState(member.role_id === null ? "" : String(member.role_id));
  const [saving, setSaving] = useState(false);

  const current = member.role_id === null ? "" : String(member.role_id);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (roleId === current) {
      toast.info("No change", `${member.name} already holds that role.`);
      onClose();
      return;
    }

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    setSaving(true);

    try {
      const updated = await setMemberRole(token, member.id, roleId === "" ? null : Number(roleId));
      toast.success("Role updated", `${updated.name} is now ${updated.role_name}.`);
      onSaved();
      onClose();
    } catch (error) {
      toast.error("Could not update role", errorMessage(error, "We could not update the role."));
      setSaving(false);
    }
  };

  return (
    <>
      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Manage Role</h2>

      <form onSubmit={submit} className="mt-5">
        {/* Identity is read-only: this modal changes the role, not the person. */}
        <p className={LABEL}>Full Name</p>
        <p className={READ_ONLY}>{member.name}</p>

        <p className={`${LABEL} mt-5`}>Email Address</p>
        <p className={`${READ_ONLY} break-all`}>{member.email}</p>

        <p className={`${LABEL} mt-5`}>Change Role</p>
        <SelectDropdown
          id="manage-member-role"
          options={roleOptions(roles)}
          value={roleId}
          onChange={setRoleId}
          placeholder={member.unassigned ? "Unassigned" : "Select role"}
          disabled={roles.length === 0}
          triggerClassName="h-13 border-0 bg-[#F7F9FA]"
        />

        <SubmitButton pending={saving} label="Saving…" />
      </form>
    </>
  );
}

export function ManageRoleModal({
  token,
  member,
  roles,
  onClose,
  onSaved,
}: {
  token: string | null;
  /** Null keeps the modal shut; a member opens it on that row. */
  member: TeamMember | null;
  roles: TeamRole[];
  onClose: () => void;
  onSaved: () => void;
}) {
  return (
    <Dialog open={member !== null} onClose={onClose} label="Manage role" width="max-w-162">
      {/* Remounted per row, so the dropdown starts on that member's role. */}
      {member && (
        <ManageRoleForm
          key={member.id}
          token={token}
          member={member}
          roles={roles}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Dialog>
  );
}
