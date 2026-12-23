# PrimeVest engineering instructions

## Stack and product

- Preserve the established stack: Next.js App Router, React, TypeScript, Tailwind CSS, Supabase PostgreSQL and Auth, `@supabase/supabase-js`, `@supabase/ssr`, Lucide React, Recharts, npm and Vercel. Follow installed versions and repository conventions; do not re-scaffold the project.
- Never use Prisma or another ORM.
- PrimeVest is intended for Kenya and uses KES as its primary currency.
- Do not invent investment products, performance, returns, partners, testimonials, customer counts or licence claims. Product and performance information must come from genuine, documented records entered or approved by authorised administrators. Show a clear empty state when no approved products exist.
- Display relevant risk warnings. Never promise or imply guaranteed returns.

## Required customer experience

- The unauthenticated first screen contains only the PrimeVest logo and name, the tagline “Invest Smart. Build Tomorrow.”, a Sign In button and a Create Account button. Do not display statistics, products, profits, charts, market information, promotional cards or a dashboard on this screen.
- Sign In opens the login form; Create Account opens the registration form. Keep forms simple, secure, accessible and mobile-responsive, using Supabase Auth.
- After successful authentication and any required email verification, redirect customers to the authenticated available-products page.
- Show only genuine, approved products. Product cards include the name, short description, minimum investment in KES, duration, clearly explained terms and conditions, relevant risks and a View Details action. Each product has a dedicated details page with full description, terms, risks, fees, eligibility and other relevant information. Never fabricate missing details or returns.
- Keep the customer dashboard separate from the welcome/login screen and limit it to authenticated customers. Its account overview, investments, deposit/withdrawal histories, transaction history and settings must use authorised records.
- Preserve the brand colours: navy `#07143F`, royal blue `#174BFF`, cyan `#18B8F2`, gold `#FFC928`, white `#FFFFFF` and light grey `#F4F6FC`. Use readable typography, accessible contrast, simple navigation, responsive layouts and consistent spacing.

## Environments and financial operations

- Keep development/testing separate from production, including Supabase projects, payment credentials, accounts and transactions. Development uses sandbox integrations and clearly labelled test transactions; simulated performance is development-only. Never mix test and genuine production data.
- Real-money actions must be disabled by default behind the server-only `LIVE_PAYMENTS_ENABLED` flag. The default is `false` and the flag must fail closed; while disabled, deposit, investment and withdrawal requests must display “Not yet available” and be rejected server-side.
- Only the project owner may enable live payments after required legal, regulatory, safeguarding and payment-provider approval for PrimeVest's specific business model has been verified. Provider availability alone is not approval.
- Paystack is the preferred payment provider; support M-Pesa where available and specifically authorized. Verify payments server-side, authenticate webhooks, reconcile records and prevent duplicate processing. A frontend success message is never proof of payment.
- Store KES money in integer minor units where appropriate, or exact PostgreSQL `numeric` where fixed-precision values are required; never use floating-point types for money. Derive balances from an immutable double-entry ledger. Use atomic, idempotent operations and audited compensating entries; never allow arbitrary balance changes.

## Security and data

- Enable and verify Row Level Security on every applicable table. Use least-privilege policies and grants.
- Validate inputs and authorize every protected operation on the server and as close to the data source as possible. Never rely on UI visibility or Proxy checks alone.
- Users must not be able to change their role, balance, ledger entries, payment verification state or transaction status.
- Keep audit logs for privileged and financial actions. Protect sensitive identity and tax information.
- Never expose secret keys in source code, client bundles, logs, Git or chat. Only intentionally public publishable keys may use `NEXT_PUBLIC_` variables. Keep payment and Supabase service-role credentials server-only.
- Write SQL as ordered, numbered files under `supabase/sql/`. Do not run or apply a migration on the user's behalf. Tell the user which file(s) to run in Supabase SQL Editor and wait for confirmation before proceeding.

## Delivery workflow

- Check installed package versions and read the matching Next.js guides before changing framework-specific behavior.
- Work only on the requested phase. Do not implement later-phase features or add unnecessary pages during Phase 1. Do not rebuild or re-scaffold the existing project.
- At each phase boundary, run `npm run lint` and `npm run build`, resolve errors, commit and push, report the changes and a test checklist, then stop until the user types `next`.
