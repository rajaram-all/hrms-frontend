# PROJECT_CONTEXT.md
> Last Updated: 2026-06-24 | Phase: 1 — Project Analysis

---

## Current Architecture Summary

This is a **Production-Ready HRMS (Human Resource Management System)** frontend built with the Next.js 15 App Router pattern. It follows a modular, feature-based architecture where each HR domain (employees, attendance, leave, payroll, etc.) is a self-contained route group under `app/(dashboard)/`. 

The app uses:
- **React Query** for all server state (API calls, caching, pagination)
- **Zustand** for all client state (auth, UI preferences, filters)
- **React Hook Form + Zod** for all form handling and validation
- **Shadcn UI + Tailwind CSS v4** for the design system
- **Lucide React** for icons

---

## Folder Structure

```
hrms-frontend/
├── app/
│   ├── (auth)/                         ← Auth layout group
│   │   ├── login/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── (dashboard)/                    ← Dashboard layout group
│   │   ├── layout.tsx                  [PENDING]
│   │   ├── page.tsx                    [PENDING] ← Dashboard home
│   │   ├── employees/
│   │   ├── attendance/
│   │   ├── leave/
│   │   ├── payroll/
│   │   ├── recruitment/
│   │   └── settings/
│   ├── globals.css                     ✅ Shadcn theme configured
│   ├── layout.tsx                      ✅ Root layout (needs provider wrapping)
│   └── favicon.ico
│
├── components/
│   ├── ui/                             ✅ Shadcn primitives (28 components)
│   ├── common/                         ← Shared app components [PENDING]
│   ├── forms/                          ← Reusable form components [PENDING]
│   ├── layout/                         ← Sidebar, Topbar, Breadcrumb [PENDING]
│   ├── cards/                          ← KPI cards, stat cards [PENDING]
│   ├── charts/                         ← Chart wrappers [PENDING]
│   └── tables/                         ← Table components [PENDING]
│
├── hooks/                              ← Custom React hooks [PENDING]
├── lib/
│   ├── utils.ts                        ✅ cn() utility from Shadcn
│   ├── api.ts                          [PENDING] ← Axios instance
│   ├── auth.ts                         [PENDING] ← Auth helpers
│   └── validations/                    [PENDING] ← Zod schemas
│
├── services/                           ← API service functions [PENDING]
├── store/                              ← Zustand stores [PENDING]
├── types/                              ← TypeScript interfaces [PENDING]
├── constants/                          ← App constants [PENDING]
│
├── components.json                     ✅ Shadcn config
├── package.json                        ✅ All deps installed
├── tsconfig.json                       ✅ Strict mode enabled
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

---

## Pages Created

| Page | Path | Status |
|------|------|--------|
| Root | `app/page.tsx` | ✅ (default scaffold) |
| Login | `app/(auth)/login/page.tsx` | 🔴 PENDING |
| Forgot Password | `app/(auth)/forgot-password/page.tsx` | 🔴 PENDING |
| Reset Password | `app/(auth)/reset-password/page.tsx` | 🔴 PENDING |
| Dashboard | `app/(dashboard)/page.tsx` | 🔴 PENDING |
| Employees | `app/(dashboard)/employees/page.tsx` | 🔴 PENDING |
| Attendance | `app/(dashboard)/attendance/page.tsx` | 🔴 PENDING |
| Leave | `app/(dashboard)/leave/page.tsx` | 🔴 PENDING |
| Payroll | `app/(dashboard)/payroll/page.tsx` | 🔴 PENDING |
| Recruitment | `app/(dashboard)/recruitment/page.tsx` | 🔴 PENDING |
| Settings | `app/(dashboard)/settings/page.tsx` | 🔴 PENDING |

---

## Components Created

### UI (Shadcn — ✅ All installed)
- button, badge, card, input, label, select, separator, skeleton
- table, tabs, sonner, avatar, dropdown-menu, dialog, alert-dialog
- progress, switch, checkbox, radio-group, scroll-area, tooltip, popover
- accordion, navigation-menu, sheet, command, calendar, textarea, input-group

### Common (🔴 All Pending)
- `PageHeader` — Page title + breadcrumb + actions
- `EmptyState` — Empty data states with icon + CTA
- `LoadingSpinner` — Loading indicator
- `ConfirmDialog` — Reusable confirmation modal
- `SearchInput` — Debounced search input
- `DataTable` — Sortable, filterable, paginated table
- `StatusBadge` — Color-coded status chip
- `UserAvatar` — Avatar with fallback initials

### Layout (🔴 All Pending)
- `RootLayout` — App-wide layout with providers
- `AuthLayout` — Centered auth layout
- `DashboardLayout` — Sidebar + topbar shell
- `Sidebar` — Collapsible navigation sidebar
- `Topbar` — Header with user menu + notifications
- `Breadcrumb` — Dynamic route breadcrumb

### Cards (🔴 All Pending)
- `KPICard` — Metric card with trend
- `EmployeeCard` — Employee profile preview
- `QuickActionCard` — Dashboard quick links

### Charts (🔴 All Pending)
- `AreaChart` — Recharts area chart wrapper
- `BarChart` — Recharts bar chart wrapper
- `PieChart` — Recharts pie chart wrapper
- `LineChart` — Recharts line chart wrapper

### Tables (🔴 All Pending)
- `EmployeeTable` — Paginated employee list
- `AttendanceTable` — Daily attendance grid
- `LeaveRequestTable` — Leave history table

### Forms (🔴 All Pending)
- `LoginForm`
- `EmployeeForm` — Multi-step employee creation
- `LeaveRequestForm`
- `AttendanceForm`

---

## Stores Created

| Store | File | Status |
|-------|------|--------|
| Auth Store | `store/auth.store.ts` | 🔴 PENDING |
| UI Store | `store/ui.store.ts` | 🔴 PENDING |
| Employee Store | `store/employee.store.ts` | 🔴 PENDING |

---

## Services Created

| Service | File | Status |
|---------|------|--------|
| API Client | `lib/api.ts` | 🔴 PENDING |
| Auth Service | `services/auth.service.ts` | 🔴 PENDING |
| Employee Service | `services/employee.service.ts` | 🔴 PENDING |
| Attendance Service | `services/attendance.service.ts` | 🔴 PENDING |
| Leave Service | `services/leave.service.ts` | 🔴 PENDING |
| Payroll Service | `services/payroll.service.ts` | 🔴 PENDING |
| Recruitment Service | `services/recruitment.service.ts` | 🔴 PENDING |
| Dashboard Service | `services/dashboard.service.ts` | 🔴 PENDING |

---

## Dependencies Added

### Production
| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.2.9 | Framework |
| react | 19.2.4 | UI library |
| react-dom | 19.2.4 | DOM renderer |
| @tanstack/react-query | ^5.101.1 | Server state |
| @tanstack/react-query-devtools | ^5.101.1 | Dev tools |
| zustand | ^5.0.14 | Client state |
| react-hook-form | ^7.80.0 | Form state |
| @hookform/resolvers | ^5.4.0 | Zod resolver |
| zod | ^4.4.3 | Validation |
| axios | ^1.18.1 | HTTP client |
| date-fns | ^4.4.0 | Date utils |
| recharts | ^3.9.0 | Charts |
| lucide-react | ^1.21.0 | Icons |
| next-themes | ^0.4.6 | Dark mode |
| class-variance-authority | ^0.7.1 | CVA |
| clsx | ^2.1.1 | Class merging |
| tailwind-merge | ^3.6.0 | Tailwind merge |
| sonner | ^2.0.7 | Toast notifications |
| cmdk | ^1.1.1 | Command palette |
| react-day-picker | ^10.0.1 | Date picker |
| shadcn | ^4.11.0 | Component CLI |
| tw-animate-css | ^1.4.0 | Animations |
| All @radix-ui/* | various | Shadcn primitives |

### Development
| Package | Version | Purpose |
|---------|---------|---------|
| typescript | ^5 | Type safety |
| @types/react | ^19 | React types |
| @types/node | ^20 | Node types |
| eslint | ^9 | Linting |
| eslint-config-next | 16.2.9 | Next.js lint rules |
| tailwindcss | ^4 | CSS framework |
| @tailwindcss/postcss | ^4 | PostCSS plugin |

---

## Completed Modules

| Module | Phase | Status |
|--------|-------|--------|
| Project Scaffold | 1 | ✅ |
| Dependency Installation | 1 | ✅ |
| Shadcn UI Init + Components | 1 | ✅ |
| Folder Structure | 1 | ✅ |
| TypeScript Config (strict) | 1 | ✅ |
| Tailwind CSS v4 Config | 1 | ✅ |
| Documentation (Phase 1) | 1 | ✅ |

---

## Pending Modules

| Module | Phase | Priority |
|--------|-------|----------|
| Global Providers (React Query, Theme) | 2 | 🔴 High |
| Design System (CSS tokens, fonts) | 2 | 🔴 High |
| Layout System (Sidebar, Topbar) | 2 | 🔴 High |
| Auth Store (Zustand) | 2 | 🔴 High |
| Middleware (route protection) | 2 | 🔴 High |
| Authentication Pages | 3 | 🔴 High |
| Dashboard Overview | 4 | 🔴 High |
| Employee Module | 5 | 🔴 High |
| Attendance Module | 6 | 🟡 Medium |
| Leave Management | 7 | 🟡 Medium |
| Payroll Module | 8 | 🟡 Medium |
| Recruitment Module | 9 | 🟡 Medium |
| Settings & Administration | 10 | 🟡 Medium |

---

## Known Issues

1. **`next/font/google` blocked in offline builds**: Turbopack fetches Google Fonts at build time — cannot be bypassed with `optimizeFonts`. **Resolution**: Removed entirely; use system font stack in CSS. Add a CDN `<link>` in `<head>` for production if web fonts are desired.
2. **Next.js 16.x config changes**: `typescript`, `eslint`, and `optimizeFonts` keys have been removed from `NextConfig` type. Use CLI flags instead (e.g., `next build --no-lint`). Keep `next.config.ts` minimal.
3. **Turbopack needs `BypassSandbox: true`** for `npm run build` — it spawns PostCSS worker processes that require port binding, which the sandbox blocks. `npm run lint` and `npm run type-check` run fine in the sandbox.
4. **Zod v4**: API has changed from v3 — `z.string().email()` is still valid but some top-level APIs changed. Review the [Zod v4 migration guide](https://zod.dev/v4) before writing schemas.
5. **`@radix-ui/react-badge` does not exist** — Badge is a CSS-only component in Shadcn, not a Radix primitive.
6. **`shadcn-ui` CLI deprecated**: Always use `npx shadcn@latest` to add new components.

---

## Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `EmployeeTable.tsx` |
| Hooks | camelCase with `use` prefix | `useEmployees.ts` |
| Services | camelCase with `.service.ts` | `employee.service.ts` |
| Stores | camelCase with `.store.ts` | `auth.store.ts` |
| Types | PascalCase interfaces | `Employee`, `AttendanceRecord` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_PAGE_SIZE` |
| CSS classes | kebab-case (Tailwind utilities) | `bg-primary` |
| Route files | lowercase with `-` | `forgot-password/page.tsx` |

---

## API Design Principles

- All API calls go through `lib/api.ts` (Axios instance with interceptors)
- React Query manages caching, loading, error states
- Services return typed data (no `any`)
- JWT stored in HttpOnly cookie (NOT localStorage)
- Request/response interceptors handle token refresh

---

## How to Resume This Project

1. Set workspace to `/Users/rajaramprajapat/.gemini/antigravity/scratch/hrms-frontend`
2. Read `PROJECT_CONTEXT.md` (this file)
3. Read `CHANGELOG.md` for phase history
4. Read `TODO.md` for current task list
5. Check `Completed Modules` and `Pending Modules` above
6. Run `npm run dev` to start development server
7. Run `npm run type-check` before any commit
8. Follow naming conventions above
