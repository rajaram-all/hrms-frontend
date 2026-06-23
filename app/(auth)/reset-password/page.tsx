import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/forms/ResetPasswordForm";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your HRMS account.",
};

/**
 * Reset password page — rendered inside the (auth) AuthLayout.
 * ResetPasswordForm uses useSearchParams() to read the token → needs Suspense.
 */
export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Set a new password
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your new password below. Make it strong!
        </p>
      </div>

      {/* Form — Suspense needed for useSearchParams() in ResetPasswordForm */}
      <Suspense
        fallback={
          <div className="flex justify-center py-8">
            <LoadingSpinner size="md" label="Loading…" />
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
