import type { Metadata } from "next";
import { OpenRolesOverview } from "@/components/open-roles/open-roles-overview";

export const metadata: Metadata = {
  title: "Open roles | Amdari Recruitment",
};

export default function OpenRolesPage() {
  return <OpenRolesOverview />;
}
