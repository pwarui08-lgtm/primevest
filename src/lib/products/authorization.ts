import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { createClient } from "@/lib/supabase/server";

export async function requireProductAdmin() {
  const user = await requireCurrentUser();
  const supabase = await createClient();
  const { data: isAdmin, error } = await supabase.rpc("is_product_admin");

  if (error) {
    console.error("Could not verify product administrator access:", error.message);
    throw new Error("Product administrator access could not be verified.");
  }

  if (!isAdmin) {
    redirect("/investment-opportunities");
  }

  return { supabase, user };
}
