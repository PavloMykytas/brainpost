"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import type { SettingsPanelState } from "@/app/settings/state";
import { BP_SESSION_COOKIE } from "@/lib/auth/cookies";
import { getSessionUserId } from "@/lib/auth/session";
import { parseThoughtFromText } from "@/lib/intake/parse-thought";
import { isValidTimeZone, normalizeTimeZoneId } from "@/lib/timezones";
import type { StructuredTask } from "@/lib/intake/types";
import { hashPassword, verifyPassword } from "@/lib/password";

function tagsToDb(tags: string[]): string {
  return JSON.stringify(tags);
}

function parseDueAtInput(iso: string | null | undefined): Date | null {
  if (iso == null || typeof iso !== "string" || !iso.trim()) return null;
  const d = new Date(iso.trim());
  return Number.isNaN(d.getTime()) ? null : d;
}

function clampEstimatedMinutes(n: number | null | undefined): number | null {
  if (n == null || !Number.isFinite(n)) return null;
  const r = Math.round(n);
  if (r <= 0 || r > 10_080) return null;
  return r;
}

function sanitizeNotesDb(s: string | null | undefined): string | null {
  const t = s?.trim();
  if (!t) return null;
  return t.slice(0, 8000);
}

function prismaDataFromStructuredTask(
  task: StructuredTask,
  rawThought: string | null,
) {
  return {
    title: task.title.slice(0, 200),
    tags: tagsToDb(task.tags),
    whenText: task.when.slice(0, 500),
    priority: task.priority,
    rawThought: rawThought?.trim().slice(0, 8000) || null,
    dueAt: parseDueAtInput(task.dueAt),
    notes: sanitizeNotesDb(task.notes),
    estimatedMinutes: clampEstimatedMinutes(task.estimatedMinutes),
  };
}

export async function saveStructuredTask(
  task: StructuredTask,
  rawThought: string | null,
): Promise<
  { ok: true } | { ok: false; needAuth?: true; error: string }
> {
  const uid = await getSessionUserId();
  if (!uid) {
    return { ok: false, needAuth: true, error: "Sign in to save tasks." };
  }
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true },
  });
  if (!user) {
    return { ok: false, needAuth: true, error: "Sign in to save tasks." };
  }

  await prisma.task.create({
    data: {
      userId: uid,
      ...prismaDataFromStructuredTask(task, rawThought),
    },
  });
  revalidatePath("/app");
  return { ok: true };
}

export async function postThoughtFromComposer(
  text: string,
): Promise<
  | { ok: true }
  | { ok: false; needAuth?: true; error: string }
> {
  const uid = await getSessionUserId();
  if (!uid) {
    return { ok: false, needAuth: true, error: "Sign in required." };
  }
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true, timeZone: true },
  });
  if (!user) {
    return { ok: false, needAuth: true, error: "Sign in required." };
  }

  const parsed = await parseThoughtFromText(text, {
    timeZone: normalizeTimeZoneId(user.timeZone),
  });
  if (!parsed.ok) return parsed;

  await prisma.task.create({
    data: {
      userId: uid,
      ...prismaDataFromStructuredTask(parsed.task, text.trim().slice(0, 8000)),
    },
  });
  revalidatePath("/app");
  return { ok: true };
}

export async function toggleTaskDone(
  taskId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const uid = await getSessionUserId();
  if (!uid) return { ok: false, error: "Not signed in." };

  const task = await prisma.task.findFirst({
    where: { id: taskId, userId: uid },
    select: { id: true, done: true },
  });
  if (!task) return { ok: false, error: "Task not found." };

  const nextDone = !task.done;
  await prisma.task.update({
    where: { id: taskId },
    data: {
      done: nextDone,
      completedAt: nextDone ? new Date() : null,
    },
  });
  revalidatePath("/app");
  return { ok: true };
}

export async function updateProfileSettings(
  _prev: SettingsPanelState,
  formData: FormData,
): Promise<SettingsPanelState> {
  const uid = await getSessionUserId();
  if (!uid) return { error: "Sign in to update your profile.", success: null };

  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true, name: true, displayName: true, timeZone: true },
  });
  if (!user) return { error: "Account not found.", success: null };

  const name = formData.get("name")?.toString().trim() ?? "";
  const displayNameRaw = formData.get("displayName")?.toString().trim() ?? "";
  const timeZone = normalizeTimeZoneId(formData.get("timeZone")?.toString() ?? "");

  if (!name) return { error: "Full name is required.", success: null };
  if (name.length > 120) return { error: "Full name is too long.", success: null };
  if (displayNameRaw.length > 80) {
    return { error: "Display name is too long.", success: null };
  }
  if (!timeZone || !isValidTimeZone(timeZone)) {
    return { error: "Pick a valid IANA time zone.", success: null };
  }

  const displayName = displayNameRaw.length > 0 ? displayNameRaw : null;

  const priorTz = normalizeTimeZoneId(user.timeZone);
  if (
    name === user.name &&
    (user.displayName ?? "") === (displayName ?? "") &&
    timeZone === priorTz
  ) {
    return { error: null, success: "Nothing to update." };
  }

  await prisma.user.update({
    where: { id: uid },
    data: { name, displayName, timeZone },
  });

  revalidatePath("/app");
  revalidatePath("/settings");
  return { error: null, success: "Changes saved." };
}

export async function updateEmailSettings(
  _prev: SettingsPanelState,
  formData: FormData,
): Promise<SettingsPanelState> {
  const uid = await getSessionUserId();
  if (!uid) return { error: "Sign in to update your email.", success: null };

  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true, passwordHash: true, email: true },
  });
  if (!user) return { error: "Account not found.", success: null };

  const emailRaw = formData.get("email")?.toString().trim().toLowerCase() ?? "";
  const currentPassword = formData.get("currentPassword")?.toString() ?? "";

  if (user.passwordHash == null) {
    return {
      error:
        "Set a password in the Password section before you can change your email.",
      success: null,
    };
  }

  if (!currentPassword) {
    return { error: "Enter your current password to change email.", success: null };
  }
  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    return { error: "Current password is incorrect.", success: null };
  }
  if (!emailRaw || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
    return { error: "Enter a valid email address.", success: null };
  }

  if (emailRaw === user.email) {
    return { error: null, success: "Nothing to update." };
  }

  try {
    await prisma.user.update({
      where: { id: uid },
      data: { email: emailRaw },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { error: "An account with this email already exists.", success: null };
    }
    console.error(e);
    return { error: "Could not save. Try again.", success: null };
  }

  revalidatePath("/app");
  revalidatePath("/settings");
  return { error: null, success: "Email updated." };
}

export async function updatePasswordSettings(
  _prev: SettingsPanelState,
  formData: FormData,
): Promise<SettingsPanelState> {
  const uid = await getSessionUserId();
  if (!uid) return { error: "Sign in to update your password.", success: null };

  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true, passwordHash: true },
  });
  if (!user) return { error: "Account not found.", success: null };

  const currentPassword = formData.get("currentPassword")?.toString() ?? "";
  const newPassword = formData.get("newPassword")?.toString() ?? "";
  const confirmNewPassword = formData.get("confirmNewPassword")?.toString() ?? "";

  const settingFirstPassword = user.passwordHash == null;

  if (!settingFirstPassword) {
    if (!currentPassword) {
      return { error: "Enter your current password.", success: null };
    }
    if (!(await verifyPassword(currentPassword, user.passwordHash))) {
      return { error: "Current password is incorrect.", success: null };
    }
  }

  if (newPassword.length < 8) {
    return { error: "New password must be at least 8 characters.", success: null };
  }
  if (newPassword !== confirmNewPassword) {
    return { error: "New passwords do not match.", success: null };
  }

  await prisma.user.update({
    where: { id: uid },
    data: { passwordHash: await hashPassword(newPassword) },
  });

  revalidatePath("/app");
  revalidatePath("/settings");
  return {
    error: null,
    success: settingFirstPassword ? "Password created." : "Password updated.",
  };
}

export async function signOutAction() {
  const jar = await cookies();
  jar.delete(BP_SESSION_COOKIE);
  redirect("/");
}
