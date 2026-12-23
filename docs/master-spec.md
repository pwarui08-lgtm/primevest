# PrimeVest master specification

PrimeVest is an investment platform for Kenya, with KES as its monetary display currency. The product is intended for real customers and real-money services only after the owner has confirmed licensing, provider approval and operational readiness. The site must not make unsupported claims about its current regulatory status or services.

## Permanent engineering requirements

- Stack: Next.js App Router, React, TypeScript, Tailwind CSS, Supabase Auth/Postgres and `@supabase/ssr`, npm.
- Do not use Prisma or another ORM.
- Do not invent investment products, performance, returns, partners, testimonials, customer counts or licence claims. Products, performance and other factual offering details must be entered by authorised administrators. Until records exist, show an honest empty state.
- Keep material risk warnings visible. Never promise or imply investment returns.
- Real-money actions are controlled by the server-only `LIVE_PAYMENTS_ENABLED` flag, defaulting to `false`. While false, deposit, investment and withdrawal actions must say “Not yet available” and be rejected by the server. Only the owner may enable the flag after licensing and payment-provider approval.
- Store money using exact PostgreSQL `numeric` types, never floating-point types. Derive balances from an immutable double-entry ledger. Money movements must be atomic, idempotent database functions.
- Enable RLS on every table and use least-privilege grants and policies. Validate inputs and authorize operations on the server. Do not allow users to change their own roles, balances or transaction statuses.
- Keep audit records for privileged and financial actions. Protect identity and tax data.
- Never expose service-role, payment-provider or other secret keys in source, client bundles, logs or Git. Only publishable keys may use `NEXT_PUBLIC_` variables.
- Store SQL in ordered, numbered files under `supabase/sql/`. Never apply SQL on the user's behalf: state the exact file(s) to run in Supabase SQL Editor and wait for confirmation.
- Complete one phase at a time. At each phase boundary run `npm run lint` and `npm run build`, fix failures, commit and push, provide a change summary and test checklist, then stop until the user types `next`.
- Legal pages remain drafts until a qualified Kenyan lawyer reviews and approves them.

## Phase plan

### Phase 1 — Foundation

Set up the existing Next.js project without re-scaffolding, install required packages, establish Tailwind theme tokens, environment examples, Supabase browser/server clients, source structure and project instructions.

### Phase 2 — Public website

Build the responsive public pages and shared navigation/footer. Keep all displayed products sourced from the authorised catalogue, show empty states when no published products exist, and avoid unsupported performance or institutional claims.

### Phase 3 — Authentication

Implement registration, required email verification, login, logout, password reset, secure cookie-based sessions, protected routes and a profiles table (first name, last name, phone and terms acceptance). Create the profile on signup. Keep authorization checks server-side and enforce profile RLS.

### Phase 4 — Customer dashboard

Show the authenticated customer's saved profile name and dashboard values only from authorized ledger records. Include loading and empty states, charts and transactions. Calculate performance only from authorised product and ledger records, with a clear methodology and risk disclosure.

### Phase 5 — KYC, investment products and portfolio

Implement secure ID/KRA PIN uploads and admin review, authorized product management, product risk details and portfolio views. Only verified customers may invest. Use actual authorized records and keep investment actions blocked while live payments are disabled.

### Phase 6 — Deposits, withdrawals and transactions

Implement deposits, withdrawal requests, transaction history and reconciliation. Enforce server-side payment flag checks, no overdrafts, duplicate protection, atomic ledger operations and approval requirements.

### Phase 7 — Administration

Add server-enforced admin roles, customer and product management, two-person approval for withdrawals and balance adjustments, reports and audit logs.

### Phase 8 — Notifications and settings

Add email and in-app notifications, profile editing, password change and notification preferences.

### Phase 9 — Payment provider

Integrate M-Pesa Daraja in sandbox first. Keep production settings server-only, verify callbacks and block duplicate processing.

### Phase 10 — Security and deployment

Review RLS and authorization, add admin MFA, rate limiting, security headers, anti-money-laundering monitoring flags, data-protection controls, backups and tests. Prepare Vercel deployment and a go-live checklist.
