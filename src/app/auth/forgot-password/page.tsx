import Link from "next/link";
import { ArrowLeft, } from "lucide-react";

import ForgotPasswordForm from "@/components/_core/auth/forgot-password-form";
import { PadlockInSvg } from "@/components/_core/auth/svg";

const ForgotPasswordPage = () => {
  return (
    <div className="flex h-full min-h-full flex-col px-4 py-8 ">
      <Link
        href="/auth/sign-in"
        className="mb-4 inline-flex w-fit items-center gap-1.5 text-sm text-[#93B7BF] transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        Back
      </Link>

      <PadlockInSvg className="text-primary" />

      <ForgotPasswordForm className="mt-2 w-full max-w-105" />
    </div>
  );
};

export default ForgotPasswordPage;
