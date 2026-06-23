"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  /** Optional additional className for the container. */
  className?: string;
}

/**
 * Standard page content container.
 * Provides consistent padding and max-width for all dashboard pages.
 *
 * @example
 * <PageContainer>
 *   <PageHeader title="Employees" />
 *   <EmployeeTable />
 * </PageContainer>
 */
export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div
      className={cn(
        "container mx-auto max-w-screen-2xl px-4 py-6 lg:px-8 lg:py-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
