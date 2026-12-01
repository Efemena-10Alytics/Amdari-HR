"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/auth-context";
import { errorMessage } from "@/lib/api";
import { AuthCard, ErrorAlert, PasswordField, SubmitButton, TextField } from "./form-ui";

export default function SignInForm({ className }: { className?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, status } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Only in-app paths are honoured, so a crafted ?redirect cannot send
  // someone off-site with a fresh session in hand.
  const requested = searchParams.get("redirect");
  const redirectTo = requested && requested.startsWith("/") && !requested.startsWith("//")
    ? requested
    : "/";

  // Declarative, so arriving here with a live session (or finishing a sign-in
  // whose imperative navigation was overtaken) still lands on the dashboard.
  useEffect(() => {
    if (status === "authenticated") router.replace(redirectTo);
  }, [status, redirectTo, router]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      await signIn(email.trim(), password);
      router.replace(redirectTo);
    } catch (caught) {
      setError(errorMessage(caught, "Unable to sign in. Please try again."));
      setPending(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {error && <ErrorAlert message={error} onDismiss={() => setError("")} />}

      <AuthCard
        title="Welcome back!"
        subtitle="Fill in your appropriate details below"
        className="mt-4"
      >
        <form className="mt-4 space-y-3" onSubmit={onSubmit} noValidate>
          <TextField
            id="email"
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={email}
            onChange={setEmail}
          />

          <PasswordField
            id="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
          />

          <div className="flex items-center justify-end">
            <Link
              href="/auth/forgot-password"
              className="text-sm text-[#156374] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <SubmitButton
            pending={pending}
            disabled={!email.trim() || !password.trim()}
            pendingLabel="Signing in…"
          >
            Login
          </SubmitButton>
        </form>

        <p className="mt-4 text-center text-sm text-[#64748B]">
          This portal is for HR personnel only. Ask an administrator to grant you access.
        </p>
      </AuthCard>
    </div>
  );
}
