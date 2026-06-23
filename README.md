# HRMS Frontend

> **Production-Ready Human Resource Management System**  
> Built with Next.js 15 · TypeScript · Tailwind CSS v4 · Shadcn UI · React Query · Zustand

---

## Tech Stack

| Technology | Version | Role |
|---|---|---|
| Next.js | 16.2.9 (App Router) | Framework |
| React | 19.x | UI Library |
| TypeScript | 5.x (strict) | Type Safety |
| Tailwind CSS | 4.x | Styling |
| Shadcn UI | Latest | Component Library |
| @tanstack/react-query | 5.x | Server State |
| Zustand | 5.x | Client State |
| React Hook Form | 7.x | Form Management |
| Zod | 4.x | Validation |
| Axios | 1.x | HTTP Client |
| Recharts | 3.x | Charts |
| Lucide React | Latest | Icons |
| date-fns | 4.x | Date Utilities |
| next-themes | Latest | Dark/Light Mode |

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npm run type-check

# Lint
npm run lint

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
hrms-frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth pages (login, forgot-password)
│   └── (dashboard)/        # Protected dashboard pages
├── components/
│   ├── ui/                 # Shadcn primitives
│   ├── common/             # Shared components
│   ├── layout/             # Layout components
│   ├── forms/              # Form components
│   ├── cards/              # Card components
│   ├── charts/             # Chart wrappers
│   └── tables/             # Table components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, API client, schemas
├── services/               # API service functions
├── store/                  # Zustand stores
├── types/                  # TypeScript types
└── constants/              # App constants
```

---

## Modules

| Module | Status |
|--------|--------|
| 🏗️ Foundation & Design System | Phase 2 |
| 🔐 Authentication | Phase 3 |
| 📊 Dashboard | Phase 4 |
| 👥 Employee Management | Phase 5 |
| 🕐 Attendance | Phase 6 |
| 🏖️ Leave Management | Phase 7 |
| 💰 Payroll | Phase 8 |
| 📋 Recruitment | Phase 9 |
| ⚙️ Settings & Administration | Phase 10 |

---

## Development Guidelines

- **TypeScript Strict Mode**: Always enabled — no `any` types
- **Component Reuse**: Check existing components before creating new ones
- **State Management**: React Query for server state, Zustand for client state
- **Forms**: Always use React Hook Form + Zod
- **API Calls**: Route through `lib/api.ts` Axios instance
- **Naming**: PascalCase components, camelCase hooks/services, SCREAMING_SNAKE_CASE constants

---

## Documentation

- [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md) — Architecture, components, stores, services
- [`CHANGELOG.md`](./CHANGELOG.md) — Phase history and changes
- [`TODO.md`](./TODO.md) — Phase-based task tracker

---

## License

Private — All rights reserved.
