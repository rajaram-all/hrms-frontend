"use client";

import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  /** Size of the spinner. */
  size?: "sm" | "md" | "lg" | "xl";
  /** Additional className. */
  className?: string;
  /** Screen-reader label. */
  label?: string;
}

const sizeClasses = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-2",
  xl: "size-12 border-4",
} as const;

/**
 * Animated loading spinner.
 * Used for inline loading states and full-page loaders.
 */
export function LoadingSpinner({
  size = "md",
  className,
  label = "Loading…",
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "inline-block animate-spin rounded-full border-solid border-primary border-r-transparent",
        sizeClasses[size],
        className,
      )}
    />
  );
}

/**
 * Full-page centered loader.
 */
export function PageLoader({ label }: { label?: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <LoadingSpinner size="xl" label={label} />
        {label && (
          <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
        )}
      </div>
    </div>
  );
}
