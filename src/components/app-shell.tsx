"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { TopBar } from "@/components/top-bar";
import { currentAuthStatus, useAuth } from "@/features/auth/auth-context";

/**
 * Lets the dashboard be opened without signing in, until HR accounts exist on
 * the backend. The auth screens still work; they are just no longer enforced.
 * Remove the flag from .env.local to turn protection back on.
 */
const AUTH_DISABLED = process.env.NEXT_PUBLIC_DISABLE_AUTH === "true";

/** Auth screens bring their own layout, so the dashboard frame stays off them. */
function isAuthRoute(pathname: string) {
  return pathname.startsWith("/auth");
}

function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F9F9]">
      <span
        aria-label="Loading"
        role="status"
        className="size-8 animate-spin rounded-full border-2 border-[#CBD5E1] border-t-[#156374]"
      />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status } = useAuth();

  const onAuthRoute = isAuthRoute(pathname);
  const locked = !AUTH_DISABLED && !onAuthRoute && status === "unauthenticated";

  useEffect(() => {
    if (!locked) return;
    // The store may have signed us in since this render was scheduled.
    if (currentAuthStatus() === "authenticated") return;

    const next = encodeURIComponent(pathname);
    router.replace(`/auth/sign-in?redirect=${next}`);
  }, [locked, pathname, router]);

  if (onAuthRoute) return <>{children}</>;

  // Nothing of the dashboard renders until the stored token has been checked.
  if (!AUTH_DISABLED && status !== "authenticated") return <FullPageSpinner />;

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
