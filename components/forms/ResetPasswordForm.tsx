"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, CheckCircle2Icon, ShieldCheckIcon } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/lib/validations/auth.schema";
import { resetPassword } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";

/**
 * Reset password form.
 * Reads the reset token from the URL's `token` query parameter.
 * Shows a success state after the password has been changed.
 */
export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const password = watch("password");

  // Password strength indicator
  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (!token) {
      toast.error("Invalid reset link", {
        description: "The reset link is missing a token. Please request a new link.",
      });
      return;
    }

    try {
      await resetPassword({ ...values, token });
      setIsSuccess(true);
      toast.success("Password reset successfully!");
    } catch (err) {
      const error = err as { message?: string };
      toast.error("Reset failed", {
        description:
          error?.message ??
          "The reset link may have expired. Please request a new one.",
      });
    }
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <CheckCircle2Icon className="size-7 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">
            Password reset successfully
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Your password has been changed. You can now sign in with your new
            password.
          </p>
        </div>
        <Button
          onClick={() => router.push(ROUTES.AUTH.LOGIN)}
          className="mt-2 w-full"
        >
          Go to sign in
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {/* New Password field */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="reset-password">New password</Label>
        <div className="relative">
          <Input
            id="reset-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            className="pr-10"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOffIcon className="size-4" />
            ) : (
              <EyeIcon className="size-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-destructive" role="alert">
            {errors.password.message}
          </p>
        )}
        {/* Password strength bar */}
        {password.length > 0 && (
          <PasswordStrengthBar strength={passwordStrength} />
        )}
      </div>

      {/* Confirm Password field */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="reset-confirm-password">Confirm new password</Label>
        <div className="relative">
          <Input
            id="reset-confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            className="pr-10"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={
              showConfirmPassword ? "Hide password" : "Show password"
            }
          >
            {showConfirmPassword ? (
              <EyeOffIcon className="size-4" />
            ) : (
              <EyeIcon className="size-4" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-xs text-destructive" role="alert">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Requirements hint */}
      <div className="flex items-start gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
        <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <p className="text-xs text-muted-foreground">
          Password must be at least 8 characters and contain an uppercase
          letter, lowercase letter, and number.
        </p>
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        disabled={isSubmitting || !token}
        className="w-full gap-2"
      >
        {isSubmitting ? <LoadingSpinner size="sm" /> : null}
        {isSubmitting ? "Resetting…" : "Reset password"}
      </Button>

      <div className="flex justify-center">
        <Link
          href={ROUTES.AUTH.LOGIN}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Back to sign in
        </Link>
      </div>
    </form>
  );
}

/* ─── Password Strength Utilities ─── */

type PasswordStrength = "weak" | "fair" | "good" | "strong";

function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return "weak";
  if (score === 2) return "fair";
  if (score === 3) return "good";
  return "strong";
}

const strengthConfig: Record<
  PasswordStrength,
  { label: string; color: string; width: string }
> = {
  weak: { label: "Weak", color: "bg-destructive", width: "w-1/4" },
  fair: { label: "Fair", color: "bg-amber-500", width: "w-2/4" },
  good: { label: "Good", color: "bg-blue-500", width: "w-3/4" },
  strong: { label: "Strong", color: "bg-emerald-500", width: "w-full" },
};

function PasswordStrengthBar({ strength }: { strength: PasswordStrength }) {
  const { label, color, width } = strengthConfig[strength];

  return (
    <div className="flex flex-col gap-1">
      <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color} ${width}`}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Strength:{" "}
        <span
          className={
            strength === "strong"
              ? "text-emerald-600 font-medium"
              : strength === "weak"
                ? "text-destructive font-medium"
                : "font-medium"
          }
        >
          {label}
        </span>
      </p>
    </div>
  );
}
