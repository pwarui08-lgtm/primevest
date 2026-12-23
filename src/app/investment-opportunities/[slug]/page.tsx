import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/ui/page-intro";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { formatKesMinorUnits } from "@/lib/products/currency";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Product details",
  description: "Review approved product information, terms and risks.",
};

async function ProductDetails({
  params,
}: PageProps<"/investment-opportunities/[slug]">) {
  await requireCurrentUser();
  const { slug } = await params;
  const supabase = await createClient();
  const { data: product, error } = await supabase
    .from("investment_products")
    .select(
      "slug,name,product_type,short_description,description,risk_summary,liquidity_terms,minimum_investment_minor,maximum_investment_minor,duration_days,fees_and_charges,eligibility_requirements,terms_and_conditions,return_methodology",
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Could not load approved product details:", error.message);
    return (
      <p role="alert" className="mx-auto max-w-3xl rounded-2xl bg-cloud p-6 text-navy">
        Product details are currently unavailable. Please try again later.
      </p>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <>
      <PageIntro
        eyebrow={product.product_type ?? "Investment product"}
        title={product.name}
        description={product.short_description ?? ""}
      />
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.4fr_0.8fr] lg:px-12">
        <div className="space-y-7">
          <section>
            <h2 className="text-xl font-semibold text-navy">About this product</h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-navy/70">
              {product.description}
            </p>
          </section>
          <section className="rounded-2xl border border-navy/10 p-6">
            <h2 className="text-xl font-semibold text-navy">Terms and conditions</h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-navy/70">
              {product.terms_and_conditions}
            </p>
          </section>
          <section className="rounded-2xl bg-cloud p-6">
            <h2 className="text-xl font-semibold text-navy">Risk information</h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-navy/70">
              {product.risk_summary}
            </p>
          </section>
          {product.return_methodology && (
            <section>
              <h2 className="text-xl font-semibold text-navy">
                Return methodology
              </h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-navy/70">
                {product.return_methodology}
              </p>
            </section>
          )}
        </div>
        <aside className="h-fit rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-navy">Key information</h2>
          <dl className="mt-5 space-y-5">
            <div>
              <dt className="text-sm text-navy/60">Minimum investment</dt>
              <dd className="mt-1 font-semibold text-navy">
                {formatKesMinorUnits(product.minimum_investment_minor)}
              </dd>
            </div>
            {product.maximum_investment_minor !== null && (
              <div>
                <dt className="text-sm text-navy/60">Maximum investment</dt>
                <dd className="mt-1 font-semibold text-navy">
                  {formatKesMinorUnits(product.maximum_investment_minor)}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-navy/60">Duration</dt>
              <dd className="mt-1 font-semibold text-navy">
                {product.duration_days} days
              </dd>
            </div>
            <div>
              <dt className="text-sm text-navy/60">Fees and charges</dt>
              <dd className="mt-1 whitespace-pre-line leading-6 text-navy/80">
                {product.fees_and_charges}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-navy/60">Eligibility</dt>
              <dd className="mt-1 whitespace-pre-line leading-6 text-navy/80">
                {product.eligibility_requirements}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-navy/60">Liquidity</dt>
              <dd className="mt-1 whitespace-pre-line leading-6 text-navy/80">
                {product.liquidity_terms}
              </dd>
            </div>
          </dl>
          <p className="mt-6 border-t border-navy/10 pt-5 text-sm leading-6 text-navy/65">
            Investment values can fall as well as rise. Returns are not guaranteed.
            Review all product documents before making a decision.
          </p>
          <Link
            href="/investment-opportunities"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-royal px-5 py-3 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            Back to products
          </Link>
        </aside>
      </section>
    </>
  );
}

export default function ProductDetailsPage(
  props: PageProps<"/investment-opportunities/[slug]">,
) {
  return (
    <main id="main-content" className="flex-1">
      <Suspense fallback={<p className="mx-auto max-w-3xl px-5 py-16 text-navy/65">Loading product details…</p>}>
        <ProductDetails {...props} />
      </Suspense>
    </main>
  );
}
