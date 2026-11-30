import type { Metadata } from "next";
import { ScheduleInterview } from "@/components/interviews/schedule-interview";

export const metadata: Metadata = { title: "Schedule interview | Amdari Recruitment" };

export default function ScheduleInterviewPage() {
  return <ScheduleInterview />;
}
