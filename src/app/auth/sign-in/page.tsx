import { Suspense } from "react";

import SignInForm from "@/components/_core/auth/sign-in-form";

const SignInPage = () => {
  return (
    <div className="flex h-full min-h-full flex-col px-4 py-8">
      <p className="mt-6 text-2xl font-semibold tracking-tight text-primary">
        Welcome Admin
      </p>
      <Suspense fallback={<div className="mt-2 h-96 max-w-105 animate-pulse rounded-2xl bg-[#E8EFF1]" />}>
        <SignInForm className="mt-2 w-full max-w-105" />
      </Suspense>
    </div>
  );
};

export default SignInPage;
