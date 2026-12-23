import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireCurrentUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user?.email_confirmed_at) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("email_verified_at")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError || !profile?.email_verified_at) {
    redirect("/login");
  }

  return {
    id: data.user.id,
    email: data.user.email ?? "",
  };
}
