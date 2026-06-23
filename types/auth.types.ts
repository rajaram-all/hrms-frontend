/**
 * Authenticated user object stored in auth state.
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatar?: string;
  role: UserRole;
  departmentId?: string;
  employeeId?: string;
  isActive: boolean;
  createdAt: string;
}

/**
 * User role enum — maps to backend roles.
 */
export type UserRole =
  | "super_admin"
  | "hr_admin"
  | "hr_manager"
  | "manager"
  | "employee";

/**
 * Login request payload.
 */
export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Forgot password request payload.
 */
export interface ForgotPasswordPayload {
  email: string;
}

/**
 * Reset password request payload.
 */
export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

/**
 * Auth API response shape.
 */
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * Token refresh response.
 */
export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}
