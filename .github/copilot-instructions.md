# PrimeVest engineering instructions

## Stack and product

- Use Next.js App Router, React, TypeScript, Tailwind CSS and Supabase Auth/Postgres with `@supabase/ssr`. Use npm.
- Do not use Prisma or any other ORM.
- PrimeVest is intended for Kenya and uses KES for monetary values.
- Do not invent investment products, performance, returns, partners, testimonials, customer counts or licence claims. Product and performance information must come from records entered by authorised administrators. Show a clear empty state when no published records exist.
- Display clear risk warnings. Do not promise or imply returns.

## Money and payments

- Real-money actions must be disabled by default behind the server-only `LIVE_PAYMENTS_ENABLED` flag. The default is `false`; while disabled, deposit, investment and withdrawal requests must display “Not yet available” and be rejected server-side.
- Only the project owner may enable live payments after licensing and payment-provider approval.
- Store monetary amounts in exact PostgreSQL `numeric` columns, never floating-point types. Derive balances from an immutable double-entry ledger; implement money movements only as atomic, idempotent database functions.

## Security and data

- Enable and verify Row Level Security on every table. Use least-privilege policies and grants.
- Validate input and authorize every protected operation on the server and as close to the data source as possible. Never rely on UI visibility or Proxy checks alone.
- Users must not be able to change their role, balance or transaction status.
- Keep audit logs for privileged and financial actions. Protect sensitive identity and tax information.
- Never expose secret keys in source code, client bundles, logs or Git. Only publishable keys may use `NEXT_PUBLIC_` variables. Keep payment and Supabase service-role credentials server-only.
- Write SQL as ordered, numbered files under `supabase/sql/`. Do not run or apply a migration on the user's behalf. Tell the user which file(s) to run in Supabase SQL Editor and wait for confirmation before proceeding.

## Delivery workflow

- Check installed package versions and read the matching Next.js guides before changing framework-specific behavior.
- Work one phase at a time. At each phase boundary, run `npm run lint` and `npm run build`, resolve errors, commit and push, report the changes and a test checklist, then stop until the user types `next`.
