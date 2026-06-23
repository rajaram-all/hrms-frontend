# TODO.md — HRMS Frontend Task Tracker

---

## ✅ Phase 1 — Project Analysis & Scaffold

- [x] Initialize Next.js 15 project with TypeScript + Tailwind CSS + ESLint
- [x] Install all core dependencies (React Query, Zustand, React Hook Form, Zod, Axios, Recharts, Lucide, date-fns)
- [x] Install Radix UI primitives
- [x] Initialize Shadcn UI (Tailwind v4 compatible)
- [x] Install Shadcn components (28 total)
- [x] Create folder structure (components/, hooks/, lib/, services/, store/, types/, constants/)
- [x] Create app route directories ((auth), (dashboard) groups)
- [x] Add `type-check` and `lint:fix` scripts to package.json
- [x] Create PROJECT_CONTEXT.md
- [x] Create CHANGELOG.md
- [x] Create TODO.md
- [x] Update README.md

---

## 🔴 Phase 2 — Foundation & Design System

- [ ] Update `app/globals.css` with HRMS color palette (primary blue/indigo, semantic colors)
- [ ] Update `app/layout.tsx` with Providers wrapper
- [ ] Create `app/providers.tsx` (React Query, Theme, Toaster)
- [ ] Create `lib/api.ts` (Axios instance with interceptors)
- [ ] Create `lib/auth.ts` (token utils: get, set, remove, decode)
- [ ] Create `middleware.ts` (route protection: redirect to /login if unauthenticated)
- [ ] Create `store/auth.store.ts` (Zustand: user, token, login, logout)
- [ ] Create `store/ui.store.ts` (Zustand: sidebar collapsed, theme)
- [ ] Create `components/layout/Sidebar.tsx`
  - [ ] Collapsible nav with icon + label
  - [ ] Active route highlighting
  - [ ] HRMS navigation items (Dashboard, Employees, Attendance, Leave, Payroll, Recruitment, Settings)
- [ ] Create `components/layout/Topbar.tsx`
  - [ ] User avatar + dropdown (profile, settings, logout)
  - [ ] Notification bell
  - [ ] Breadcrumb display
  - [ ] Dark mode toggle
- [ ] Create `components/layout/AuthLayout.tsx` (centered layout for auth pages)
- [ ] Create `components/layout/DashboardLayout.tsx` (sidebar + topbar)
- [ ] Create `app/(dashboard)/layout.tsx` (protected layout)
- [ ] Create `app/(auth)/layout.tsx` (auth layout)
- [ ] Create `components/common/PageHeader.tsx`
- [ ] Create `components/common/EmptyState.tsx`
- [ ] Create `components/common/LoadingSpinner.tsx`
- [ ] Create `components/common/ConfirmDialog.tsx`
- [ ] Create `components/common/StatusBadge.tsx`
- [ ] Create `constants/routes.ts` (route constants)
- [ ] Create `constants/navigation.ts` (sidebar nav config)
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 3 — Authentication Module

- [ ] Create `types/auth.types.ts` (User, LoginPayload, AuthResponse)
- [ ] Create `lib/validations/auth.schema.ts` (Zod schemas)
- [ ] Create `services/auth.service.ts`
- [ ] Create `hooks/useAuth.ts`
- [ ] Create `components/forms/LoginForm.tsx`
- [ ] Create `components/forms/ForgotPasswordForm.tsx`
- [ ] Create `components/forms/ResetPasswordForm.tsx`
- [ ] Create `app/(auth)/login/page.tsx`
- [ ] Create `app/(auth)/forgot-password/page.tsx`
- [ ] Create `app/(auth)/reset-password/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 4 — Dashboard Module

- [ ] Create `types/dashboard.types.ts`
- [ ] Create `services/dashboard.service.ts`
- [ ] Create `hooks/useDashboard.ts`
- [ ] Create `components/cards/KPICard.tsx`
- [ ] Create `components/cards/QuickActionCard.tsx`
- [ ] Create `components/charts/HeadcountChart.tsx`
- [ ] Create `components/charts/AttendanceTrendChart.tsx`
- [ ] Create `components/charts/LeaveDistributionChart.tsx`
- [ ] Create `components/common/RecentActivityFeed.tsx`
- [ ] Create `app/(dashboard)/page.tsx` (dashboard home)
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 5 — Employee Module

- [ ] Create `types/employee.types.ts`
- [ ] Create `lib/validations/employee.schema.ts`
- [ ] Create `services/employee.service.ts`
- [ ] Create `hooks/useEmployees.ts`
- [ ] Create `components/tables/EmployeeTable.tsx`
- [ ] Create `components/cards/EmployeeCard.tsx`
- [ ] Create `components/forms/EmployeeForm.tsx` (multi-step)
- [ ] Create `app/(dashboard)/employees/page.tsx` (list)
- [ ] Create `app/(dashboard)/employees/[id]/page.tsx` (detail)
- [ ] Create `app/(dashboard)/employees/new/page.tsx` (create)
- [ ] Create `app/(dashboard)/employees/[id]/edit/page.tsx` (edit)
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 6 — Attendance Module

- [ ] Create `types/attendance.types.ts`
- [ ] Create `lib/validations/attendance.schema.ts`
- [ ] Create `services/attendance.service.ts`
- [ ] Create `hooks/useAttendance.ts`
- [ ] Create `components/tables/AttendanceTable.tsx`
- [ ] Create `app/(dashboard)/attendance/page.tsx`
- [ ] Create `app/(dashboard)/attendance/reports/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 7 — Leave Management Module

- [ ] Create `types/leave.types.ts`
- [ ] Create `lib/validations/leave.schema.ts`
- [ ] Create `services/leave.service.ts`
- [ ] Create `hooks/useLeave.ts`
- [ ] Create `components/tables/LeaveRequestTable.tsx`
- [ ] Create `components/forms/LeaveRequestForm.tsx`
- [ ] Create `app/(dashboard)/leave/page.tsx`
- [ ] Create `app/(dashboard)/leave/requests/page.tsx`
- [ ] Create `app/(dashboard)/leave/balance/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 8 — Payroll Module

- [ ] Create `types/payroll.types.ts`
- [ ] Create `services/payroll.service.ts`
- [ ] Create `hooks/usePayroll.ts`
- [ ] Create `app/(dashboard)/payroll/page.tsx`
- [ ] Create `app/(dashboard)/payroll/[id]/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 9 — Recruitment Module

- [ ] Create `types/recruitment.types.ts`
- [ ] Create `services/recruitment.service.ts`
- [ ] Create `hooks/useRecruitment.ts`
- [ ] Create `app/(dashboard)/recruitment/page.tsx`
- [ ] Create `app/(dashboard)/recruitment/jobs/page.tsx`
- [ ] Create `app/(dashboard)/recruitment/applicants/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## 🔴 Phase 10 — Settings & Administration

- [ ] Create `types/settings.types.ts`
- [ ] Create `services/settings.service.ts`
- [ ] Create `app/(dashboard)/settings/page.tsx`
- [ ] Create `app/(dashboard)/settings/company/page.tsx`
- [ ] Create `app/(dashboard)/settings/departments/page.tsx`
- [ ] Create `app/(dashboard)/settings/roles/page.tsx`
- [ ] Create `app/(dashboard)/settings/users/page.tsx`
- [ ] Run: `npm run lint && npm run type-check && npm run build`

---

## Completed Phases

| Phase | Completion Date |
|-------|----------------|
| Phase 1 | 2026-06-24 |
