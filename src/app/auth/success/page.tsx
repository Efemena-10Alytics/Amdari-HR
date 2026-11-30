import { Suspense } from "react";

import { AuthSuccessCard } from "@/components/_core/auth/auth-success-card";

const AuthSuccessPage = () => {
  return (
    <div className="flex h-full min-h-full flex-col items-center justify-center px-4 py-8 sm:px-10 lg:px-16">
      <Suspense
        fallback={<div className="h-72 w-full max-w-105 animate-pulse rounded-2xl bg-white/60" />}
      >
        <AuthSuccessCard className="w-full max-w-105" />
      </Suspense>
    </div>
  );
};

export default AuthSuccessPage;
