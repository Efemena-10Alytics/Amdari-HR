import type { Metadata } from "next";
import { InterviewsOverview } from "@/components/interviews/interviews-overview";

export const metadata: Metadata = { title: "Interviews | Amdari Recruitment" };

export default function InterviewsPage() {
  return <InterviewsOverview />;
}
