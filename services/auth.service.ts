import api from "@/lib/api";
import type {
  AuthResponse,
  LoginPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "@/types/auth.types";
import type { ApiResponse } from "@/types/common.types";

/**
 * Authentication service.
 * All methods call the API via the shared Axios instance (lib/api.ts).
 * No business logic — each function is a thin typed wrapper around the API call.
 *
 * The auth store (store/auth.store.ts) manages state;
 * these service functions only handle the HTTP layer.
 */

/**
 * Authenticate a user with email + password.
 * On success the caller should call authStore.login(response) to persist state.
 */
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", payload);
  return response.data;
}

/**
 * Request a password reset email.
 * Returns a generic success message — do not expose whether the email exists.
 */
export async function forgotPassword(
  payload: ForgotPasswordPayload,
): Promise<ApiResponse<null>> {
  const response = await api.post<ApiResponse<null>>(
    "/auth/forgot-password",
    payload,
  );
  return response.data;
}

/**
 * Reset password using the token from the email link.
 * The token is typically a URL query param — pass it in the payload.
 */
export async function resetPassword(
  payload: ResetPasswordPayload,
): Promise<ApiResponse<null>> {
  const response = await api.post<ApiResponse<null>>(
    "/auth/reset-password",
    payload,
  );
  return response.data;
}

/**
 * Log out the current session on the server side.
 * The auth store handles the client-side logout (clearing tokens + user).
 */
export async function logout(): Promise<void> {
  // Best-effort server logout — ignore errors (token may already be invalid)
  try {
    await api.post("/auth/logout");
  } catch {
    // Silent fail — client state is cleared regardless
  }
}

/**
 * Refresh the access token using the refresh token.
 * Called automatically by the Axios interceptor on 401 responses.
 */
export async function refreshAccessToken(
  refreshToken: string,
): Promise<{ accessToken: string; expiresIn: number }> {
  const response = await api.post<{ accessToken: string; expiresIn: number }>(
    "/auth/refresh",
    { refreshToken },
  );
  return response.data;
}
