"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  forgotPasswordAction,
  loginAction,
  registerAction,
  updatePasswordAction,
  type AuthActionState,
} from "@/lib/auth/actions";

type AuthFormProps = {
  mode: "login" | "register" | "forgot-password" | "update-password";
};

const inputClass =
  "min-h-12 w-full rounded-xl border border-navy/15 px-4 outline-none transition placeholder:text-navy/40 focus:border-royal focus:ring-2 focus:ring-royal/20";
const initialState: AuthActionState = {};

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const isForgotPassword = mode === "forgot-password";
  const isUpdatePassword = mode === "update-password";
  const action = isRegister
    ? registerAction
    : isForgotPassword
      ? forgotPasswordAction
      : isUpdatePassword
        ? updatePasswordAction
        : loginAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {isRegister && (
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-navy">
            First name
            <input name="firstName" autoComplete="given-name" required maxLength={80} className={inputClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-navy">
            Last name
            <input name="lastName" autoComplete="family-name" required maxLength={80} className={inputClass} />
          </label>
        </div>
      )}
      {!isUpdatePassword && (
        <label className="grid gap-2 text-sm font-medium text-navy">
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} placeholder="you@example.com" />
        </label>
      )}
      {mode === "login" && (
        <div className="-mt-2 text-right">
          <Link href="/forgot-password" className="text-sm font-semibold text-royal underline">
            Forgot password?
          </Link>
        </div>
      )}
      {isRegister && (
        <label className="grid gap-2 text-sm font-medium text-navy">
          Phone number
          <input name="phone" type="tel" autoComplete="tel" required maxLength={30} className={inputClass} placeholder="+254 7XX XXX XXX" />
        </label>
      )}
      {!isForgotPassword && (
        <label className="grid gap-2 text-sm font-medium text-navy">
          {isUpdatePassword ? "New password" : "Password"}
          <input
            name="password"
            type="password"
            autoComplete={isRegister || isUpdatePassword ? "new-password" : "current-password"}
            required
            minLength={isRegister || isUpdatePassword ? 12 : undefined}
            maxLength={128}
            className={inputClass}
          />
          {(isRegister || isUpdatePassword) && (
            <span className="text-xs font-normal text-navy/55">Use 12 to 128 characters.</span>
          )}
        </label>
      )}
      {(isRegister || isUpdatePassword) && (
        <label className="grid gap-2 text-sm font-medium text-navy">
          Confirm password
          <input name="confirmPassword" type="password" autoComplete="new-password" required minLength={12} maxLength={128} className={inputClass} />
        </label>
      )}
      {isRegister && (
        <label className="flex items-start gap-3 text-sm leading-6 text-navy/75">
          <input name="acceptTerms" type="checkbox" required className="mt-1 h-4 w-4 rounded border-navy/30 accent-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal" />
          <span>
            I accept the{" "}
            <Link className="font-semibold text-royal underline" href="/terms-and-conditions">draft terms and conditions</Link>
            {" "}and have read the{" "}
            <Link className="font-semibold text-royal underline" href="/privacy-policy">draft privacy policy</Link>.
          </span>
        </label>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-xl bg-royal px-5 py-3 font-semibold text-white transition hover:bg-navy disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
      >
        {pending
          ? "Please wait…"
          : isRegister
            ? "Create account"
            : isForgotPassword
              ? "Send reset instructions"
              : isUpdatePassword
                ? "Update password"
                : "Sign in"}
      </button>
      <p
        role={state.error ? "alert" : "status"}
        aria-live={state.error ? "assertive" : "polite"}
        className={`min-h-6 text-sm font-medium ${state.error ? "text-red-700" : "text-navy/70"}`}
      >
        {state.error ?? state.success ?? ""}
      </p>
    </form>
  );
}
