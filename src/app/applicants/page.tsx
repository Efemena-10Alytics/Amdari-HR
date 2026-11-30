import type { Metadata } from "next";
import { ApplicantsOverview } from "@/components/applicants/applicants-overview";

export const metadata: Metadata = { title: "Applicants | Amdari Recruitment" };

export default function ApplicantsPage() {
  return <ApplicantsOverview />;
}
