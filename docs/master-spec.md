# PrimeVest master specification

PrimeVest is intended to become a real-money investment management platform operating in Kenya, with Kenyan Shillings (KES) as its primary currency. Its architecture must support genuine customer accounts, authorized investment products, verified payments, investment records, withdrawals and payouts, financial reporting, notifications and complete audit trails.

Developing the software does not establish that PrimeVest is licensed or authorized to collect or manage customer funds. Live financial operations must remain disabled until the required legal, regulatory, safeguarding and payment-provider approvals have been independently verified.

## Permanent engineering requirements

### Customer experience and navigation

- The unauthenticated welcome screen is the first screen and contains only the PrimeVest logo and name, the tagline “Invest Smart. Build Tomorrow.”, a Sign In button and a Create Account button. Do not put investment statistics, product listings, profit figures, charts, market information, promotional cards, a dashboard, or additional content on this screen.
- Sign In opens the login form; Create Account opens the registration form. Keep both forms simple, secure, accessible and responsive, and use Supabase Auth.
- After successful authentication, including any required email verification, direct customers to the authenticated available-products page. Do not redirect them to the welcome screen or combine the welcome screen with the dashboard.
- The authenticated products page lists only genuine, approved products. Cards show the product name, short description, minimum investment in KES, duration, clearly explained terms and conditions, relevant risks and a View Details action. Show an honest empty state when no approved products are available.
- Each product has a dedicated details page showing its full description, investment terms, risks, fees, eligibility requirements and other relevant information. Do not invent missing product information or returns.
- Keep the customer dashboard separate from the welcome and authentication screens. It is an authenticated area for account overview, selected or active investments, deposit and withdrawal histories, transaction history and account settings. Display only authorized data from genuine records.
- Preserve the PrimeVest palette: deep navy `#07143F`, royal blue `#174BFF`, cyan `#18B8F2`, gold `#FFC928`, white `#FFFFFF` and light grey `#F4F6FC`. Use readable typography, accessible contrast, simple navigation, responsive layouts and consistent spacing.

### Technology and project conventions

- Use the established stack: Next.js App Router, React, TypeScript, Tailwind CSS, Supabase PostgreSQL and Auth, `@supabase/supabase-js`, `@supabase/ssr`, Lucide React, Recharts, npm and Vercel.
- Never use Prisma or another ORM. Use the Supabase JavaScript client and version-controlled SQL scripts under `supabase/sql/`.
- Follow the installed versions and repository conventions. Do not re-scaffold the existing application.

### Separated environments and live-operation controls

- Maintain separate development/test and production environments, including separate Supabase projects, payment-provider credentials, customer accounts and transaction data. Never copy test transactions into production or represent test data as genuine financial activity.
- Development uses sandbox payment integrations, test accounts and clearly labelled test transactions. Simulated investment performance is permitted only in development and must be clearly labelled.
- Production uses genuine customer accounts, authorized payment integrations, verified deposits, legitimate investment records and approved payout processing. Never use simulated performance or test transactions as production data.
- The server-only `LIVE_PAYMENTS_ENABLED` flag must default to `false` and fail closed if missing or invalid. While disabled, deposit, investment and withdrawal actions must clearly say “Not yet available” and be rejected by the server.
- Keep live operations disabled until the required Kenyan regulatory authorization, legal structure, customer-fund safeguards and approval from the relevant payment provider for this specific business model have been independently verified. Do not treat provider availability as business-model approval. Only the owner may change the server-side live-operation setting after those checks.
- Never put live payment credentials in development environments, browser code or client-visible configuration. Never use a frontend success message as evidence of payment.

### Products, performance and disclosures

- Do not invent investment products, performance, returns, partners, testimonials, customer counts or licence claims. Product and performance information must come from genuine, documented records entered or approved by authorized administrators. Show honest empty states when records do not exist.
- Product records must support a name, description, category, minimum and maximum investment, duration, risk information, documented return methodology where applicable, fees and charges, terms and conditions, and status.
- Never promise or imply guaranteed returns. Explain material risks and disclose how any reported performance is calculated and sourced.
- Do not advertise a company as a partner without genuine authorization and documented partnership. All legal pages and regulatory statements remain drafts until reviewed and approved by qualified Kenyan counsel.

### Payments and transaction verification

- Paystack is the preferred payment provider. Support M-Pesa where the provider, PrimeVest's business model and applicable approvals permit it.
- Initiate payment requests and verify their status through trusted server-side provider APIs. Validate webhook authenticity using the provider's documented signature-verification method and verify relevant payment details server-side before recording a deposit.
- Use unique provider references, idempotency controls and database constraints to prevent duplicate deposits, webhook processing and payouts. Treat callbacks as untrusted until authenticated and verified.
- Support reconciliation between provider records and PrimeVest's financial records. Record payment references, statuses, timestamps and audit details without storing unnecessary sensitive payment data.
- Payouts require server-side authorization and the configured approval process. No client request or provider response alone may bypass approval or directly alter a customer balance.
- Payment secrets, webhook signing secrets and service-role keys must remain server-only, outside source control, logs and client bundles.

### Financial accounting and data integrity

- Record every financial movement through an immutable, double-entry ledger. Never permit arbitrary balance edits or user-controlled transaction statuses.
- Derive balances and financial statements from ledger entries and authorized investment records; do not fabricate customer balances, deposits, profits or performance.
- Use integer minor currency units for KES amounts where appropriate (KES cents), with checked conversions and bounds. Use exact PostgreSQL `numeric` for values that require fixed-precision fractions, such as rates or unit quantities. Never use floating-point types for money.
- Execute related financial operations atomically in database transactions or carefully authorized database functions. Require idempotency for retried operations and enforce uniqueness for external references.
- Keep customer-fund accounts, platform-fund accounts and investment records distinguishable in the accounting model. Document the meaning of ledger accounts and the source of each posting.
- Record transaction references, approvals, reversals and adjustments. Corrections must use auditable compensating entries; never rewrite or delete posted ledger history.
- Maintain complete audit history for financial and privileged actions. Provide transparent statements and reports derived from authoritative records.

### Security, authorization and compliance

- Enable Row Level Security (RLS) on every applicable table and use least-privilege grants and policies. Validate inputs and authorize operations on the server.
- Do not allow customers to change their own roles, balances, ledger entries, payment verification state or transaction status. Enforce administrative roles on the server and audit privileged actions.
- Store identity and tax information with appropriate access controls. Implement customer identification and verification where required, anti-fraud and applicable anti-money-laundering controls, complaint handling and dispute records.
- Design for Kenyan data-protection obligations, customer-fund safeguarding, appropriate financial records and reporting, backup and recovery, and transparent customer disclosures. Obtain qualified advice for legal and regulatory interpretation.
- Never expose Supabase service-role keys, payment-provider secrets or other secret keys in browser code, logs, source control or chat. Only intentionally public publishable keys may use `NEXT_PUBLIC_` variables.

### Database workflow and phase completion

- Store database changes as ordered, numbered SQL files under `supabase/sql/`. State exactly which files the user must run in the Supabase SQL Editor and wait for confirmation. Do not run or apply database SQL on the user's behalf.
- Complete one phase at a time. At each phase boundary run `npm run lint` and `npm run build`, fix failures, commit and push, explain the changes, provide a test checklist, and stop until the user types `next`.

## Phase plan

### Phase 1 — Foundation

Maintain the existing Next.js project without re-scaffolding. Establish dependencies, Tailwind theme tokens, environment examples, Supabase browser/server clients, source structure and project instructions. Keep secrets out of Git and verify the app runs locally. Do not add later-phase pages or features during foundation work.

### Phase 2 — Public website

Build the minimal welcome screen and the requested responsive experience. Keep the welcome screen limited to the brand, tagline and Sign In/Create Account actions. Product browsing and details belong in the authenticated products area, not on the welcome screen. Source offerings and factual claims from authorized records, show an empty state when no approved products exist, and avoid unsupported performance, partnership, customer-count or licensing claims.

### Phase 3 — Authentication

Implement registration, required email verification, login, logout, password reset, secure cookie-based sessions, protected routes and a profiles table (first name, last name, phone and terms acceptance). Create the profile on signup. Keep authorization checks server-side and enforce profile RLS. After successful authentication and required verification, redirect customers to the authenticated available-products page.

### Phase 4 — Customer dashboard

Show the authenticated customer's saved profile name and dashboard values only from authorized ledger, payment and investment records. Include loading and empty states, charts and transaction history. Calculate and explain performance only from legitimate authorized records and a documented methodology. Clearly identify development/test data and never show it as production financial data.

### Phase 5 — KYC, investment products and portfolio

Implement secure identity and KRA PIN uploads with admin review, authorized product management, dedicated product details and portfolio views. Product cards and details must show the required approved terms, minimum investment in KES, duration, fees, eligibility and risks. Only appropriately verified customers may invest when the relevant operation is authorized and enabled. Store actual product and investment records; show risk disclosures and do not invent returns.

### Phase 6 — Deposits, withdrawals and transactions

Implement verified deposits, withdrawal requests, transaction history and reconciliation. Enforce server-side live-operation checks, no overdrafts, duplicate protection, atomic ledger operations and required payout approvals. Clearly distinguish sandbox transactions from production transactions.

### Phase 7 — Administration

Add server-enforced admin roles, customer and product management, two-person approval for withdrawals and balance adjustments, financial reports and audit logs. Restrict access to sensitive identity and financial data and record privileged actions.

### Phase 8 — Notifications and settings

Add customer email and in-app notifications, profile editing, password change and notification preferences. Do not include secrets or unnecessary sensitive data in notification content.

### Phase 9 — Payment provider integrations

Integrate Paystack as the preferred provider and M-Pesa where available and specifically authorized. Begin in sandbox with test accounts and clearly labelled transactions. Implement server-side initiation and verification, authenticated webhooks, idempotency, duplicate prevention, reconciliation and approved payouts. Do not activate production payment credentials or live operations before all required approvals and safeguards are verified.

### Phase 10 — Security, compliance and financial-integrity testing

Review RLS and authorization; add admin MFA, rate limiting, security headers, anti-fraud and applicable AML monitoring flags, data-protection controls, backups and recovery procedures. Test ledger invariants, idempotency, payment verification, payout approvals, access controls and environment separation.

### Phase 11 — Production deployment and go-live readiness

Prepare separate Vercel and Supabase production environments, secure server-side production secrets, operational monitoring, incident response, backup restoration, reconciliation and customer-support procedures. Complete a documented go-live checklist covering licensing, legal structure, customer-fund safeguards, provider approval for the specific business model, regulatory obligations, security tests and customer disclosures. Keep live financial operations disabled until every required item is independently verified and explicitly approved by the owner.
