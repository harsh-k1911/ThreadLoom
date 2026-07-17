"use client";

import { AuthField } from "@/components/AuthField";
import { AuthShell } from "@/components/AuthShell";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { signup, type AuthState } from "./actions";

const initialState: AuthState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-sm bg-madder px-4 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-madder/90 disabled:opacity-60"
    >
      {pending ? "Creating account…" : "Create account"}
    </button>
  );
}

export function SignupForm() {
  const [state, formAction] = useFormState(signup, initialState);

  return (
    <AuthShell
      title="Open your shop"
      subtitle="Set up your catalog in a few steps"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-madder underline-offset-2 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-5">
        <AuthField
          label="Business name"
          id="business_name"
          name="business_name"
          required
          autoComplete="organization"
          placeholder="e.g. Meera's Boutique"
        />

        <AuthField
          label="WhatsApp number"
          id="whatsapp_number"
          name="whatsapp_number"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+91 98765 43210"
        />

        <hr className="border-t border-dashed border-ink/20" />

        <AuthField
          label="Email"
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />

        <AuthField
          label="Password"
          id="password"
          name="password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="At least 6 characters"
        />

        {state.error ? (
          <p className="rounded-sm border border-madder/20 bg-madder/5 px-3 py-2 text-sm text-madder">
            {state.error}
          </p>
        ) : null}

        {state.message ? (
          <p className="rounded-sm border border-bottle/20 bg-bottle/5 px-3 py-2 text-sm text-bottle">
            {state.message}
          </p>
        ) : null}

        <SubmitButton />
      </form>
    </AuthShell>
  );
}
