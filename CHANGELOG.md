# CHANGELOG.md

All notable changes to the HRMS Frontend project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

---

## [0.1.1] — 2026-06-24 — Phase 1: Build Fixes

### Fixed
- **Google Fonts build failure**: Removed all `next/font/google` imports from `app/layout.tsx`. Turbopack always fetches Google Fonts at build time and fails in sandboxed/offline CI environments. Replaced with a CSS system font stack (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, etc.) defined directly in `globals.css` via `--font-sans` and `--font-mono` CSS custom properties.
- **`optimizeFonts` invalid config**: Removed non-existent `optimizeFonts` key from `next.config.ts` — caused `TS2353` type error.
- **`eslint` / `typescript` invalid config**: Removed both keys from `next.config.ts` — Next.js 16 removed these from the `NextConfig` type entirely (now handled via CLI flags).
- **`next.config.ts`**: Simplified to a clean empty config object `{}` which is the correct pattern for Next.js 16.

### Added
- **HRMS color palette** in `globals.css`: Replaced default Shadcn neutral gray with an indigo-primary palette using OKLCH color space, with full light and dark theme variants.
- **Premium system font stack**: `--font-sans` and `--font-mono` CSS variables set globally, covering all major OS/browser font renderers.
- **Custom scrollbar styles**: Thin, rounded scrollbar for WebKit browsers.
- **Focus ring styles**: Accessible `:focus-visible` with `outline-ring` applied globally.

### Verification
- ✅ `npm run lint` — 0 errors
- ✅ `npm run type-check` — 0 errors  
- ✅ `npm run build` — Successful (4 static pages generated)

---

## [0.1.0] — 2026-06-24 — Phase 1: Project Analysis & Scaffold

### Added
- **Project Scaffold**: Created Next.js 15 (v16.2.9) application with TypeScript, Tailwind CSS v4, and ESLint via `create-next-app`
- **Core Dependencies**:
  - `@tanstack/react-query` ^5.101.1 + devtools — server state management
  - `zustand` ^5.0.14 — client state management
  - `react-hook-form` ^7.80.0 + `@hookform/resolvers` — form management
  - `zod` ^4.4.3 — schema validation
  - `axios` ^1.18.1 — HTTP client
  - `date-fns` ^4.4.0 — date utilities
  - `recharts` ^3.9.0 — charts
  - `lucide-react` ^1.21.0 — icons
  - `next-themes` ^0.4.6 — dark/light mode
  - `class-variance-authority`, `clsx`, `tailwind-merge` — styling utilities
  - `sonner` ^2.0.7 — toast notifications
  - `cmdk` ^1.1.1 — command palette
  - `react-day-picker` ^10.0.1 — date picker
- **Radix UI Primitives**: All required @radix-ui/* packages for Shadcn components
- **Shadcn UI**: Initialized with Tailwind CSS v4 support
  - 28 components installed: badge, card, input, label, select, separator, skeleton, table, tabs, sonner, avatar, dropdown-menu, dialog, alert-dialog, progress, switch, checkbox, radio-group, scroll-area, tooltip, popover, accordion, navigation-menu, sheet, command, calendar, textarea, input-group, button
- **Folder Structure**: Created all required directories:
  - `components/{common,forms,layout,cards,charts,tables}/`
  - `hooks/`, `lib/validations/`, `services/`, `store/`, `types/`, `constants/`
  - `app/(auth)/{login,forgot-password,reset-password}/`
  - `app/(dashboard)/{employees,attendance,leave,payroll,recruitment,settings}/`
- **Scripts**: Added `type-check` (tsc --noEmit) and `lint:fix` to package.json
- **Documentation**:
  - `PROJECT_CONTEXT.md` — Architecture, components, services, known issues
  - `CHANGELOG.md` — This file
  - `TODO.md` — Phase-based task checklist
  - `README.md` — Updated with project info

### Configuration
- **TypeScript**: `strict: true` enabled in tsconfig.json
- **Tailwind CSS v4**: OKLCH color tokens, Shadcn theme variables configured in globals.css
- **Shadcn**: `components.json` created with default slate theme, CSS variables enabled
- **Path Alias**: `@/*` maps to project root

### Architecture Decisions
- **App Router**: Using Next.js App Router (not Pages Router) for all routing
- **Route Groups**: `(auth)` and `(dashboard)` groups for separate layouts without URL segments
- **State Management**: React Query for server state, Zustand for client state (no Redux)
- **Styling**: Shadcn UI components + Tailwind utilities, no inline styles
- **Forms**: React Hook Form + Zod for all forms (no Formik, no custom validation)

### Known Issues Discovered
- `@radix-ui/react-badge` does not exist — badge is CSS-only in Shadcn
- `shadcn-ui` CLI is deprecated; must use `npx shadcn@latest`
- Zod v4 has breaking API changes from v3 — check migration guide
- Next.js is at 16.2.9 (ahead of v15 naming but functionally Next.js 15 era App Router)

---

## Phase History

| Phase | Version | Date | Status |
|-------|---------|------|--------|
| 1 — Project Analysis | 0.1.0 | 2026-06-24 | ✅ Complete |
| 2 — Foundation & Design System | 0.2.0 | — | 🔴 Pending |
| 3 — Authentication Module | 0.3.0 | — | 🔴 Pending |
| 4 — Dashboard Module | 0.4.0 | — | 🔴 Pending |
| 5 — Employee Module | 0.5.0 | — | 🔴 Pending |
| 6 — Attendance Module | 0.6.0 | — | 🔴 Pending |
| 7 — Leave Management | 0.7.0 | — | 🔴 Pending |
| 8 — Payroll Module | 0.8.0 | — | 🔴 Pending |
| 9 — Recruitment Module | 0.9.0 | — | 🔴 Pending |
| 10 — Settings & Administration | 1.0.0 | — | 🔴 Pending |
