import type { Database } from "@/types/database";

export type InvestmentProduct =
  Database["public"]["Tables"]["investment_products"]["Row"];

export type PublishedInvestmentProduct = Pick<
  InvestmentProduct,
  | "id"
  | "slug"
  | "name"
  | "product_type"
  | "short_description"
  | "description"
  | "risk_summary"
  | "liquidity_terms"
  | "minimum_investment_minor"
  | "maximum_investment_minor"
  | "duration_days"
  | "fees_and_charges"
  | "eligibility_requirements"
  | "terms_and_conditions"
  | "return_methodology"
>;

export type EditableInvestmentProduct = Pick<
  InvestmentProduct,
  | "id"
  | "slug"
  | "name"
  | "product_type"
  | "short_description"
  | "description"
  | "risk_summary"
  | "liquidity_terms"
  | "minimum_investment_minor"
  | "maximum_investment_minor"
  | "duration_days"
  | "fees_and_charges"
  | "eligibility_requirements"
  | "terms_and_conditions"
  | "return_methodology"
  | "status"
>;
