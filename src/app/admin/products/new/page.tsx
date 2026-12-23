import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/ui/page-intro";
import { ProductForm } from "@/components/products/product-form";
import { requireProductAdmin } from "@/lib/products/authorization";

export const metadata: Metadata = {
  title: "Add product",
};

async function NewProductForm() {
  await requireProductAdmin();
  return <ProductForm />;
}

export default function NewProductPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Administrator"
        title="Add a product"
        description="New records start as drafts. Publish only after verifying the product's documentation, authorization and complete terms."
      />
      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:px-12">
        <Suspense fallback={<p className="text-navy/65">Loading product form…</p>}>
          <NewProductForm />
        </Suspense>
      </section>
    </main>
  );
}
