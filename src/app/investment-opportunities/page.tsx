import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/products/product-catalog";
import { PageIntro } from "@/components/ui/page-intro";
import { requireCurrentUser } from "@/lib/auth/current-user";

export const metadata: Metadata = {
  title: "Investment products",
  description: "Review published investment product information, terms and risk details.",
};

async function ProductCatalogue() {
  await requireCurrentUser();

  return (
    <>
      <PageIntro
        eyebrow="Investment products · KES"
        title="Review published products."
        description="Product details are published by authorised PrimeVest administrators. Review the terms and risks before making an investment decision."
      />
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <p className="mb-9 rounded-2xl border border-royal/20 bg-royal/5 p-5 text-sm leading-6 text-navy">
          Investments carry risk, including the possible loss of capital. Returns are not guaranteed. Product availability and eligibility may change.
        </p>
        <Suspense fallback={<p className="rounded-2xl bg-cloud p-6 text-navy/65">Loading published products…</p>}>
          <ProductCatalog />
        </Suspense>
      </section>
    </>
  );
}

export default function InvestmentOpportunitiesPage() {
  return (
    <main id="main-content" className="flex-1">
      <Suspense fallback={<p className="mx-auto max-w-7xl px-5 py-10 text-navy/65">Loading products…</p>}>
        <ProductCatalogue />
      </Suspense>
    </main>
  );
}
