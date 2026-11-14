# AGENTS.md — EnrolmentDesk Engineering Directives

## Project Overview
EnrolmentDesk is a multi-tenant admissions and enquiry management SaaS platform built for Indian tuition centres and coaching academies.

## Package Manager & Runtime
- **Package Manager**: npm (`npm install`, `npm run dev`, `npm run build`, `npm run type-check`)
- **Runtime**: Node.js 20+ (Linux)
- **Framework**: Next.js 15 (App Router, React 19)

## Commands
| Command | Action |
|---|---|
| `npm run dev` | Start local development server on port 3000 |
| `npm run type-check` | Run TypeScript verification without emit |
| `npm run build` | Next.js production build check |
| `npm run lint` | ESLint verification |
| `npm run db:migrate` | Execute database migrations |
| `npm run seed:demo` | Seed local/demo dataset |

## Architecture & Code Conventions
- **Routing**: Next.js App Router (`src/app/`)
  - `(marketing)`: Public static & dynamic conversion pages
  - `(auth)`: Login, registration, password recovery flows
  - `dashboard`: Authenticated multi-tenant institution workspace
  - `enquire/[slug]`: Public branded admission & lead capture forms
- **Data Layer**: Supabase PostgreSQL with Row Level Security (`tenant_id`) + local fallback provider (`src/lib/data-provider.ts`)
- **Styling**: Tailwind CSS v4, dynamic dark/light mode (`next-themes`), Lucide icons
- **State & Form**: React Server Actions, Server Components, React Hook Form + Zod

## Specialist Agent Roles & Responsibilities
1. **Product Architect**: User journeys, MVP scope boundaries, admissions workflow definitions.
2. **UI/UX & Design Engineer**: Design tokens, high-converting visual hierarchy, motion/responsiveness.
3. **Backend & Database Engineer**: Multi-tenant schemas, RLS isolation, data providers, Server Actions.
4. **Feature Engineer**: Enquiries, demo class scheduling, follow-ups, QR codes, WhatsApp actions.
5. **Security & QA Engineer**: Multi-tenant RLS checks, input validation, acceptance test suites.
6. **Release & Documentation Engineer**: Vercel deployments, CI/CD, documentation lifecycle, git branch integrity.

## Git & Repository Standards
- Dedicated branch: `feat/enrolmentdesk-mvp`
- Never commit secrets or `.env` files.
- Never force-push or overwrite the `main` branch.
