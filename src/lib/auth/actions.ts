"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSiteOrigin } from "@/lib/auth/site-url";
import { createClient } from "@/lib/supabase/server";

export type AuthActionState = {
  error?: string;
  success?: string;
};

function getField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function getRawField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function isValidEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidName(name: string) {
  return (
    name.length >= 1 &&
    name.length <= 80 &&
    /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(name)
  );
}

function isValidPhone(phone: string) {
  return (
    phone.length >= 7 &&
    phone.length <= 30 &&
    /^\+?[0-9\s()-]+$/.test(phone) &&
    phone.replace(/\D/g, "").length >= 7
  );
}

function isValidPassword(password: string) {
  return password.length >= 12 && password.length <= 128;
}

export async function registerAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const firstName = getField(formData, "firstName");
  const lastName = getField(formData, "lastName");
  const email = getField(formData, "email").toLowerCase();
  const phone = getField(formData, "phone");
  const password = getRawField(formData, "password");
  const confirmPassword = getRawField(formData, "confirmPassword");

  if (!isValidName(firstName) || !isValidName(lastName)) {
    return { error: "Enter a valid first and last name (up to 80 characters each)." };
  }
  if (!isValidEmail(email)) {
    return { error: "Enter a valid email address." };
  }
  if (!isValidPhone(phone)) {
    return { error: "Enter a valid phone number." };
  }
  if (!isValidPassword(password)) {
    return { error: "Use a password between 12 and 128 characters." };
  }
  if (password !== confirmPassword) {
    return { error: "The passwords do not match." };
  }
  if (getField(formData, "acceptTerms") !== "on") {
    return { error: "You must accept the terms before creating an account." };
  }

  const supabase = await createClient();
  const siteOrigin = getSiteOrigin((await headers()).get("origin"));
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteOrigin}/auth/callback?next=/investment-opportunities`,
      data: {
        first_name: firstName,
        last_name: lastName,
        phone,
        accepted_terms: true,
      },
    },
  });

  if (error) {
    return {
      error: "Registration could not be completed. Check your details and try again.",
    };
  }

  if (data.session) {
    const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
    if (signOutError) {
      return {
        error: "Email verification is required. Please try signing up again after it is enabled.",
      };
    }
    return {
      error: "Email verification is required. Enable Confirm email in Supabase Auth settings.",
    };
  }

  return {
    success:
      "If registration succeeded, a verification email will be sent. Follow its link to activate your account.",
  };
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = getField(formData, "email").toLowerCase();
  const password = getRawField(formData, "password");

  if (!isValidEmail(email) || password.length === 0 || password.length > 128) {
    return { error: "Enter a valid email address and password." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user?.email_confirmed_at) {
    if (data.session) {
      const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
      if (signOutError) {
        return {
          error: "Email verification is required. Please verify your address before signing in.",
        };
      }
    }
    return {
      error: "Unable to sign in. Check your credentials and confirm your email address.",
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("email_verified_at")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError || !profile?.email_verified_at) {
    const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
    if (signOutError) {
      return { error: "Email verification is required before you can sign in." };
    }
    return { error: "Verify your email address before signing in." };
  }

  redirect("/investment-opportunities");
}

export async function forgotPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = getField(formData, "email").toLowerCase();

  if (!isValidEmail(email)) {
    return { error: "Enter a valid email address." };
  }

  const supabase = await createClient();
  const siteOrigin = getSiteOrigin((await headers()).get("origin"));
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteOrigin}/auth/callback?next=/update-password`,
  });

  if (error) {
    return { error: "Password reset could not be started. Please try again later." };
  }

  return {
    success:
      "If an account exists for this address, password reset instructions will be sent.",
  };
}

export async function updatePasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const password = getRawField(formData, "password");
  const confirmPassword = getRawField(formData, "confirmPassword");

  if (!isValidPassword(password)) {
    return { error: "Use a password between 12 and 128 characters." };
  }
  if (password !== confirmPassword) {
    return { error: "The passwords do not match." };
  }

  const supabase = await createClient();
  const { data, error: userError } = await supabase.auth.getUser();

  if (userError || !data.user?.email_confirmed_at) {
    return { error: "Your password reset session has expired. Request a new reset email." };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("email_verified_at")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError || !profile?.email_verified_at) {
    return { error: "Verify your email address before changing your password." };
  }

  const { error: updateError } = await supabase.auth.updateUser({ password });
  if (updateError) {
    return { error: "The password could not be updated. Please try again." };
  }

  const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
  if (signOutError) {
    return { error: "Your password was updated, but this session could not be closed. Sign out manually." };
  }

  redirect("/login?passwordUpdated=1");
}

export async function logoutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw new Error("Unable to sign out. Please try again.");
  }

  redirect("/");
}
