import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
};

/**
 * Login page.
 * Form content will be built in Phase 3.
 */
export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to your HRMS account
        </p>
      </div>
      {/* Login form — Phase 3 */}
      <div className="rounded-lg border border-dashed border-border bg-muted/30 py-16 text-center text-sm text-muted-foreground">
        Login form coming in Phase 3
      </div>
    </div>
  );
}
