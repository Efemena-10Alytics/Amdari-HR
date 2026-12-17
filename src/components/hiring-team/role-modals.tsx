"use client";

import { useState } from "react";
import { ArrowLeft, Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { errorMessage } from "@/lib/api";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";
import { createRole, deleteRole, renameRole, type TeamRole } from "@/features/team/team-api";

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:ring-1 focus:ring-[#156374]";

const LABEL = "mb-1.5 block text-sm text-[#092A31]";

function taken(roles: TeamRole[], name: string, ignoreId?: number): boolean {
  const needle = name.trim().toLowerCase();
  return roles.some((role) => role.id !== ignoreId && role.name.toLowerCase() === needle);
}

/* ---------------------------------------------------------------- add role */

function AddRoleView({
  token,
  roles,
  onBack,
  onCreated,
}: {
  token: string | null;
  roles: TeamRole[];
  onBack: () => void;
  onCreated: (role: TeamRole) => void;
}) {
  const toast = useToast();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const trimmed = name.trim();
  const duplicate = taken(roles, trimmed);
  const ready = trimmed.length > 1 && !duplicate && !saving;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!ready) return;

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    setSaving(true);
    try {
      const role = await createRole(token, trimmed);
      toast.success("Role added", `${role.name} can now be assigned to members.`);
      onCreated(role);
      onBack();
    } catch (error) {
      toast.error("Could not add role", errorMessage(error, "We could not add that role."));
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to roles
      </button>

      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Add Role</h2>

      <form onSubmit={submit} className="mt-5">
        <label htmlFor="add-role-name" className={LABEL}>
          Role Name
        </label>
        <input
          id="add-role-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Recruiting Coordinator"
          autoComplete="off"
          aria-invalid={duplicate || undefined}
          className={CONTROL}
        />

        {duplicate && (
          <p role="alert" className="mt-2 text-sm text-[#C0392B]">
            {trimmed} already exists.
          </p>
        )}

        <button
          type="submit"
          disabled={!ready}
          className="mt-7 h-14 w-full rounded-xl bg-[#156374] text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:cursor-not-allowed disabled:bg-[#9DBAC1]"
        >
          {saving ? "Adding…" : "Confirm"}
        </button>
      </form>
    </>
  );
}

/* ------------------------------------------------------------- role row */

function RoleRow({
  role,
  roles,
  busy,
  onRename,
  onDelete,
}: {
  role: TeamRole;
  roles: TeamRole[];
  busy: boolean;
  onRename: (name: string) => Promise<void>;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(role.name);

  const trimmed = draft.trim();
  const duplicate = taken(roles, trimmed, role.id);
  const canSave = trimmed.length > 1 && !duplicate && trimmed !== role.name;

  const save = async () => {
    if (!canSave) {
      setEditing(false);
      setDraft(role.name);
      return;
    }
    await onRename(trimmed);
    setEditing(false);
  };

  return (
    <li className="flex items-center gap-3 border-b border-[#F4F7F8] py-3 last:border-b-0">
      {editing ? (
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void save();
            }
            if (event.key === "Escape") {
              setEditing(false);
              setDraft(role.name);
            }
          }}
          aria-label={`Rename ${role.name}`}
          aria-invalid={duplicate || undefined}
          autoFocus
          className="h-10 min-w-0 flex-1 rounded-lg bg-[#F7F9FA] px-3 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
        />
      ) : (
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[#092A31]">{role.name}</p>
          <p className="text-xs text-[#64748B]">
            {role.members_count === 1 ? "1 member" : `${role.members_count} members`}
          </p>
        </div>
      )}

      <div className="flex shrink-0 items-center gap-1">
        {editing ? (
          <>
            <button
              type="button"
              onClick={save}
              disabled={!canSave || busy}
              title={duplicate ? "Another role already has that name" : "Save"}
              aria-label="Save role name"
              className="grid size-9 place-items-center rounded-lg text-[#1F7A4A] transition-colors hover:bg-[#ECFBF1] disabled:cursor-not-allowed disabled:text-[#94A3B8] disabled:hover:bg-transparent"
            >
              <Check className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setDraft(role.name);
              }}
              aria-label="Cancel rename"
              className="grid size-9 place-items-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F6]"
            >
              <X className="size-4" aria-hidden />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setEditing(true)}
              disabled={busy}
              aria-label={`Edit ${role.name}`}
              className="grid size-9 place-items-center rounded-lg text-[#156374] transition-colors hover:bg-[#EEF3F4] disabled:text-[#94A3B8]"
            >
              <Pencil className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={onDelete}
              disabled={busy}
              aria-label={`Delete ${role.name}`}
              className="grid size-9 place-items-center rounded-lg text-[#C0392B] transition-colors hover:bg-[#FDECEC] disabled:text-[#94A3B8]"
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </>
        )}
      </div>
    </li>
  );
}

/* ----------------------------------------------------------- manage roles */

/**
 * The roles list, with Add Role reached from the button underneath. Both live
 * in one dialog rather than stacking a second scrim over the first.
 */
function ManageRolesView({
  token,
  roles,
  onChanged,
  onAdd,
}: {
  token: string | null;
  roles: TeamRole[];
  onChanged: () => void;
  onAdd: () => void;
}) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState<TeamRole | null>(null);

  const rename = async (role: TeamRole, name: string) => {
    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    setBusy(true);
    try {
      await renameRole(token, role.id, name);
      toast.success("Role renamed", `${role.name} is now ${name}.`);
      onChanged();
    } catch (error) {
      toast.error("Could not rename role", errorMessage(error, "We could not rename that role."));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirming) return;

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    try {
      const { unassigned_members: moved } = await deleteRole(token, confirming.id);
      toast.success(
        "Role deleted",
        moved === 0
          ? `${confirming.name} was removed.`
          : `${confirming.name} was removed. ${moved} member${moved === 1 ? "" : "s"} moved to Unassigned.`,
      );
      onChanged();
      setConfirming(null);
    } catch (error) {
      toast.error("Could not delete role", errorMessage(error, "We could not delete that role."));
    }
  };

  return (
    <>
      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Manage Roles</h2>
      <p className="mt-1 text-sm text-[#64748B]">
        Rename a role, or delete one you no longer use.
      </p>

      {roles.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-[#D8E3E6] bg-[#F7FAFB] px-5 py-8 text-center text-sm text-[#64748B]">
          No roles yet. Add the first one below.
        </p>
      ) : (
        <ul className="mt-5">
          {roles.map((role) => (
            <RoleRow
              key={role.id}
              role={role}
              roles={roles}
              busy={busy}
              onRename={(name) => rename(role, name)}
              onDelete={() => setConfirming(role)}
            />
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onAdd}
        className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#156374] text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
      >
        <Plus className="size-4" aria-hidden />
        Add role
      </button>

      <ConfirmDialog
        open={confirming !== null}
        title={`Delete ${confirming?.name ?? "role"}?`}
        description={
          confirming === null ? null : confirming.members_count === 0 ? (
            <>
              No one currently holds this role, so deleting it affects nobody. This cannot be
              undone.
            </>
          ) : (
            <>
              <strong>
                {confirming.members_count} member
                {confirming.members_count === 1 ? "" : "s"}
              </strong>{" "}
              currently {confirming.members_count === 1 ? "holds" : "hold"} this role. They stay on
              the team and move to <strong>Unassigned</strong>, where they appear greyed out until
              you give them another role. This cannot be undone.
            </>
          )
        }
        confirmLabel="Delete role"
        tone="danger"
        onConfirm={remove}
        onClose={() => setConfirming(null)}
      />
    </>
  );
}

export function ManageRolesModal({
  open,
  token,
  roles,
  onClose,
  onChanged,
}: {
  open: boolean;
  token: string | null;
  roles: TeamRole[];
  onClose: () => void;
  /** Reloads the page's roles and members after any change. */
  onChanged: () => void;
}) {
  const [adding, setAdding] = useState(false);

  const close = () => {
    setAdding(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={close} label="Manage roles" width="max-w-162">
      {adding ? (
        <AddRoleView
          token={token}
          roles={roles}
          onBack={() => setAdding(false)}
          onCreated={onChanged}
        />
      ) : (
        <ManageRolesView
          token={token}
          roles={roles}
          onChanged={onChanged}
          onAdd={() => setAdding(true)}
        />
      )}
    </Dialog>
  );
}
