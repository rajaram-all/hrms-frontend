"use client";

import { type ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Global application providers.
 * Wraps the entire app with React Query, Theme, and Toast providers.
 *
 * QueryClient is instantiated inside the component (not at module level)
 * to ensure each server-side request gets its own QueryClient instance,
 * preventing shared state between users.
 */
export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Cache data for 5 minutes
            staleTime: 5 * 60 * 1000,
            // Don't retry on 4xx errors (only 5xx)
            retry: (failureCount, error) => {
              const apiError = error as { statusCode?: number };
              if (
                apiError?.statusCode &&
                apiError.statusCode >= 400 &&
                apiError.statusCode < 500
              ) {
                return false;
              }
              return failureCount < 2;
            },
            // Disable refetch on window focus for better UX in forms
            refetchOnWindowFocus: false,
          },
          mutations: {
            // No global retry for mutations
            retry: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={4000}
        />
      </ThemeProvider>
      {/* React Query Devtools — only rendered in development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
