# Security Model & Privacy Architecture: EnrolmentDesk

## 1. Threat Model & Boundaries

EnrolmentDesk handles prospective student records, guardian contact details, and institutional operational metrics.

### Key Threats & Mitigations

| Threat | Attack Vector | EnrolmentDesk Mitigation |
|---|---|---|
| **Cross-Tenant Data Leakage** | Malicious actor passes another institution's `institution_id` in API calls | PostgreSQL Row Level Security (`tenant_id IN (get_user_institution_ids())`) evaluates at query execution time. Client parameters are untrusted. |
| **Public Endpoint Abuse** | Spammer floods public `/enquire/[slug]` lead capture form | Server Action validation with Zod (`createEnquirySchema`), required `contact_consent: true`, and client submission rate limiting. |
| **Credential & Secret Exposure** | API keys or Supabase service roles leaked to browser bundle | Clear separation between `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public client) and `SUPABASE_SERVICE_ROLE_KEY` (server-only). Next.js enforces this boundary. |
| **Children's PII Exposure** | Minor student contact information exposed publicly | The public form collects student name and grade, while all phone numbers and email communication target the adult guardian/parent. |

---

## 2. Indian Data Privacy Compliance (DPDP Act)

In alignment with India's **Digital Personal Data Protection (DPDP) Act**:
- **Explicit Consent**: Public enquiry submissions require active checkbox consent (`contact_consent = true`) recording timestamp and ip/source.
- **Purpose Limitation**: Data collected from prospective parents is strictly scoped to admissions communication and demo class scheduling.
- **Data Minimization**: No extraneous identifiers (Aadhaar, financial accounts) are ever requested or stored.
