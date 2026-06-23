import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_BASE_URL, API_TIMEOUT, TOKEN_KEY } from "@/constants/app";
import type { ApiError } from "@/types/common.types";

/**
 * Axios instance — single HTTP client for all API calls.
 * Configured with base URL, timeout, and auth interceptors.
 */
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/* ------------------------------------------------------------------ */
/* REQUEST INTERCEPTOR — attach JWT token to every request            */
/* ------------------------------------------------------------------ */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Tokens are stored in memory (auth store) in production.
    // For SSR-safe access we also check sessionStorage as fallback.
    const token =
      typeof window !== "undefined"
        ? (sessionStorage.getItem(TOKEN_KEY) ?? null)
        : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

/* ------------------------------------------------------------------ */
/* RESPONSE INTERCEPTOR — normalize errors                            */
/* ------------------------------------------------------------------ */
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // 401 — token expired, attempt one refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Dynamic import to avoid circular dependency with auth store
        const { useAuthStore } = await import("@/store/auth.store");
        const { logout } = useAuthStore.getState();

        // In a real app: call refresh token endpoint here.
        // For now, log out the user on 401.
        logout();
        window.location.href = "/login";
      } catch {
        // Silent fail — redirect handled above
      }
    }

    // Normalize error shape
    const apiError: ApiError = {
      message:
        error.response?.data?.message ??
        error.message ??
        "An unexpected error occurred",
      statusCode: error.response?.status ?? 500,
      errors: error.response?.data?.errors,
    };

    return Promise.reject(apiError);
  },
);

export default api;
