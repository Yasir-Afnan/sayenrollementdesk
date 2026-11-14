# Database Schema Specification: EnrolmentDesk

## 1. Relational Entity Architecture

The EnrolmentDesk database schema is engineered for PostgreSQL (deployed on Supabase) and enforces strict multi-tenancy at the database engine level.

```mermaid
erDiagram
    INSTITUTIONS ||--o{ STAFF_MEMBERS : employs
    INSTITUTIONS ||--o{ COURSES : offers
    COURSES ||--o{ BATCHES : schedules
    INSTITUTIONS ||--o{ ENQUIRIES : manages
    COURSES ||--o{ ENQUIRIES : targets
    BATCHES ||--o{ ENQUIRIES : assigns
    ENQUIRIES ||--o{ FOLLOW_UPS : schedules
    ENQUIRIES ||--o{ DEMO_CLASSES : attends
    ENQUIRIES ||--o{ ENQUIRY_HISTORY : logs
    INSTITUTIONS ||--o{ WHATSAPP_TEMPLATES : defines

    INSTITUTIONS {
        uuid id PK
        text name
        text slug UK
        text address
        text city
        text state
        text phone
        text email
        uuid owner_user_id FK
        timestamptz created_at
    }

    STAFF_MEMBERS {
        uuid id PK
        uuid user_id FK
        uuid institution_id FK
        text role
        text name
        text phone
        boolean is_active
    }

    COURSES {
        uuid id PK
        uuid institution_id FK
        text name
        text academic_level
        numeric fee_amount
        integer duration_months
        boolean is_active
    }

    ENQUIRIES {
        uuid id PK
        uuid institution_id FK
        text student_name
        text parent_name
        text parent_phone
        text parent_email
        text academic_level
        uuid course_id FK
        uuid batch_id FK
        text status
        text source
        text priority
        boolean contact_consent
        timestamptz next_follow_up_date
        timestamptz created_at
    }

    FOLLOW_UPS {
        uuid id PK
        uuid institution_id FK
        uuid enquiry_id FK
        uuid staff_id FK
        timestamptz scheduled_at
        text status
        text notes
        timestamptz completed_at
    }

    DEMO_CLASSES {
        uuid id PK
        uuid institution_id FK
        uuid enquiry_id FK
        uuid course_id FK
        uuid batch_id FK
        date scheduled_date
        time scheduled_time
        text teacher_name
        text status
        text outcome
    }
```

---

## 2. Table Specifications & Indexing Strategy

### A. Indexing Best Practices (`postgresql-table-design`)
1. **Foreign Key Indexes**: Every `institution_id`, `enquiry_id`, `course_id`, and `user_id` column is explicitly indexed with `idx_<table_name>_<column>`.
2. **Access Path Indexes**:
   - `idx_enquiries_status` on `enquiries(status)` for pipeline board filtering.
   - `idx_enquiries_next_follow_up` on `enquiries(next_follow_up_date)` for overdue callback queues.
   - `idx_demos_date` on `demo_classes(scheduled_date)` for calendar agenda lookups.
   - `idx_institutions_slug` on `institutions(slug)` for high-speed public page resolution.

---

## 3. Row Level Security (RLS) Policy Matrix

All core tables have `ROW LEVEL SECURITY` strictly enabled.

```sql
-- Security Definer institution membership resolution
CREATE OR REPLACE FUNCTION get_user_institution_ids()
RETURNS SETOF UUID LANGUAGE sql SECURITY DEFINER STABLE AS $$
  SELECT institution_id FROM staff_members WHERE user_id = auth.uid() AND is_active = true
  UNION
  SELECT id FROM institutions WHERE owner_user_id = auth.uid()
$$;
```

| Table | Policy Name | Command | Rule / Expression |
|---|---|---|---|
| `institutions` | Tenant read isolation | `SELECT` | `id IN (SELECT get_user_institution_ids())` |
| `institutions` | Public info for form | `SELECT` | `true` (slug lookup for `/enquire/:slug`) |
| `enquiries` | Staff view own | `SELECT` | `institution_id IN (SELECT get_user_institution_ids())` |
| `enquiries` | Staff manage own | `INSERT/UPDATE/DELETE` | `institution_id IN (SELECT get_user_institution_ids())` |
| `enquiries` | Public form intake | `INSERT` | `source IN ('QR code', 'Website') AND contact_consent = true` |
| `follow_ups` | Staff view & mutate | `ALL` | `institution_id IN (SELECT get_user_institution_ids())` |
| `demo_classes`| Staff view & mutate | `ALL` | `institution_id IN (SELECT get_user_institution_ids())` |
