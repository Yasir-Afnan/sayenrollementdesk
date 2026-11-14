# User Journeys & Roles: EnrolmentDesk

## 1. Primary Actors & Objectives

| Actor | Profile & Context | Core Objectives | Pain Points Solved |
|---|---|---|---|
| **Institute Owner / Director** | Proprietor of tuition centre (50–500 students) in Bengaluru | Maximize batch enrollment, monitor counselor follow-ups, prevent lost leads, evaluate revenue | Eliminates blind spots from unlogged walk-ins and phone calls. |
| **Admissions Counselor / Receptionist** | Front-desk coordinator managing incoming parent calls & walk-ins | Rapid enquiry logging, scheduling demo classes, 1-click WhatsApp messaging, follow-up queue execution | Eliminates loose register notes, manual WhatsApp copy-pasting, and missed callbacks. |
| **Prospective Parent / Student** | Parent evaluating academic support (CBSE, ICSE, Karnataka State Board, JEE/NEET) | Quick enquiry submission, immediate demo class confirmation, clear fee & schedule details | Replaces slow responses with immediate digital acknowledgment and WhatsApp confirmations. |

---

## 2. End-to-End User Journey Maps

```mermaid
journey
    title Admissions Lifecycle in EnrolmentDesk
    section 1. Capture
      Parent scans QR or visits link: 5: Parent
      Submits student & course details: 5: Parent
      Receptionist logs walk-in / phone call: 5: Counselor
    section 2. Engagement
      Automated instant acknowledgement sent: 5: Counselor, Parent
      Counselor calls parent from follow-up queue: 4: Counselor
      Counselor sends WhatsApp course brochure: 5: Counselor
    section 3. Evaluation
      Schedule free demo class with teacher & batch: 5: Counselor
      Parent receives demo calendar & WhatsApp reminder: 5: Parent
      Student attends demo session: 4: Student, Parent
    section 4. Conversion
      Counselor logs demo outcome (Attended / Enrolled): 5: Counselor
      Institute Owner tracks conversion rate on Dashboard: 5: Owner
```

---

## 3. Step-by-Step Operational Workflows

### Journey A: Institute Owner Setup & Oversight
1. **Onboarding**: Owner registers account, enters institute name (e.g., "Apex Academy, Jayanagar"), uploads logo, sets phone number and address.
2. **Course Configuration**: Adds courses (e.g., Class 10 CBSE Maths & Science, Class 12 NEET Physics) with fees and target batch sizes.
3. **Daily Executive Review**:
   - Opens Dashboard Overview.
   - Observes total enquiries (e.g., 42 this month), demo completion rate (78%), and confirmed admissions (18).
   - Filters by date range (Today, This Week, This Month).
   - Flags overdue follow-ups for receptionist review.

### Journey B: Receptionist Daily Operations
1. **Enquiry Intake**:
   - Walk-in parent arrives: Receptionist clicks `+ New Enquiry` (or presses shortcut).
   - Enters Student Name, Parent Name, Phone (+91), Class/Grade, Course interest, and Lead Source (Walk-in / Phone / Referral / Web).
   - Adds immediate notes: *"Parent wants weekend batch for Class 10 CBSE Math."*
2. **1-Click WhatsApp Dispatch**:
   - Clicks "Send WhatsApp Welcome" button.
   - Pre-formatted dynamic greeting opens directly in WhatsApp Web with parent's phone number pre-filled.
3. **Demo Scheduling**:
   - Clicks "Schedule Demo". Selects Date, Time, Teacher, and Course.
   - Demo class state moves to `Scheduled`.
4. **Follow-Up Execution**:
   - Navigates to `/dashboard/follow-ups`.
   - Views pending list sorted by priority and due date.
   - Completes follow-up call, updates status to `Converted - Enrolled` or schedules next reminder.

### Journey C: Parent Public Self-Enquiry
1. **Discovery**: Parent spots EnrolmentDesk QR code on tuition center reception counter, flyer, or WhatsApp status.
2. **Form Interaction**: Scans QR code → lands on `/enquire/apex-academy`.
3. **Submission**: Selects Child's Class, Target Subject/Exam, enters Phone Number, and clicks "Request Demo Class".
4. **Instant Response**: Form confirms instant receipt and displays institute contact details. Lead is instantly visible on Receptionist's dashboard as `New`.
