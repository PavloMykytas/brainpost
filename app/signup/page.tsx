import type { Metadata } from "next";
import Link from "next/link";
import { Brandmark } from "@/components/landing/brandmark";
import { SignupForm } from "@/components/signup/signup-form";
import { VignetteSide } from "@/components/signup/vignette-side";
import { safeInternalPath } from "@/lib/auth/safe-next";

export const metadata: Metadata = {
  title: "Sign up — Brainpost",
  description: "Create a Brainpost account",
};

const GOOGLE_SIGNUP_ERROR_MESSAGES: Record<string, string> = {
  google_not_configured:
    "Google sign-in is not set up on this server. Ask the administrator to add Google OAuth credentials.",
  google_denied: "Google sign-in was cancelled.",
  google_failed: "Google sign-in failed. Please try again.",
  google_email_password:
    "This email is already registered with a password. Sign in with email and password instead.",
  google_unverified:
    "Your Google account email must be verified before you can continue.",
};

function signupOAuthErrorMessage(code: string | undefined): string | null {
  if (!code) return null;
  return GOOGLE_SIGNUP_ERROR_MESSAGES[code] ?? null;
}

type SignupPageProps = {
  searchParams: Promise<{ next?: string | string[]; error?: string | string[] }>;
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const sp = await searchParams;
  const nextRaw = typeof sp.next === "string" ? sp.next : undefined;
  const redirectNext = safeInternalPath(nextRaw);
  const errorCode =
    typeof sp.error === "string" ? sp.error : undefined;
  const oauthErrorMessage = signupOAuthErrorMessage(errorCode);

  return (
    <div className="grid min-h-full md:grid-cols-[1fr_1fr]">
      <div className="flex flex-col p-6 md:p-10">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Brandmark size={20} />
            <span className="font-semibold tracking-tight">Brainpost</span>
          </Link>
          <Link
            href="/pricing"
            className="text-[14px] font-semibold underline underline-offset-4"
            style={{ color: "var(--ink-3)" }}
          >
            Pricing
          </Link>
        </div>
        <div className="flex flex-1 flex-col justify-center py-6 md:py-0">
          <SignupForm
            redirectNext={redirectNext}
            oauthErrorMessage={oauthErrorMessage}
          />
        </div>
      </div>
      <div className="hidden md:block">
        <VignetteSide />
      </div>
    </div>
  );
}
