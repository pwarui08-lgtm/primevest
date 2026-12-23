import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/ui/page-intro";
import { AuthForm } from "@/components/ui/auth-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in securely to your PrimeVest account.",
};

type LoginPageProps = {
  searchParams: Promise<{ authError?: string; passwordUpdated?: string }>;
};

async function LoginNotice({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  if (params.passwordUpdated === "1") {
    return (
      <p role="status" className="mb-5 rounded-xl bg-green-50 p-4 text-sm text-green-900">
        Your password was updated. Sign in with your new password.
      </p>
    );
  }

  if (params.authError === "verification") {
    return (
      <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
        The verification link could not be completed. Request a new link and try again.
      </p>
    );
  }

  return null;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Account access"
        title="Welcome back."
        description="Sign in to securely access your PrimeVest account."
      />
      <section className="mx-auto max-w-xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-9">
          <Suspense fallback={null}>
            <LoginNotice searchParams={searchParams} />
          </Suspense>
          <AuthForm mode="login" />
          <p className="mt-5 text-center text-sm text-navy/65">
            New to PrimeVest?{" "}
            <Link href="/register" className="font-semibold text-royal underline">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
