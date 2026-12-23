import { NextResponse, type NextRequest } from "next/server";
import { getSiteOrigin } from "@/lib/auth/site-url";
import { createClient } from "@/lib/supabase/server";

function getSafeDestination(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/investment-opportunities";
  }
  const baseUrl = new URL("https://primevest.invalid");
  const destination = new URL(value, baseUrl);
  if (destination.origin !== baseUrl.origin) {
    return "/investment-opportunities";
  }
  return `${destination.pathname}${destination.search}${destination.hash}`;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const destination = getSafeDestination(request.nextUrl.searchParams.get("next"));
  const siteOrigin = getSiteOrigin(request.nextUrl.origin);

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(new URL(destination, siteOrigin));
    }
  }

  return NextResponse.redirect(new URL("/login?authError=verification", siteOrigin));
}
