import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Account",
  description: "Your PrimeVest account.",
};

async function AccountProfile() {
  const user = await requireCurrentUser();
  const supabase = await createClient();
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("first_name,last_name")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Could not load the current user's profile:", error.message);
    return (
      <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
        Your account profile is temporarily unavailable. Please try again later.
      </p>
    );
  }

  if (!profile) {
    return (
      <p role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
        Your profile is not ready yet. Contact PrimeVest support if this continues.
      </p>
    );
  }

  return (
    <section className="rounded-3xl border border-navy/10 bg-white p-7 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-royal">Account</p>
      <h1 className="mt-3 text-3xl font-semibold text-navy">
        Welcome, {profile.first_name}.
      </h1>
      <p className="mt-4 leading-7 text-navy/70">
        Your verified account is ready. Account and investment information will be shown here when available.
      </p>
      <p className="mt-4 text-sm text-navy/60">{user.email}</p>
      <Link href="/investment-opportunities" className="mt-7 inline-flex min-h-11 items-center rounded-xl bg-royal px-5 py-2.5 font-semibold text-white hover:bg-navy">
        View investment products
      </Link>
      <form action={logoutAction} className="mt-4">
        <button type="submit" className="min-h-11 rounded-xl border border-navy/15 px-5 py-2.5 font-semibold text-navy transition hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal">
          Sign out
        </button>
      </form>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <main id="main-content" className="flex-1 bg-cloud px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <Suspense fallback={<p className="rounded-2xl bg-white p-6 text-navy/65">Loading your account…</p>}>
          <AccountProfile />
        </Suspense>
      </div>
    </main>
  );
}
