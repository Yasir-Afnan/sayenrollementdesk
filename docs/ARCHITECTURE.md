# System Architecture: EnrolmentDesk

## 1. High-Level Architecture Overview

EnrolmentDesk is engineered as a modern, high-performance web application utilizing the Next.js 15 App Router and Supabase PostgreSQL.

```mermaid
graph TD
    Client[Browser / Mobile Web] --> Edge[Vercel Edge / CDN]
    Edge --> NextApp[Next.js 15 App Router]
    NextApp --> ServerActions[React Server Actions & Handlers]
    ServerActions --> DataProvider[Hybrid Data Provider Layer]
    DataProvider --> Supabase[(Supabase PostgreSQL + RLS)]
    DataProvider -.Fallback / Offline.-> InMemory[(Secure Memory / Demo Store)]
    NextApp --> PublicForms[/enquire/:slug Branded Form]
    PublicForms --> ServerActions
```

---

## 2. Component Boundaries & Modular Structure

- **Public Marketing Layer (`src/app/(marketing)`)**: High-converting, SEO-optimized static and client-hydrated pages (Home, Features, Pricing, About, Contact).
- **Authentication Layer (`src/app/(auth)`)**: Session handling via Supabase Auth with server-side cookie sessions (`@supabase/ssr`).
- **Institutional Workspace (`src/app/dashboard`)**: Authenticated application surface restricted to authorized institution staff.
- **Public Capture Surfaces (`src/app/enquire/[slug]`)**: Lightweight, high-conversion landing forms for prospective parents scanning QR codes or clicking social links.
- **Data Provider Layer (`src/lib/data-provider.ts`)**: Decoupled interface allowing seamless live Supabase database operation or demo data execution.

---

## 3. Multi-Tenancy & Isolation Model

- Every core database table includes an indexed `tenant_id` foreign key referencing the `institutions` table.
- Row Level Security (RLS) policies enforce that users can only select, insert, update, or delete records matching their active institution membership:
  ```sql
  create policy "Tenants can only access own enquiries"
  on enquiries for all
  using (tenant_id in (select institution_id from institution_members where user_id = auth.uid()));
  ```

---

## 4. API & Data Access Contracts

All client-to-server data interactions are performed via typed React Server Actions (`src/lib/actions/*`):
- `createEnquiry(payload: CreateEnquiryInput): Promise<ActionResult<Enquiry>>`
- `updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<ActionResult<void>>`
- `scheduleDemo(payload: ScheduleDemoInput): Promise<ActionResult<DemoClass>>`
- `logFollowUp(payload: LogFollowUpInput): Promise<ActionResult<FollowUp>>`
