"use client";

import { AuthField } from "@/components/AuthField";
import { AuthShell } from "@/components/AuthShell";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { login, type AuthState } from "./actions";

const initialState: AuthState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-sm bg-madder px-4 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-madder/90 disabled:opacity-60"
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function LoginForm() {
  const [state, formAction] = useFormState(login, initialState);

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your catalog"
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="text-madder underline-offset-2 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-5">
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
          autoComplete="current-password"
          placeholder="Your password"
        />

        {state.error ? (
          <p className="rounded-sm border border-madder/20 bg-madder/5 px-3 py-2 text-sm text-madder">
            {state.error}
          </p>
        ) : null}

        <SubmitButton />
      </form>
    </AuthShell>
  );
}
