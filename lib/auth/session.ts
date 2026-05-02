import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import { BP_SESSION_COOKIE } from "./cookies";

/** Shared by signup (same `cookies()` jar) and any future login action. */
export const sessionCookieAttributes = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 24 * 365,
} as const;

export async function getSessionUserId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(BP_SESSION_COOKIE)?.value ?? null;
}

export async function setSessionCookieForUser(userId: string) {
  const jar = await cookies();
  jar.set(BP_SESSION_COOKIE, userId, sessionCookieAttributes);
}

/** Session cookie is present and matches a user row. */
export async function isLoggedIn(): Promise<boolean> {
  const id = await getSessionUserId();
  if (!id) return false;
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });
  return !!user;
}
