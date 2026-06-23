"use client";

import type { ReactNode } from "react";
import { Building2Icon } from "lucide-react";
import { APP_NAME, APP_DESCRIPTION } from "@/constants/app";

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * Centered layout for auth pages (login, forgot password, reset password).
 * Features a split design: left brand panel (desktop) + right form panel.
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* ── Left: Brand Panel ── */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col items-center justify-center bg-primary px-12 py-16 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 size-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-white/5" />
          <div className="absolute top-1/3 left-1/4 size-48 rounded-full bg-white/5" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-white/20">
            <Building2Icon className="size-8 text-white" />
          </div>

          <h1 className="text-4xl font-bold text-white tracking-tight">
            {APP_NAME}
          </h1>
          <p className="mt-3 text-lg text-white/70">{APP_DESCRIPTION}</p>

          <div className="mt-12 grid grid-cols-2 gap-4 text-center">
            {[
              { label: "Employees", value: "500+" },
              { label: "Departments", value: "24" },
              { label: "Locations", value: "12" },
              { label: "Uptime", value: "99.9%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/10 px-6 py-4 backdrop-blur-sm"
              >
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right: Form Panel ── */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:px-12 bg-background">
        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary">
            <Building2Icon className="size-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">{APP_NAME}</span>
        </div>

        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
