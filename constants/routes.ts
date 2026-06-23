/**
 * Application route constants.
 * Single source of truth for all route paths.
 */
export const ROUTES = {
  // Auth routes
  AUTH: {
    LOGIN: "/login",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/reset-password",
  },

  // Dashboard routes
  DASHBOARD: "/dashboard",

  // Employee routes
  EMPLOYEES: {
    LIST: "/employees",
    NEW: "/employees/new",
    DETAIL: (id: string) => `/employees/${id}`,
    EDIT: (id: string) => `/employees/${id}/edit`,
  },

  // Attendance routes
  ATTENDANCE: {
    OVERVIEW: "/attendance",
    REPORTS: "/attendance/reports",
  },

  // Leave routes
  LEAVE: {
    OVERVIEW: "/leave",
    REQUESTS: "/leave/requests",
    BALANCE: "/leave/balance",
  },

  // Payroll routes
  PAYROLL: {
    OVERVIEW: "/payroll",
    DETAIL: (id: string) => `/payroll/${id}`,
  },

  // Recruitment routes
  RECRUITMENT: {
    OVERVIEW: "/recruitment",
    JOBS: "/recruitment/jobs",
    APPLICANTS: "/recruitment/applicants",
  },

  // Settings routes
  SETTINGS: {
    OVERVIEW: "/settings",
    COMPANY: "/settings/company",
    DEPARTMENTS: "/settings/departments",
    ROLES: "/settings/roles",
    USERS: "/settings/users",
  },

  // Profile
  PROFILE: "/profile",
} as const;

/**
 * Public routes that do NOT require authentication.
 */
export const PUBLIC_ROUTES: string[] = [
  ROUTES.AUTH.LOGIN,
  ROUTES.AUTH.FORGOT_PASSWORD,
  ROUTES.AUTH.RESET_PASSWORD,
];

/**
 * Default redirect after login.
 */
export const DEFAULT_REDIRECT = ROUTES.DASHBOARD;

/**
 * Default redirect when unauthenticated.
 */
export const AUTH_REDIRECT = ROUTES.AUTH.LOGIN;
