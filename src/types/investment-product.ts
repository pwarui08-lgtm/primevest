import type { Database } from "@/types/database";

export type InvestmentProduct = Pick<
  Database["public"]["Tables"]["investment_products"]["Row"],
  | "id"
  | "name"
  | "product_type"
  | "description"
  | "risk_summary"
  | "liquidity_terms"
>;
