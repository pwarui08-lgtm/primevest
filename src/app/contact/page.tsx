import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Contact information for PrimeVest.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Contact"
        title="How can we help?"
        description="PrimeVest customer support contact details will be published here once a verified support channel is available."
      />
      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="flex gap-4 rounded-2xl border border-navy/10 bg-cloud p-6 text-navy">
          <Info size={22} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
          <p className="leading-7 text-navy/75">
            Do not send passwords, account recovery links, identity documents or other sensitive information through unverified channels.
          </p>
        </div>
      </section>
    </main>
  );
}
