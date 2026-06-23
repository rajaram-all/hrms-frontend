import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

/**
 * Root page — redirects to the dashboard.
 * Middleware handles the auth check (redirects to /login if unauthenticated).
 */
export default function RootPage() {
  redirect(ROUTES.DASHBOARD);
}
