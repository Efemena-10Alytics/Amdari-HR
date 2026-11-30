import type { Metadata } from "next";
import { CreateReport } from "@/components/reports/create-report";

export const metadata: Metadata = {
  title: "Create report | Amdari Recruitment",
};

export default function CreateReportPage() {
  return <CreateReport />;
}
