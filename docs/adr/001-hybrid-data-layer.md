# Architecture Decision Record 001: Hybrid Data Layer (Supabase + Deterministic Fallback)

## Context
EnrolmentDesk targets small educational institutions in India. For testing, product demonstrations, offline sales demos, and commercial evaluations, the application must be capable of presenting a realistic experience immediately while supporting production multi-tenant database operations via Supabase PostgreSQL.

## Decision
We established a unified data access abstraction (`src/lib/data-provider.ts`). 
- When Supabase environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`) are configured and connected, the provider queries live Supabase tables with Row Level Security.
- If credentials are empty or the user runs in demo evaluation mode, the provider smoothly falls back to a deterministic, in-memory mock store populated with structured demo records.

## Consequences
- **Positive**: Zero-friction setup for new developer onboarding, instant sales presentations without remote DB dependencies, seamless transition to production without changing UI components.
- **Negative**: Requires maintaining data contract parity between the Supabase SQL schema and the local mock store.
