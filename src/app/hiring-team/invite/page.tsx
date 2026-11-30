import type { Metadata } from "next";
import { InviteMembers } from "@/components/hiring-team/invite-members";

export const metadata: Metadata = {
  title: "Invite members | Amdari Recruitment",
};

export default function InviteMembersPage() {
  return <InviteMembers />;
}
