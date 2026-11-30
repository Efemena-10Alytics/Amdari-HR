"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { errorMessage } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import { resendVerificationEmail, verifyEmail } from "@/features/auth/hr-auth";
import { AuthCard, ErrorAlert, SubmitButton, TextField } from "./form-ui";

export default function VerifyEmailForm({
  className,
  email,
}: {
  className?: string;
  email?: string;
}) {
  const router = useRouter();
  const { user, token } = useAuth();
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [error, setError] = useState("");

  const address = user?.email ?? email ?? "your email address";

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      await verifyEmail(code.trim());
      router.replace("/auth/success?type=verify-email");
    } catch (caught) {
      setError(errorMessage(caught, "That code did not work. Please try again."));
      setPending(false);
    }
  };

  const onResend = async () => {
    if (!token) {
      setError("Sign in again to request a new code.");
      return;
    }

    setResending(true);
    setError("");
    setResent(false);

    try {
      await resendVerificationEmail(token);
      setResent(true);
    } catch (caught) {
      setError(errorMessage(caught, "Unable to resend the code. Please try again."));
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {error && <ErrorAlert message={error} onDismiss={() => setError("")} />}

      <AuthCard
        title="Verify your email"
        subtitle={`Enter the code we sent to ${address}.`}
        className="mt-4"
      >
        <form className="mt-4 space-y-3" onSubmit={onSubmit} noValidate>
          <TextField
            id="verify-code"
            label="Verification code"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter your code"
            value={code}
            onChange={setCode}
          />

          <SubmitButton pending={pending} disabled={!code.trim()} pendingLabel="Verifying…">
            Verify email
          </SubmitButton>
        </form>

        {resent && (
          <p className="mt-3 text-sm text-[#1F7A4A]">A new code is on its way.</p>
        )}

        <button
          type="button"
          onClick={onResend}
          disabled={resending}
          className="mt-3 w-full text-sm text-[#156374] hover:underline disabled:opacity-70"
        >
          {resending ? "Sending…" : "Resend code"}
        </button>
      </AuthCard>
    </div>
  );
}
