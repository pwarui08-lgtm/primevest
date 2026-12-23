import { ArrowRight, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { InvestmentProduct } from "@/types/investment-product";

type ProductCardProps = {
  product: InvestmentProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-cloud px-3 py-1 text-xs font-bold text-navy">
          {product.product_type}
        </span>
        <ShieldAlert className="shrink-0 text-royal" size={20} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-navy">{product.name}</h3>
      <p className="mt-3 flex-1 leading-7 text-navy/65">{product.description}</p>
      <div className="mt-6 rounded-xl bg-cloud p-4">
        <h4 className="text-sm font-semibold text-navy">Key risks</h4>
        <p className="mt-2 text-sm leading-6 text-navy/70">{product.risk_summary}</p>
        <h4 className="mt-4 text-sm font-semibold text-navy">Access and liquidity</h4>
        <p className="mt-2 text-sm leading-6 text-navy/70">{product.liquidity_terms}</p>
      </div>
      <Link href="/risk-disclosure" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-navy focus-visible:outline-2 focus-visible:outline-royal">
        Read risk disclosure <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
