import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROLES, findRole } from "@/components/open-roles/data";
import { EditRole } from "@/components/open-roles/edit-role";

type EditRolePageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit role | Amdari Recruitment" };

export function generateStaticParams() {
  return ROLES.map((role) => ({ id: role.id }));
}

export default async function EditRolePage({ params }: EditRolePageProps) {
  const { id } = await params;
  const role = findRole(id);

  if (!role) notFound();

  return <EditRole role={role} />;
}
