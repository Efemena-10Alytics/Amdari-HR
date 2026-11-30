import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPLICANTS, findApplicant } from "@/components/applicants/data";
import { ApplicationDecision } from "@/components/applicants/application-decision";

type PageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Application decision | Amdari Recruitment" };

export function generateStaticParams() {
  return APPLICANTS.map((applicant) => ({ id: applicant.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const applicant = findApplicant(id);

  if (!applicant) notFound();

  return <ApplicationDecision applicant={applicant} />;
}
