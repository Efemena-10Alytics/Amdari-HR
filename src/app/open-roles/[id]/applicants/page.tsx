import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROLES, findRole } from "@/components/open-roles/data";
import { RoleApplicants } from "@/components/open-roles/role-applicants";

type ApplicantsPageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Role applicants | Amdari Recruitment" };

export function generateStaticParams() {
  return ROLES.map((role) => ({ id: role.id }));
}

export default async function RoleApplicantsPage({ params }: ApplicantsPageProps) {
  const { id } = await params;
  const role = findRole(id);

  if (!role) notFound();

  return <RoleApplicants role={role} />;
}
