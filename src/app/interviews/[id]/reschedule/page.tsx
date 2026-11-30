import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERVIEWS, findInterview } from "@/components/interviews/data";
import { RescheduleInterview } from "@/components/interviews/interview-actions";

type PageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Reschedule interview | Amdari Recruitment" };

export function generateStaticParams() {
  return INTERVIEWS.map((interview) => ({ id: interview.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const interview = findInterview(id);

  if (!interview) notFound();

  return <RescheduleInterview interview={interview} />;
}
