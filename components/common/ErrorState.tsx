"use client";

import { AlertTriangleIcon, RefreshCwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  /** Error title. */
  title?: string;
  /** Error message shown to user. */
  message?: string;
  /** Retry handler. */
  onRetry?: () => void;
  /** Additional className. */
  className?: string;
}

/**
 * Error state component.
 * Shown when a data fetch fails or an unexpected error occurs.
 */
export function ErrorState({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className,
      )}
    >
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10">
        <AlertTriangleIcon
          className="size-8 text-destructive"
          strokeWidth={1.5}
        />
      </div>

      <h3 className="text-base font-semibold text-foreground">{title}</h3>

      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{message}</p>

      {onRetry && (
        <Button
          onClick={onRetry}
          variant="outline"
          size="sm"
          className="mt-6 gap-2"
        >
          <RefreshCwIcon className="size-4" />
          Try again
        </Button>
      )}
    </div>
  );
}
