# REHAB+ — DATABASE BLUEPRINT

## 1. Network Structure
- One central organisation.
- Multiple physical clinics.
- Multiple home-service areas.
- One patient may receive services from multiple clinics.
- Each clinic has its own authorised manager and employees.

## 2. User Management
Tables:
- profiles
- roles
- user_roles

Every user must have an authenticated account.
Access must be based on assigned roles and permissions.

## 3. Clinic Management
Tables:
- clinics
- service_areas

Clinic records include:
- Clinic name
- Address
- Contact details
- Manager
- Active status

Service areas must be separate from physical clinic records.

## 4. Employee Management
Tables:
- employees
- employee_clinic_assignments
- therapist_profiles

Store professional qualifications, experience,
employment status and clinic assignments.

## 5. Patient Management
Tables:
- patients
- patient_clinic_assignments
- enquiries

Maintain a central patient identity to avoid duplicate
profiles when patients use multiple clinics.

## 6. Clinical Management
Tables:
- assessments
- clinical_approvals
- treatment_plans
- therapist_assignments
- appointments
- treatment_sessions
- progress_reviews

Clinical approval must be recorded before therapist allocation.

Only authorised clinical team members may approve cases.

## 7. Staff Operations
Tables:
- attendance
- leave_requests
- salary_structures
- payroll
- payroll_adjustments
- salary_payments

Payroll calculations must be reviewed and approved
before payment is recorded.

## 8. Finance
Tables:
- invoices
- payments
- expenses
- financial_transactions

Keep financial records linked to the relevant clinic
and patient or employee where applicable.

## 9. Security
Tables:
- audit_logs

Requirements:
- Clinic-level data isolation.
- Role-based access.
- Secure authentication.
- Protected clinical and financial records.
- Record important changes and approvals.
- Never expose sensitive data through public website code.

## 10. Technical Approach
Database: PostgreSQL through Supabase.

Use unique IDs and relationships between records.
Use secure database policies to restrict access.
Do not use real patient or employee information during testing.
