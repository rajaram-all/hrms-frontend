import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
};

export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Reset password</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your new password below.
        </p>
      </div>
      <div className="rounded-lg border border-dashed border-border bg-muted/30 py-16 text-center text-sm text-muted-foreground">
        Reset password form coming in Phase 3
      </div>
    </div>
  );
}
