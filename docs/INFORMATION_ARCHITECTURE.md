# Information Architecture & Route Hierarchy: EnrolmentDesk

## 1. Global Sitemap & Route Taxonomy

EnrolmentDesk is architected into three distinct surface areas:
1. **Public Marketing Layer (`(marketing)`)**: High-converting, discoverable public pages.
2. **Authentication Flow (`(auth)`)**: Focused login, registration, and credential recovery.
3. **Institutional Workspace (`dashboard`)**: Multi-tenant operational command centre.
4. **Public Capture Surface (`enquire/[slug]`)**: Dedicated branded lead funnel.

```mermaid
graph TD
    Root["/ (EnrolmentDesk)"] --> Marketing["(marketing)"]
    Root --> Auth["(auth)"]
    Root --> App["dashboard"]
    Root --> PublicCapture["enquire/:slug"]

    Marketing --> M_Home["/ (Landing Page)"]
    Marketing --> M_Features["/features (Feature Tour)"]
    Marketing --> M_Pricing["/pricing (Transparent INR Tiers)"]
    Marketing --> M_About["/about (Mission & Bengaluru Focus)"]
    Marketing --> M_Contact["/contact (Direct Support)"]

    Auth --> A_Login["/login"]
    Auth --> A_Register["/register"]
    Auth --> A_Reset["/reset-password"]

    App --> D_Overview["/dashboard (Admissions KPIs & Feed)"]
    App --> D_Enquiries["/dashboard/enquiries (Pipeline & List)"]
    App --> D_EnquiryDetail["/dashboard/enquiries/:id"]
    App --> D_NewEnquiry["/dashboard/enquiries/new"]
    App --> D_FollowUps["/dashboard/follow-ups (Callback Queue)"]
    App --> D_Demos["/dashboard/demos (Demo Class Schedule)"]
    App --> D_NewDemo["/dashboard/demos/new"]
    App --> D_WhatsApp["/dashboard/whatsapp (1-Click Templates)"]
    App --> D_QRCapture["/dashboard/qr-capture (Printable Counter QR)"]
    App --> D_Settings["/dashboard/settings (Institute & Courses)"]
```

---

## 2. Navigation Architecture & Header/Sidebar Matrix

### A. Marketing Navigation
- **Top Navigation**: Logo, Features, Pricing, About, Contact, [Theme Toggle], [Sign In], [Get Started CTA].
- **Footer**: Brand statement, quick links, legal/privacy notes, contact info (Bengaluru, Karnataka).

### B. Workspace Dashboard Navigation
- **Collapsible / Responsive Sidebar**:
  - **Overview**: Real-time admission metrics and recent activity feed.
  - **Enquiries**: Master student intake list with stage filter chips.
  - **Follow-ups**: Priority-ordered parent callbacks with overdue alerts.
  - **Demo Classes**: Scheduled trial lessons, attendance tracking, and outcomes.
  - **WhatsApp Hub**: 1-click WhatsApp message composer with dynamic variables.
  - **QR Capture**: Downloadable high-resolution QR codes for counter display.
  - **Settings**: Institute profile, course catalog, and user preferences.
- **Top Header Utility Bar**:
  - Active Institute Name & Branch tag.
  - Global Search (Student Name, Parent Phone).
  - Quick Action `+ New Enquiry` button.
  - Dark/Light Mode Switcher.
  - User Avatar & Logout Dropdown.
