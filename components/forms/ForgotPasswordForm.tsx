"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailIcon, ArrowLeftIcon, CheckCircle2Icon } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/validations/auth.schema";
import { forgotPassword } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";

/**
 * Forgot password form.
 * Shows a success state after submission (does not reveal whether email exists).
 */
export function ForgotPasswordForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      await forgotPassword(values);
      setSubmittedEmail(values.email);
      setIsSuccess(true);
    } catch (err) {
      const error = err as { message?: string };
      toast.error("Request failed", {
        description:
          error?.message ??
          "Unable to send reset link. Please try again.",
      });
    }
  };

  // Success state — show confirmation UI instead of the form
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2Icon className="size-7 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Check your email</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We sent a password reset link to{" "}
            <span className="font-medium text-foreground">{submittedEmail}</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Didn&apos;t receive it? Check your spam folder or{" "}
            <button
              type="button"
              onClick={() => setIsSuccess(false)}
              className="text-primary hover:underline underline-offset-4"
            >
              try again
            </button>
            .
          </p>
        </div>
        <Link
          href={ROUTES.AUTH.LOGIN}
          className="mt-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {/* Email field */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="forgot-email">Email address</Label>
        <div className="relative">
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="pl-9"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          <MailIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
        </div>
        {errors.email && (
          <p className="text-xs text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full gap-2"
      >
        {isSubmitting ? <LoadingSpinner size="sm" /> : null}
        {isSubmitting ? "Sending…" : "Send reset link"}
      </Button>

      {/* Back to login */}
      <div className="flex justify-center">
        <Link
          href={ROUTES.AUTH.LOGIN}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" />
          Back to sign in
        </Link>
      </div>
    </form>
  );
}
