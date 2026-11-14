# Product Specification: EnrolmentDesk

## 1. Vision & Commercial Objective
EnrolmentDesk is an admissions and enquiry operating system built for independent tuition centres, coaching institutes, and local test-prep academies across India (launching in Bengaluru).

### The Problem
Tuition centres currently run admissions across fragmented channels:
- Unorganized WhatsApp chats on personal mobile numbers.
- Paper notebooks and loose inquiry registers at reception.
- Scattered Excel spreadsheets prone to duplicate entries and missed follow-ups.
- Missed demo class confirmations and zero tracking of conversion rates.

### The Solution
A purpose-built, lightweight multi-tenant platform that:
- Centralizes enquiries across walk-ins, phone calls, web forms, and QR scans.
- Tracks parent communication stages (New → Contacted → Demo Scheduled → Converted → Lost).
- Schedules and automates demo-class attendance reminders.
- Generates instant, 1-click WhatsApp follow-ups with customized dynamic templates.
- Provides real-time admission dashboards with conversion analytics.

---

## 2. Target Persona & User Journeys

### Personas
1. **Institute Owner / Director**: Cares about batch occupancy, revenue velocity, staff responsiveness, and admission conversion rates.
2. **Admissions Counselor / Receptionist**: Cares about rapid enquiry logging, parent callback queues, and demo class reminders.
3. **Prospective Parent / Student**: Cares about smooth demo registration, prompt communication, and institute credibility.

---

## 3. Scope & Feature Boundaries (48-Hour Commercial MVP)

### In-Scope (MVP Phase 1)
- **Multi-Tenant Authentication & Onboarding**: Institutional accounts with profile customization (institute name, address, courses, boards).
- **Enquiry Management**: Complete CRUD with status pipelines, academic tags, priority levels, and search/filtering.
- **Demo Class Scheduler**: Scheduling, teacher assignment, status tracking (Scheduled, Attended, Rescheduled, No-Show).
- **Parent Follow-up System**: Scheduled callback tasks, overdue alerts, and log tracking.
- **Instant WhatsApp Communication**: Pre-configured templates with dynamic parameters opening direct WhatsApp Web/app URLs.
- **Public QR & Web Capture**: Standalone branded enquiry form (`/enquire/[slug]`) with downloadable printable QR code.
- **Admissions Analytics**: Conversion rate, pipeline velocity, course demand, and real-time activity stream derived exclusively from genuine records.

### Out-of-Scope (Deferred to Post-MVP)
- Complex integrated payment gateways (Razorpay/Stripe subscriptions).
- Direct multi-teacher payroll management.
- Exam gradebook / student LMS functionality.
