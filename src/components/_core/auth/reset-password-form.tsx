"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { errorMessage } from "@/lib/api";
import { resetPassword } from "@/features/auth/hr-auth";
import { AuthCard, ErrorAlert, PasswordField, SubmitButton, TextField } from "./form-ui";

const MIN_LENGTH = 6;

export default function ResetPasswordForm({ className }: { className?: string }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const tooShort = password.length > 0 && password.length < MIN_LENGTH;
  const mismatch = confirmation.length > 0 && confirmation !== password;
  const ready =
    token.trim().length > 0 &&
    password.length >= MIN_LENGTH &&
    confirmation === password;

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!ready) return;

    setPending(true);
    setError("");

    try {
      await resetPassword({
        token: token.trim(),
        password,
        password_confirmation: confirmation,
      });
      router.replace("/auth/success?type=forgot-password");
    } catch (caught) {
      setError(errorMessage(caught, "Unable to reset your password. Please try again."));
      setPending(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {error && <ErrorAlert message={error} onDismiss={() => setError("")} />}

      <AuthCard
        title="Set a new password"
        subtitle="Enter the code we emailed you, then choose a new password."
        className="mt-4"
      >
        <form className="mt-4 space-y-3" onSubmit={onSubmit} noValidate>
          <TextField
            id="reset-token"
            label="Reset code"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter the code from your email"
            value={token}
            onChange={setToken}
          />

          <div>
            <PasswordField
              id="reset-password"
              label="New password"
              autoComplete="new-password"
              placeholder="Enter a new password"
              value={password}
              onChange={setPassword}
            />
            {tooShort && (
              <p className="mt-1.5 text-xs text-[#C0392B]">
                Use at least {MIN_LENGTH} characters.
              </p>
            )}
          </div>

          <div>
            <PasswordField
              id="reset-confirmation"
              label="Confirm new password"
              autoComplete="new-password"
              placeholder="Repeat the new password"
              value={confirmation}
              onChange={setConfirmation}
            />
            {mismatch && (
              <p className="mt-1.5 text-xs text-[#C0392B]">Both passwords must match.</p>
            )}
          </div>

          <SubmitButton pending={pending} disabled={!ready} pendingLabel="Saving…">
            Reset password
          </SubmitButton>
        </form>
      </AuthCard>
    </div>
  );
}
