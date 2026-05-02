"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import {
  BP_PLAN_COOKIE,
  BP_SESSION_COOKIE,
  BP_TEAM_SEATS_COOKIE,
} from "@/lib/auth/cookies";
import { isValidPlanId } from "@/lib/plans";

const planCookieOpts = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 24 * 30,
};

export async function selectPlanAction(formData: FormData) {
  const raw = formData.get("planId")?.toString() ?? "";
  if (!isValidPlanId(raw)) {
    redirect("/pricing");
  }

  const jar = await cookies();
  jar.set(BP_PLAN_COOKIE, raw, planCookieOpts);

  if (raw === "team") {
    const seatsRaw = formData.get("seats")?.toString() ?? "3";
    const parsed = Number.parseInt(seatsRaw, 10);
    const seats = Number.isFinite(parsed)
      ? Math.min(500, Math.max(2, parsed))
      : 3;
    jar.set(BP_TEAM_SEATS_COOKIE, String(seats), planCookieOpts);
  } else {
    jar.delete(BP_TEAM_SEATS_COOKIE);
  }

  const sid = jar.get(BP_SESSION_COOKIE)?.value;
  if (sid) {
    const user = await prisma.user.findUnique({
      where: { id: sid },
      select: { id: true },
    });
    if (user) {
      redirect("/checkout");
    }
  }

  redirect("/signup");
}
