import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { AuthForm } from "@/components/ui/auth-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Request a secure password reset link for your PrimeVest account.",
};

export default function ForgotPasswordPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Account recovery"
        title="Reset your password."
        description="Enter the email address associated with your account to request reset instructions."
      />
      <section className="mx-auto max-w-xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-9">
          <AuthForm mode="forgot-password" />
          <p className="mt-5 text-center text-sm text-navy/65">
            Remember your password?{" "}
            <Link href="/login" className="font-semibold text-royal underline">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
