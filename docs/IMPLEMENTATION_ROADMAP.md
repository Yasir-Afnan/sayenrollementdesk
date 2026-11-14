# EnrolmentDesk Implementation Roadmap (10 Phases)

| Phase | Phase Name | Description | Key Deliverables | Status |
|:---:|:---|:---|:---|:---:|
| **01** | **Repository Reconnaissance & Agent Orchestration** | Inspect existing repo, verify tools & skills, configure agent directives and foundational architecture docs. | `AGENTS.md`, `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/AGENT_WORKLOG.md` | **COMPLETED** |
| **02** | **Design System & Visual Foundation** | Implement typography, color palette, dark/light theme, design tokens, and core UI component primitives. | `docs/DESIGN_SYSTEM.md`, theme tokens, component library polish | Ready |
| **03** | **Marketing Website & Public Conversion Surface** | Premium landing page, features showcase, dynamic pricing calculator, FAQ, and contact funnel. | Responsive marketing routes, high-converting hero & CTA | Scheduled |
| **04** | **Data Architecture & Multi-Tenant Backend** | Supabase database schema, RLS policies, tenant isolation verification, and seed fixtures. | `docs/DATABASE_SCHEMA.md`, `001_initial_schema.sql`, migration tests | Scheduled |
| **05** | **Authentication, Onboarding & Institution Setup** | Auth flows, password reset, institute onboarding wizard, course and batch configurator. | Auth routes, institution settings, profile state management | Scheduled |
| **06** | **Enquiry Management Pipeline (CRUD)** | Comprehensive enquiry lifecycle: walk-ins, phone calls, web leads, status transitions, search/filters. | Pipeline boards, enquiry modals, timeline logs | Scheduled |
| **07** | **Demo Class Scheduling & Follow-Up System** | Demo class scheduler, calendar view, reminder alerts, and automated follow-up queues. | Demo booking flows, follow-up notifications, calendar view | Scheduled |
| **08** | **Parent Communication & WhatsApp Hub** | 1-click WhatsApp message dispatch with pre-filled dynamic templates, call logs, SMS ready hooks. | WhatsApp template manager, instant dispatch URLs | Scheduled |
| **09** | **Public Lead Capture & QR Generator** | Branded public registration page (`/enquire/[slug]`) and printable high-res QR code generator. | Public lead intake form, QR code export suite | Scheduled |
| **10** | **Analytics, QA & Commercial Deployment** | Real-time conversion metrics, end-to-end testing, security audit, Vercel deployment verification. | `docs/TEST_PLAN.md`, `docs/DEPLOYMENT.md`, production release | Scheduled |
