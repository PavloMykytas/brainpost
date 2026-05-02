"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupAction } from "@/app/signup/actions";
import { signupInitialState } from "@/app/signup/state";
import { useState } from "react";
import { GoogleIcon } from "./google-icon";

type SignupFormProps = {
  redirectNext?: string | null;
  oauthErrorMessage?: string | null;
};

export function SignupForm({
  redirectNext,
  oauthErrorMessage,
}: SignupFormProps) {
  const [showPw, setShowPw] = useState(false);
  const [state, formAction, pending] = useActionState(
    signupAction,
    signupInitialState,
  );

  const googleHref =
    `/api/auth/google` +
    (redirectNext
      ? `?next=${encodeURIComponent(redirectNext)}`
      : "");

  return (
    <div className="m-auto w-full" style={{ maxWidth: 380 }}>
      <h1 className="h-display text-balance mb-2 text-[40px]">
        Create your account
      </h1>
      <p className="mb-7 text-[15px]" style={{ color: "var(--ink-3)" }}>
        Start posting thoughts in 60 seconds.
      </p>

      <a
        href={googleHref}
        className="flex h-12 w-full items-center justify-center gap-3 rounded-[10px] text-[15px] font-medium no-underline"
        style={{
          background: "var(--paper)",
          border: ".5px solid rgba(0,0,0,.12)",
          color: "var(--ink)",
        }}
      >
        <GoogleIcon /> Continue with Google
      </a>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1" style={{ background: "var(--line-2)" }} />
        <span className="font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
          or with email
        </span>
        <div className="h-px flex-1" style={{ background: "var(--line-2)" }} />
      </div>

      <form action={formAction} className="space-y-4">
        {redirectNext ? <input type="hidden" name="next" value={redirectNext} /> : null}
        {oauthErrorMessage ? (
          <p
            className="rounded-lg px-3 py-2 text-[14px]"
            style={{
              background: "rgba(224,99,28,.12)",
              color: "var(--accent-deep)",
            }}
            role="alert"
          >
            {oauthErrorMessage}
          </p>
        ) : null}
        {state.error ? (
          <p
            className="rounded-lg px-3 py-2 text-[14px]"
            style={{
              background: "rgba(224,99,28,.12)",
              color: "var(--accent-deep)",
            }}
            role="alert"
          >
            {state.error}
          </p>
        ) : null}

        <div className="signup-field">
          <label htmlFor="name" className="label">
            Full name
          </label>
          <input
            id="name"
            name="name"
            className="input"
            required
            minLength={2}
            maxLength={120}
            placeholder="Ada Lovelace"
            autoComplete="name"
          />
        </div>
        <div className="signup-field">
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            name="email"
            className="input"
            type="email"
            inputMode="email"
            required
            placeholder="ada@example.com"
            autoComplete="email"
          />
        </div>
        <div className="signup-field">
          <label htmlFor="password" className="label">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              className="input input--with-trailing"
              type={showPw ? "text" : "password"}
              required
              minLength={8}
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="signup-input-trailing"
            >
              {showPw ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <button className="btn-accent mt-2 w-full" type="submit" disabled={pending}>
          {pending ? "Creating…" : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-[12.5px]" style={{ color: "var(--ink-4)" }}>
        By continuing, you agree to our{" "}
        <Link href="/terms" className="underline" style={{ color: "var(--ink-3)" }}>
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline" style={{ color: "var(--ink-3)" }}>
          Privacy Policy
        </Link>
        .
      </p>
      <p className="mt-7 text-center text-[14px]" style={{ color: "var(--ink-3)" }}>
        Already have an account?{" "}
        <span className="underline" style={{ color: "var(--ink)" }}>
          Log in
        </span>{" "}
        <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
          (soon)
        </span>
      </p>
    </div>
  );
}
