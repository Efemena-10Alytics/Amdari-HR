import { PadlockInSvg } from "@/components/_core/auth/svg";
import ResetPasswordForm from "@/components/_core/auth/reset-password-form";

const ResetPasswordPage = () => {
  return (
    <div className="flex h-full min-h-full flex-col px-4 py-8">
      <PadlockInSvg className="text-primary" />

      <ResetPasswordForm className="mt-2 w-full max-w-105" />
    </div>
  );
};

export default ResetPasswordPage;
