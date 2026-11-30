import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { AuthProvider } from "@/features/auth/auth-context";

export const metadata: Metadata = {
  title: "Amdari Recruitment",
  description: "Hiring overview, open roles and applicants for Amdari.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#F6F9F9]">
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
