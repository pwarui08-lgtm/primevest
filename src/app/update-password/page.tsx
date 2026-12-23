import type { Metadata } from "next";
import { AuthForm } from "@/components/ui/auth-form";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "Choose a new password",
  description: "Choose a new password after verifying your password reset email.",
};

export default function UpdatePasswordPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Account recovery"
        title="Choose a new password."
        description="This page is available only through a valid password reset session."
      />
      <section className="mx-auto max-w-xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-9">
          <AuthForm mode="update-password" />
        </div>
      </section>
    </main>
  );
}
