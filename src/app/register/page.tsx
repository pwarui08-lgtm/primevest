import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { AuthForm } from "@/components/ui/auth-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a PrimeVest account with email verification.",
};

export default function RegisterPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Create an account"
        title="Get started with PrimeVest."
        description="Your email address must be verified before you can access your account."
      />
      <section className="mx-auto max-w-2xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-9">
          <AuthForm mode="register" />
          <p className="mt-5 text-center text-sm text-navy/65">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-royal underline">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
