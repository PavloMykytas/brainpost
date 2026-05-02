import prisma from "@/lib/prisma";
import type { GoogleProfile } from "./google-oauth";

export type EnsureGoogleUserResult =
  | { userId: string }
  | { error: "email_password_account" };

export async function ensureGoogleUser(
  profile: GoogleProfile,
): Promise<EnsureGoogleUserResult> {
  const existingByGoogle = await prisma.user.findUnique({
    where: { googleId: profile.sub },
    select: { id: true },
  });
  if (existingByGoogle) return { userId: existingByGoogle.id };

  const byEmail = await prisma.user.findUnique({
    where: { email: profile.email },
    select: { id: true, passwordHash: true, name: true },
  });

  if (byEmail) {
    if (byEmail.passwordHash) {
      return { error: "email_password_account" };
    }
    await prisma.user.update({
      where: { id: byEmail.id },
      data: {
        googleId: profile.sub,
        name: byEmail.name.trim().length > 0 ? byEmail.name : profile.name,
      },
    });
    return { userId: byEmail.id };
  }

  const created = await prisma.user.create({
    data: {
      email: profile.email,
      googleId: profile.sub,
      name: profile.name,
      passwordHash: null,
    },
    select: { id: true },
  });
  return { userId: created.id };
}
