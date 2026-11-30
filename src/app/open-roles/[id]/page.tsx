import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROLES, findRole } from "@/components/open-roles/data";
import { RoleOverview } from "@/components/open-roles/role-overview";

type RolePageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Role overview | Amdari Recruitment" };

export function generateStaticParams() {
  return ROLES.map((role) => ({ id: role.id }));
}

export default async function RolePage({ params }: RolePageProps) {
  const { id } = await params;
  const role = findRole(id);

  if (!role) notFound();

  return <RoleOverview role={role} />;
}
