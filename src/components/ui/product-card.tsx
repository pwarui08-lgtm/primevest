import { ArrowRight, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { PublishedInvestmentProduct } from "@/types/investment-product";
import { formatKesMinorUnits } from "@/lib/products/currency";

type ProductCardProps = {
  product: PublishedInvestmentProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-cloud px-3 py-1 text-xs font-bold text-navy">
          {product.product_type}
        </span>
        <ShieldAlert className="shrink-0 text-royal" size={20} aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-xl font-semibold text-navy">{product.name}</h2>
      <p className="mt-3 flex-1 leading-7 text-navy/65">
        {product.short_description}
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-cloud p-4">
          <dt className="text-xs text-navy/60">Minimum investment</dt>
          <dd className="mt-1 font-semibold text-navy">
            {formatKesMinorUnits(product.minimum_investment_minor)}
          </dd>
        </div>
        <div className="rounded-xl bg-cloud p-4">
          <dt className="text-xs text-navy/60">Duration</dt>
          <dd className="mt-1 font-semibold text-navy">
            {product.duration_days} days
          </dd>
        </div>
      </dl>
      <p className="mt-5 text-sm leading-6 text-navy/70">
        <span className="font-semibold text-navy">Key risk: </span>
        {product.risk_summary}
      </p>
      <Link
        href={`/investment-opportunities/${product.slug}`}
        className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
      >
        View details <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
