"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseKesMinorUnits } from "@/lib/products/currency";
import { requireProductAdmin } from "@/lib/products/authorization";

export type ProductActionState = {
  error?: string;
};

function getValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(value: string) {
  return value.length > 0 ? value : null;
}

function isProductStatus(
  value: string,
): value is "draft" | "published" | "archived" {
  return value === "draft" || value === "published" || value === "archived";
}

export async function saveProductAction(
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const { supabase, user } = await requireProductAdmin();
  const id = getValue(formData, "id");
  const name = getValue(formData, "name");
  const slug = getValue(formData, "slug");
  const category = getValue(formData, "product_type");
  const shortDescription = getValue(formData, "short_description");
  const description = getValue(formData, "description");
  const riskSummary = getValue(formData, "risk_summary");
  const liquidityTerms = getValue(formData, "liquidity_terms");
  const feesAndCharges = getValue(formData, "fees_and_charges");
  const eligibilityRequirements = getValue(formData, "eligibility_requirements");
  const termsAndConditions = getValue(formData, "terms_and_conditions");
  const returnMethodology = getValue(formData, "return_methodology");
  const approvalReference = getValue(formData, "approval_reference");
  const statusInput = getValue(formData, "status");
  const minimumInput = getValue(formData, "minimum_investment_kes");
  const maximumInput = getValue(formData, "maximum_investment_kes");
  const durationInput = getValue(formData, "duration_days");

  if (name.length < 1 || name.length > 120) {
    return { error: "Product name must be between 1 and 120 characters." };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Use a lowercase URL slug with letters, numbers and hyphens." };
  }
  if (!isProductStatus(statusInput)) {
    return { error: "Choose a valid product status." };
  }
  const status = statusInput;

  const minimum = minimumInput ? parseKesMinorUnits(minimumInput) : null;
  const maximum = maximumInput ? parseKesMinorUnits(maximumInput) : null;
  const duration = durationInput ? Number(durationInput) : null;

  if (minimumInput && (minimum === null || minimum <= 0)) {
    return { error: "Enter a valid minimum investment in KES." };
  }
  if (maximumInput && (maximum === null || maximum <= 0)) {
    return { error: "Enter a valid maximum investment in KES." };
  }
  if (minimum !== null && maximum !== null && maximum < minimum) {
    return { error: "Maximum investment must be at least the minimum." };
  }
  if (
    durationInput &&
    (!Number.isSafeInteger(duration) || duration === null || duration <= 0)
  ) {
    return { error: "Duration must be a positive whole number of days." };
  }

  if (
    category.length > 80 ||
    shortDescription.length > 500 ||
    description.length > 4000 ||
    riskSummary.length > 4000 ||
    liquidityTerms.length > 2000 ||
    feesAndCharges.length > 2000 ||
    eligibilityRequirements.length > 2000 ||
    termsAndConditions.length > 4000 ||
    returnMethodology.length > 4000 ||
    approvalReference.length > 1000
  ) {
    return { error: "One or more product fields exceed the allowed length." };
  }

  if (status === "published") {
    const requiredFields = [
      category,
      shortDescription,
      description,
      riskSummary,
      liquidityTerms,
      feesAndCharges,
      eligibilityRequirements,
      termsAndConditions,
      approvalReference,
    ];

    if (requiredFields.some((value) => value.length === 0)) {
      return {
        error: "Complete every product detail and provide an approval source before publishing.",
      };
    }
    if (
      minimum === null ||
      duration === null ||
      !Number.isSafeInteger(duration) ||
      duration <= 0
    ) {
      return {
        error: "A positive minimum investment and duration are required before publishing.",
      };
    }
    if (getValue(formData, "authorization_confirmed") !== "on") {
      return {
        error: "Confirm that the product information is documented and authorized before publishing.",
      };
    }
  }

  if (id && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return { error: "The product identifier is invalid." };
  }

  const product = {
    slug,
    name,
    product_type: optionalText(category),
    short_description: optionalText(shortDescription),
    description: optionalText(description),
    risk_summary: optionalText(riskSummary),
    liquidity_terms: optionalText(liquidityTerms),
    minimum_investment_minor: minimum,
    maximum_investment_minor: maximum,
    duration_days: duration,
    fees_and_charges: optionalText(feesAndCharges),
    eligibility_requirements: optionalText(eligibilityRequirements),
    terms_and_conditions: optionalText(termsAndConditions),
    return_methodology: optionalText(returnMethodology),
    status,
    approval_reference: optionalText(approvalReference),
    approved_by: status === "published" ? user.id : null,
    approved_at: status === "published" ? new Date().toISOString() : null,
  };

  const result = id
    ? await supabase
        .from("investment_products")
        .update(product)
        .eq("id", id)
        .select("id,slug")
        .maybeSingle()
    : await supabase
        .from("investment_products")
        .insert(product)
        .select("id,slug")
        .single();

  if (result.error) {
    console.error("Could not save investment product:", result.error.message);
    return {
      error: "The product could not be saved. Check that its slug is unique and try again.",
    };
  }

  if (!result.data) {
    return { error: "The product was not found or could not be updated." };
  }

  revalidatePath("/investment-opportunities");
  revalidatePath(`/investment-opportunities/${result.data.slug}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
