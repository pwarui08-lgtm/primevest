import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/ui/page-intro";
import { ProductForm } from "@/components/products/product-form";
import { requireProductAdmin } from "@/lib/products/authorization";

export const metadata: Metadata = {
  title: "Edit product",
};

async function EditProductContent({
  params,
}: PageProps<"/admin/products/[id]/edit">) {
  const { id } = await params;
  const { supabase } = await requireProductAdmin();
  const { data: product, error } = await supabase
    .from("investment_products")
    .select(
      "id,slug,name,product_type,short_description,description,risk_summary,liquidity_terms,minimum_investment_minor,maximum_investment_minor,duration_days,fees_and_charges,eligibility_requirements,terms_and_conditions,return_methodology,status",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Could not load product for editing:", error.message);
    throw new Error("The requested product could not be loaded.");
  }

  if (!product) {
    notFound();
  }

  return (
    <>
      <PageIntro
        eyebrow="Administrator"
        title={`Edit ${product.name}`}
        description="Save as a draft while details are incomplete, or publish only with an approval source and complete documented terms."
      />
      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:px-12">
        <ProductForm product={product} />
      </section>
    </>
  );
}

export default function EditProductPage(
  props: PageProps<"/admin/products/[id]/edit">,
) {
  return (
    <main id="main-content" className="flex-1">
      <Suspense fallback={<p className="px-5 py-10 text-navy/65">Loading product…</p>}>
        <EditProductContent {...props} />
      </Suspense>
    </main>
  );
}
