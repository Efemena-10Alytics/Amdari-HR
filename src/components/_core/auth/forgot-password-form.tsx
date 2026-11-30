"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { errorMessage } from "@/lib/api";
import { requestPasswordReset } from "@/features/auth/hr-auth";
import { AuthCard, ErrorAlert, SubmitButton, TextField } from "./form-ui";

export default function ForgotPasswordForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (caught) {
      setError(errorMessage(caught, "Unable to send the reset code. Please try again."));
    } finally {
      setPending(false);
    }
  };

  if (sent) {
    return (
      <div className={cn("w-full", className)}>
        <AuthCard
          title="Check your inbox"
          subtitle={`We sent a reset code to ${email.trim()}.`}
        >
          <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
            The code expires shortly. If it does not arrive, check your spam folder or
            request another one.
          </p>

          <div className="mt-4 space-y-3">
            <Link
              href="/auth/reset-password"
              className="flex h-10 w-full items-center justify-center rounded-md bg-[#0F4652] text-base font-medium text-white transition-colors hover:bg-[#0d3d47]"
            >
              Enter reset code
            </Link>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="w-full text-sm text-[#156374] hover:underline"
            >
              Use a different email
            </button>
          </div>
        </AuthCard>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>
      {error && <ErrorAlert message={error} onDismiss={() => setError("")} />}

      <AuthCard
        title="Forgot password?"
        subtitle="Enter the email on your HR account and we will send you a reset code."
        className="mt-4"
      >
        <form className="mt-4 space-y-3" onSubmit={onSubmit} noValidate>
          <TextField
            id="forgot-email"
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={email}
            onChange={setEmail}
          />

          <SubmitButton pending={pending} disabled={!email.trim()} pendingLabel="Sending…">
            Send reset code
          </SubmitButton>
        </form>
      </AuthCard>
    </div>
  );
}
