/**
 * Generic paginated API response wrapper.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Generic API error response.
 */
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

/**
 * Generic API success response.
 */
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success: boolean;
}

/**
 * Pagination query parameters.
 */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/**
 * Sort direction.
 */
export type SortDirection = "asc" | "desc";

/**
 * Sort parameters.
 */
export interface SortParams {
  sortBy?: string;
  sortDirection?: SortDirection;
}

/**
 * Date range filter.
 */
export interface DateRangeFilter {
  startDate?: string;
  endDate?: string;
}

/**
 * Select option for dropdowns.
 */
export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

/**
 * Status types used across modules.
 */
export type ActiveStatus = "active" | "inactive";

export type ApprovalStatus = "pending" | "approved" | "rejected" | "cancelled";

/**
 * Gender type.
 */
export type Gender = "male" | "female" | "other" | "prefer_not_to_say";
