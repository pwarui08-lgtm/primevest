import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Invest Smart. Build Tomorrow.",
  description: "Welcome to PrimeVest.",
};

export default function Home() {
  return (
    <main
      id="main-content"
      data-welcome-screen
      className="flex min-h-screen flex-1 items-center justify-center bg-cloud px-5 py-12"
    >
      <section className="w-full max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-xl font-bold text-gold">
          PV
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy">
          PrimeVest
        </h1>
        <p className="mt-3 text-lg text-navy/70">
          Invest Smart. Build Tomorrow.
        </p>
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          <Link
            href="/login"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-royal px-5 py-3 font-semibold text-white transition hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-royal px-5 py-3 font-semibold text-royal transition hover:bg-royal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            Create Account
          </Link>
        </div>
      </section>
    </main>
  );
}
