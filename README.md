# Involtrix Technology — Hardware Engineering Agency Website

Full-stack Next.js (App Router + TypeScript) website for **Involtrix Technology**, built on a crisp white canvas using the exact cyan → azure → cobalt → indigo → violet spectrum from the brand logo.

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Home — Interactive hexagonal hardware stack, metrics, capabilities, scroll-linked architecture showcase, representative programs, delivery process |
| `/about` | About Us — Engineering mission, signal integrity oscilloscope bench, operating principles, multidisciplinary pods, lab infrastructure |
| `/services` | Services — Full 6-discipline matrix (PCB Design, Embedded Firmware, IoT/RF, Enclosure CAD, Prototyping, DFM/Compliance), engagement models, FAQ |
| `/contact` | Contact Us — Validated project enquiry form with `?service=` prefill, honeypot anti-spam, rate limiting, and `IVX-YYYY-XXXXXX` reference receipt |
| `/admin/login` | Admin Login — Secure bcrypt + HttpOnly DB-backed session authentication |
| `/admin` | Admin Console — Enquiry KPIs, search, status/priority/service filters, sorting, pagination, slide-over detail & notes drawer, inline delete confirmation, and CSV export |

## Database Isolation (cPanel phpMyAdmin)

Only tables prefixed with `involtrix_` are created or touched. Existing tables in the database are never altered, read, or dropped:

- `involtrix_admins` — Admin credentials (bcrypt cost 12) and brute-force lockout state
- `involtrix_sessions` — Server-side opaque session tokens (SHA-256 hashed)
- `involtrix_enquiries` — Contact form submissions, triage status, priority, and internal notes
- `involtrix_audit_logs` — Audit trail of logins, enquiry updates, deletes, and CSV exports

A standalone phpMyAdmin-compatible SQL script is provided at [database/involtrix_schema.sql](./database/involtrix_schema.sql).

## Security Highlights

- **Parameterized SQL (`mysql2/promise`)** across every query — zero string interpolation
- **Password hashing** via `bcryptjs` (cost 12) with constant-time dummy compare for unknown usernames
- **Account lockout** after 5 failed login attempts (15-minute cooldown) + per-IP rate limiting
- **Opaque session tokens** stored as SHA-256 hashes in MySQL with `HttpOnly`, `SameSite=Lax`, and automatic `Secure` flag over HTTPS
- **Same-origin CSRF checks** + JSON content-type enforcement on mutating endpoints
- **Zod validation** on every API input + hidden honeypot field on Contact form
- **CSV formula-injection neutralization** on admin exports
- **Security headers** (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security`, `Cache-Control: no-store` on admin/auth APIs)

## Setup & Commands

1. Copy `.env.example` to `.env.local` and configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`, `SESSION_SECRET`, `ADMIN_INITIAL_USER`, and `ADMIN_INITIAL_PASSWORD`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the isolated `involtrix_*` tables and seed the admin account (safe to re-run):
   ```bash
   npm run db:init
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
5. Production build:
   ```bash
   npm run build
   npm run start
   ```

> **Note for cPanel MySQL**: If connecting from a local workstation or external host (such as Vercel), add your outbound IP to **Remote MySQL®** in cPanel.
