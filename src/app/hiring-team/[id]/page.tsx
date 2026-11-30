import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MEMBERS, findMember } from "@/components/hiring-team/data";
import { MemberDetails } from "@/components/hiring-team/member-details";

type MemberPageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Member details | Amdari Recruitment",
};

export function generateStaticParams() {
  return MEMBERS.filter((member) => !member.isOwner).map((member) => ({ id: member.id }));
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  const member = findMember(id);

  if (!member) notFound();

  return <MemberDetails member={member} />;
}
