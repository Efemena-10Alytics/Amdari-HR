import type { Metadata } from "next";
import { ReportsOverview } from "@/components/reports/reports-overview";

export const metadata: Metadata = {
  title: "Reports | Amdari Recruitment",
};

export default function ReportsPage() {
  return <ReportsOverview />;
}
