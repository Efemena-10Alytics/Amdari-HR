import type { Metadata } from "next";
import { HiringTeamOverview } from "@/components/hiring-team/hiring-team-overview";

export const metadata: Metadata = {
  title: "Hiring team | Amdari Recruitment",
};

export default function HiringTeamPage() {
  return <HiringTeamOverview />;
}
