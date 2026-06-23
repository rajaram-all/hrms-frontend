import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/forms/LoginForm";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your HRMS account to manage employees, attendance, and more.",
};

/**
 * Login page — rendered inside the (auth) AuthLayout.
 * LoginForm is wrapped in Suspense because it uses useSearchParams().
 */
export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to your HRMS account
        </p>
      </div>

      {/* Form — Suspense needed for useSearchParams() in LoginForm */}
      <Suspense
        fallback={
          <div className="flex justify-center py-8">
            <LoadingSpinner size="md" label="Loading…" />
          </div>
        }
      >
        <LoginForm />
      </Suspense>

      {/* Footer note */}
      <p className="text-center text-xs text-muted-foreground">
        By signing in, you agree to our{" "}
        <span className="text-foreground">Terms of Service</span> and{" "}
        <span className="text-foreground">Privacy Policy</span>.
      </p>
    </div>
  );
}
