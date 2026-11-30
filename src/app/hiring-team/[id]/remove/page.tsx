import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MEMBERS, findMember } from "@/components/hiring-team/data";
import { RemoveMember } from "@/components/hiring-team/remove-member";

type RemovePageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Remove member | Amdari Recruitment",
};

export function generateStaticParams() {
  return MEMBERS.filter((member) => !member.isOwner).map((member) => ({ id: member.id }));
}

export default async function RemoveMemberPage({ params }: RemovePageProps) {
  const { id } = await params;
  const member = findMember(id);

  if (!member) notFound();

  return <RemoveMember member={member} />;
}
