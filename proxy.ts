














import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PUBLIC_ROUTES, AUTH_REDIRECT, DEFAULT_REDIRECT } from "@/constants/routes";

/**
 * Next.js Proxy (formerly Middleware) — Route Protection
 *
 * Runs on every request BEFORE the page renders.
 * - Unauthenticated users hitting protected routes → redirect to /login
 * - Authenticated users hitting auth routes (login, etc.) → redirect to /dashboard
 *
 * Auth is determined by the "hrms_access_token" cookie.
 * In production, use HttpOnly cookies set by the server on login.
 * The cookie is set by auth.service.ts after a successful login response.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check auth via the access token cookie
  // sessionStorage is client-only; middleware checks the cookie instead
  const authCookie = request.cookies.get("hrms_access_token");
  const isAuthenticated = Boolean(authCookie?.value);

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route),
  );

  // Dashboard route guard — redirect to dashboard if already authenticated
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(DEFAULT_REDIRECT, request.url));
  }

  // Protected route guard — redirect to login if not authenticated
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
