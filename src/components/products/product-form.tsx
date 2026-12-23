"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  saveProductAction,
  type ProductActionState,
} from "@/lib/products/actions";
import type { EditableInvestmentProduct } from "@/types/investment-product";

const inputClass =
  "min-h-11 w-full rounded-xl border border-navy/15 px-3 text-navy outline-none focus:border-royal focus:ring-2 focus:ring-royal/20";
const textAreaClass =
  "min-h-28 w-full rounded-xl border border-navy/15 px-3 py-2 text-navy outline-none focus:border-royal focus:ring-2 focus:ring-royal/20";

type ProductFormProps = {
  product?: EditableInvestmentProduct;
};

function kesInputValue(minorUnits: number | null | undefined) {
  return minorUnits === null || minorUnits === undefined
    ? ""
    : (minorUnits / 100).toFixed(2);
}

export function ProductForm({ product }: ProductFormProps) {
  const [state, formAction, pending] = useActionState<ProductActionState, FormData>(
    saveProductAction,
    {},
  );

  return (
    <form action={formAction} className="space-y-6">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-navy">
          Product name
          <input
            name="name"
            required
            maxLength={120}
            defaultValue={product?.name ?? ""}
            className={inputClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          URL slug
          <input
            name="slug"
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            maxLength={130}
            defaultValue={product?.slug ?? ""}
            className={inputClass}
            aria-describedby="slug-help"
          />
          <span id="slug-help" className="text-xs font-normal text-navy/55">
            Lowercase letters, numbers and hyphens only.
          </span>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Category
          <input
            name="product_type"
            maxLength={80}
            defaultValue={product?.product_type ?? ""}
            className={inputClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Status
          <select
            name="status"
            defaultValue={product?.status ?? "draft"}
            className={inputClass}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Minimum investment (KES)
          <input
            name="minimum_investment_kes"
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            defaultValue={kesInputValue(product?.minimum_investment_minor)}
            className={inputClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Maximum investment (KES, optional)
          <input
            name="maximum_investment_kes"
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            defaultValue={kesInputValue(product?.maximum_investment_minor)}
            className={inputClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Duration (days)
          <input
            name="duration_days"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            defaultValue={product?.duration_days ?? ""}
            className={inputClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Short description
          <textarea
            name="short_description"
            maxLength={500}
            defaultValue={product?.short_description ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Full description
          <textarea
            name="description"
            maxLength={4000}
            defaultValue={product?.description ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Risk information
          <textarea
            name="risk_summary"
            maxLength={4000}
            defaultValue={product?.risk_summary ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Liquidity terms
          <textarea
            name="liquidity_terms"
            maxLength={2000}
            defaultValue={product?.liquidity_terms ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Fees and charges
          <textarea
            name="fees_and_charges"
            maxLength={2000}
            defaultValue={product?.fees_and_charges ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Eligibility requirements
          <textarea
            name="eligibility_requirements"
            maxLength={2000}
            defaultValue={product?.eligibility_requirements ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Terms and conditions
          <textarea
            name="terms_and_conditions"
            maxLength={4000}
            defaultValue={product?.terms_and_conditions ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Return methodology (only where documented and applicable)
          <textarea
            name="return_methodology"
            maxLength={4000}
            defaultValue={product?.return_methodology ?? ""}
            className={textAreaClass}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
          Approval source reference
          <input
            name="approval_reference"
            maxLength={1000}
            defaultValue=""
            className={inputClass}
            placeholder="Link or internal reference to the authorized product documentation"
          />
          <span className="text-xs font-normal text-navy/55">
            Re-enter the source when publishing or updating a published product.
          </span>
        </label>
      </div>

      <label className="flex items-start gap-3 rounded-xl bg-cloud p-4 text-sm leading-6 text-navy/80">
        <input
          name="authorization_confirmed"
          type="checkbox"
          className="mt-1 h-4 w-4 accent-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
        />
        <span>
          I confirm that the approval source authorizes this product and that all
          published terms are accurate and documented. Required before publishing.
        </span>
      </label>

      <p className="rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm leading-6 text-navy">
        Draft products are visible only to authorized product administrators.
        Publishing requires complete, documented product information. Do not enter
        unsupported returns, partnerships or claims.
      </p>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/admin/products"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-navy/15 px-5 py-3 text-sm font-semibold text-navy hover:bg-cloud"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-xl bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-navy disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Saving…" : "Save product"}
        </button>
      </div>
    </form>
  );
}
