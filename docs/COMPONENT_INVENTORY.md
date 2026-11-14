# Component Inventory & Design QA Checklist: EnrolmentDesk

## 1. Core Reusable Component Inventory

| Component Name | File Path | Props & Variants | Used Surfaces |
|---|---|---|---|
| `Button` | `src/components/ui/button.tsx` | `variant`: primary, secondary, outline, ghost, destructive, whatsapp; `size`: sm, md, lg | Everywhere |
| `Badge` | `src/components/ui/badge.tsx` | `status`: new, contacted, demo_scheduled, converted, lost | Enquiries, Demos, Activity |
| `Card` | `src/components/ui/card.tsx` | Standard card container with Header, Title, Content, Footer | Dashboard, Settings, Forms |
| `Sidebar` | `src/components/dashboard/sidebar.tsx` | Collapsible state, active route highlight, mobile drawer | Authenticated Workspace |
| `Header` | `src/components/dashboard/header.tsx` | Search bar, institute picker, quick create, theme toggle | Authenticated Workspace |
| `StatCard` | `src/components/dashboard/stat-card.tsx` | Title, value, change percentage, icon, trend indicator | Dashboard Overview |
| `EnquiryTable` | `src/components/enquiries/enquiry-table.tsx` | Data source, columns, pagination, inline status changer | Enquiries list, Dashboard |
| `FollowUpList` | `src/components/follow-ups/follow-up-list.tsx`| Overdue badges, quick WhatsApp link, complete action | Follow-up queue |
| `DemoCalendar` | `src/components/demos/demo-calendar.tsx` | Day/Week/List views, teacher tags, outcome modal | Demo Class Schedule |
| `WhatsAppComposer` | `src/components/whatsapp/whatsapp-composer.tsx` | Template selector, dynamic preview, direct web trigger | WhatsApp Hub & Details |
| `QRCodeCard` | `src/components/qr/qr-code-card.tsx` | Slug, high-res canvas, SVG/PNG download, print view | Counter Lead Capture |
| `ThemeToggle` | `src/components/theme/theme-toggle.tsx` | System, light, dark toggler with smooth transition | Top navigation & headers |

---

## 2. Design QA Checklist (Skill: `design-qa-checklist`)

### A. Layout & Structure
- [x] Responsive layout collapses smoothly from 4K/Desktop (1440px) down to Mobile (375px).
- [x] Sticky headers maintain consistent elevation without content overlap.
- [x] Sidebar collapses to a slide-over mobile drawer on viewports `< 768px`.
- [x] Form inputs do not cause horizontal scrolling on mobile keyboards.

### B. Contrast & Typography
- [x] Text contrasts adhere to WCAG 2.1 AA (minimum 4.5:1 for body copy, 3:1 for large text).
- [x] Headings follow semantic hierarchy (`h1` → `h2` → `h3`) with consistent line-heights.
- [x] Tabular numeric data uses tabular-nums for aligned digits and financial values.

### C. State Handling
- [x] Every list and table includes an informative Empty State with a primary action button.
- [x] Every form submit button exhibits a loading spinner and disables during flight.
- [x] Status colors are supplemented by semantic icons (sparkles, checkmarks, calendars) for color-blind accessibility.

### D. Dark Mode Parity
- [x] Both Light and Dark modes tested without hardcoded white backgrounds or unreadable dark text.
- [x] Borders remain subtle in Dark Mode (`border-slate-800` / `border-gray-800`) rather than jarring white lines.
