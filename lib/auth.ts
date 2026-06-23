import { TOKEN_KEY, REFRESH_TOKEN_KEY } from "@/constants/app";

/**
 * Token utilities — reads/writes from sessionStorage.
 * Note: In production with HttpOnly cookies, these are handled server-side.
 * sessionStorage is used here for demo/dev purposes.
 */

/**
 * Get the current access token from sessionStorage.
 */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

/**
 * Set the access token in sessionStorage.
 */
export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_KEY, token);
}

/**
 * Remove the access token from sessionStorage.
 */
export function removeToken(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
}

/**
 * Get the refresh token from sessionStorage.
 */
export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(REFRESH_TOKEN_KEY);
}

/**
 * Set the refresh token in sessionStorage.
 */
export function setRefreshToken(token: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(REFRESH_TOKEN_KEY, token);
}

/**
 * Remove all auth tokens from sessionStorage.
 */
export function clearTokens(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Check if a token exists (does NOT validate expiry — server validates).
 */
export function hasToken(): boolean {
  return Boolean(getToken());
}

/**
 * Decode a JWT payload without verification.
 * For display purposes only — never use for auth decisions.
 */
export function decodeToken<T = Record<string, unknown>>(
  token: string,
): T | null {
  try {
    const base64 = token.split(".")[1];
    if (!base64) return null;
    const decoded = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decoded) as T;
  } catch {
    return null;
  }
}

/**
 * Check if a JWT token is expired based on its `exp` claim.
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeToken<{ exp?: number }>(token);
  if (!payload?.exp) return true;
  return Date.now() >= payload.exp * 1000;
}
