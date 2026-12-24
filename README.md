# PrimeVest

PrimeVest is an investment platform for Kenya. Its current foundation includes a public product catalogue, Supabase email authentication and customer profiles. Deposits, investments and withdrawals are not available until the owner enables them after the required approvals.

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project

## Local setup

1. Install packages with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SITE_URL` in `.env.local`. Never use a service-role or payment secret in a `NEXT_PUBLIC_` variable or commit `.env.local`.
4. Run `npm run dev`.

## Supabase setup

Run the numbered scripts in `supabase/sql/` in order using the Supabase SQL Editor:

1. `003_profiles.sql` creates the profile table, its least-privilege RLS policies and the signup trigger.
2. `004_investment_products.sql` creates a published-product catalogue with public read-only access. It does not insert products or grant client write access.
3. `005_product_catalogue_and_admin.sql` adds product details, administrator access and five draft records.
4. `006_fix_account_verification.sql` repairs profiles and email verification status.

Enable email confirmation in Supabase Auth before allowing registration. Add the local and production `/auth/callback` URLs to the Auth redirect allow list. Configure the confirmation and password recovery email templates to use Supabase's `{{ .ConfirmationURL }}`. Configure custom SMTP in the Supabase dashboard using your provider's credentials; never add those credentials to this repository.

Set the application URL to `http://localhost:3000` for local work and to the verified HTTPS production origin after deployment. The production URL must be configured as `NEXT_PUBLIC_SITE_URL`.

## Checks

```bash
npm run lint
npm run build
```

Investment products only appear after an authorised administrator publishes a product record. Financial actions must remain disabled until licensing and payment-provider approval. See `docs/master-spec.md` for the phase plan and permanent requirements.
