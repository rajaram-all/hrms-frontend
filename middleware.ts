import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PUBLIC_ROUTES, AUTH_REDIRECT, DEFAULT_REDIRECT } from "@/constants/routes";

/**
 * Next.js Middleware — Route Protection
 *
 * Runs on every request BEFORE the page renders.
 * - Unauthenticated users hitting protected routes → redirect to /login
 * - Authenticated users hitting auth routes (login, etc.) → redirect to /dashboard
 *
 * Auth is determined by presence of the "hrms-auth" sessionStorage persist key.
 * Since middleware runs server-side, we check the cookie that Zustand persist
 * writes when using the "hrms-auth" store name.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for auth via the persisted Zustand auth store cookie/header
  // The token is stored in sessionStorage (client-only), so middleware
  // uses a custom header set by the client, or falls back to cookie check.
  // For a real app: use HttpOnly cookies and check them here.
  const authCookie = request.cookies.get("hrms_access_token");
  const isAuthenticated = Boolean(authCookie?.value);

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route),
  );

  // If on a public route and already authenticated → go to dashboard
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(DEFAULT_REDIRECT, request.url));
  }

  // If on a protected route and NOT authenticated → go to login
  if (!isPublicRoute && !isAuthenticated) {
    const loginUrl = new URL(AUTH_REDIRECT, request.url);
    // Preserve the intended destination for post-login redirect
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - public files (images, fonts, etc.)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
