import { PadlockInSvg } from "@/components/_core/auth/svg";
import VerifyEmailForm from "@/components/_core/auth/verify-email-form";

const VerifyEmailPage = () => {
  return (
    <div className="flex h-full min-h-full flex-col px-4 py-8">
      <PadlockInSvg className="text-primary" />

      <VerifyEmailForm className="mt-2 w-full max-w-105" email="amberinc.io" />
    </div>
  );
};

export default VerifyEmailPage;
