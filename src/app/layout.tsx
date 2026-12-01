import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { AuthProvider } from "@/features/auth/auth-context";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "Amdari Recruitment",
  description: "Hiring overview, open roles and applicants for Amdari.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/*
        Browser extensions (Grammarly and friends) add attributes to <body>
        before React hydrates, which otherwise reports a mismatch. This only
        relaxes attribute checking on this element, not on anything inside it.
      */}
      <body className="bg-[#F6F9F9]" suppressHydrationWarning>
        <ToastProvider>
          <AuthProvider>
            <AppShell>{children}</AppShell>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
