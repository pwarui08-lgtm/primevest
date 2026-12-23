import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { requireProductAdmin } from "@/lib/products/authorization";
import { formatKesMinorUnits } from "@/lib/products/currency";

export const metadata: Metadata = {
  title: "Product administration",
  description: "Manage authorized PrimeVest product catalogue records.",
};

async function ProductList() {
  const { supabase } = await requireProductAdmin();
  const { data: products, error } = await supabase
    .from("investment_products")
    .select("id,slug,name,minimum_investment_minor,duration_days,status,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Could not load product administration records:", error.message);
    throw new Error("Product administration records could not be loaded.");
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-navy/65">
          {products.length} product {products.length === 1 ? "record" : "records"}
        </p>
        <Link
          href="/admin/products/new"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-navy"
        >
          Add product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="rounded-2xl border border-navy/10 bg-cloud p-6 leading-7 text-navy/70">
          No product records exist yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white">
          <table className="min-w-full divide-y divide-navy/10 text-left text-sm">
            <thead className="bg-cloud text-navy">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Product</th>
                <th scope="col" className="px-5 py-4 font-semibold">Minimum</th>
                <th scope="col" className="px-5 py-4 font-semibold">Duration</th>
                <th scope="col" className="px-5 py-4 font-semibold">Status</th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/10">
              {products.map((product) => (
                <tr key={product.id}>
                  <th scope="row" className="px-5 py-4 font-semibold text-navy">
                    <span className="block">{product.name}</span>
                    <span className="mt-1 block font-normal text-navy/55">
                      {product.slug}
                    </span>
                  </th>
                  <td className="px-5 py-4 text-navy/75">
                    {formatKesMinorUnits(product.minimum_investment_minor)}
                  </td>
                  <td className="px-5 py-4 text-navy/75">
                    {product.duration_days === null
                      ? "Not specified"
                      : `${product.duration_days} days`}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-cloud px-3 py-1 text-xs font-semibold capitalize text-navy">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="font-semibold text-royal underline hover:text-navy"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function AdminProductsPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Administrator"
        title="Investment products"
        description="Review drafts and manage approved catalogue entries. Publishing requires complete product details and a documented approval source."
      />
      <Suspense fallback={<p className="mx-auto max-w-7xl px-5 py-10 text-navy/65">Loading product records…</p>}>
        <ProductList />
      </Suspense>
    </main>
  );
}
