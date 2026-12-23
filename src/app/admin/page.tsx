import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { requireProductAdmin } from "@/lib/products/authorization";

export const metadata: Metadata = {
  title: "Administrator dashboard",
};

async function AdminSummary() {
  const { supabase } = await requireProductAdmin();
  const { data: products, error } = await supabase
    .from("investment_products")
    .select("id,status");

  if (error) {
    console.error("Could not load administrator summary:", error.message);
    throw new Error("Administrator summary could not be loaded.");
  }

  const counts = {
    total: products.length,
    draft: products.filter((product) => product.status === "draft").length,
    published: products.filter((product) => product.status === "published").length,
    archived: products.filter((product) => product.status === "archived").length,
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Total records", counts.total],
          ["Draft", counts.draft],
          ["Published", counts.published],
          ["Archived", counts.archived],
        ].map(([label, count]) => (
          <div key={label} className="rounded-2xl border border-navy/10 bg-white p-6">
            <dt className="text-sm text-navy/60">{label}</dt>
            <dd className="mt-2 text-3xl font-semibold text-navy">{count}</dd>
          </div>
        ))}
      </dl>
      <Link
        href="/admin/products"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-royal px-5 py-3 font-semibold text-white hover:bg-navy"
      >
        Manage products
      </Link>
    </section>
  );
}

export default function AdminDashboardPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="Administrator"
        title="Dashboard"
        description="Manage product records and review their current catalogue status."
      />
      <Suspense fallback={<p className="mx-auto max-w-7xl px-5 py-10 text-navy/65">Loading administrator dashboard…</p>}>
        <AdminSummary />
      </Suspense>
    </main>
  );
}
