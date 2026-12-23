import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ui/product-card";

type ProductCatalogProps = {
  limit?: number;
};

export async function ProductCatalog({ limit = 6 }: ProductCatalogProps) {
  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from("investment_products")
    .select("id,name,product_type,description,risk_summary,liquidity_terms")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Could not load the published investment catalogue:", error.message);
    return (
      <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm leading-6 text-red-900">
        The investment catalogue is currently unavailable. Please try again later.
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-navy/10 bg-cloud p-6 leading-7 text-navy/70">
        No investment products are currently available. Published products will appear here when authorised by PrimeVest administrators.
      </p>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
