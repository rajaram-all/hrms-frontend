import type { ReactNode } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";

interface AuthGroupLayoutProps {
  children: ReactNode;
}

/**
 * Route group layout for all (auth) pages.
 * Wraps login, forgot-password, and reset-password in the AuthLayout shell.
 */
export default function AuthGroupLayout({ children }: AuthGroupLayoutProps) {
  return <AuthLayout>{children}</AuthLayout>;
}
