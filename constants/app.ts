/**
 * API and environment constants.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export const API_TIMEOUT = 30_000; // 30 seconds

/**
 * Local storage / cookie keys.
 */
export const TOKEN_KEY = "hrms_access_token";
export const REFRESH_TOKEN_KEY = "hrms_refresh_token";

/**
 * Pagination defaults.
 */
export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

/**
 * Date formats used across the application.
 */
export const DATE_FORMAT = "dd MMM yyyy";
export const DATETIME_FORMAT = "dd MMM yyyy, HH:mm";
export const TIME_FORMAT = "HH:mm";

/**
 * Application metadata.
 */
export const APP_NAME = "HRMS";
export const APP_DESCRIPTION = "Human Resource Management System";
export const APP_VERSION = "0.2.0";

/**
 * File upload constraints.
 */
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ALLOWED_DOC_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
