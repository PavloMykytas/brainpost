"use server";

import { Prisma } from "@prisma/client";
import { PrismaClientInitializationError } from "@prisma/client/runtime/library";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { BP_PLAN_COOKIE, BP_SESSION_COOKIE } from "@/lib/auth/cookies";
import { safeInternalPath } from "@/lib/auth/safe-next";
import { sessionCookieAttributes } from "@/lib/auth/session";
import { isValidPlanId } from "@/lib/plans";
import type { SignupState } from "./state";

function isNextRedirectError(e: unknown): boolean {
  if (typeof e !== "object" || e === null || !("digest" in e)) return false;
  const d = (e as { digest?: unknown }).digest;
  return typeof d === "string" && d.startsWith("NEXT_REDIRECT");
}

export async function signupAction(
  _prev: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const emailRaw = formData.get("email")?.toString().trim().toLowerCase() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const nextPath = safeInternalPath(formData.get("next")?.toString());

  if (!name) {
    return { error: "Full name is required." };
  }

  if (!emailRaw || !password) {
    return { error: "Email and password are required." };
  }

  if (name.length > 120) {
    return { error: "Full name is too long." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
    return { error: "Enter a valid email address." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  let planSlug = "";
  try {
    const jar = await cookies();
    planSlug = jar.get(BP_PLAN_COOKIE)?.value ?? "";
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email: emailRaw,
        passwordHash,
        name,
      },
    });
    // Use the same `cookies()` store as the plan read so the session is set
    // in the same Server Action phase (avoids Next.js readonly-cookie errors).
    jar.set(BP_SESSION_COOKIE, user.id, sessionCookieAttributes);
  } catch (e) {
    if (isNextRedirectError(e)) {
      throw e;
    }
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") {
        return { error: "An account with this email already exists." };
      }
      if (e.code === "P2021") {
        return {
          error:
            "Database is missing tables. From the Brainpost folder run: npm run db:migrate",
        };
      }
    }
    if (e instanceof PrismaClientInitializationError) {
      return {
        error:
          "Could not open the database. Set DATABASE_URL in .env (see .env.example) or run db:migrate.",
      };
    }
    if (
      e instanceof Error &&
      e.message.includes("Cookies can only be modified")
    ) {
      return {
        error:
          "Could not save your session. Reload the page and try again, or check that you are not blocking cookies.",
      };
    }
    console.error(e);
    const devHint =
      process.env.NODE_ENV === "development" && e instanceof Error
        ? ` (${e.name}: ${e.message})`
        : "";
    return { error: `Something went wrong. Try again.${devHint}` };
  }

  if (isValidPlanId(planSlug)) {
    redirect("/checkout");
  }
  if (nextPath) {
    redirect(nextPath);
  }
  redirect("/pricing");
}

