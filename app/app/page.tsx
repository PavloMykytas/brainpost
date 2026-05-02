import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/app-shell";
import { taskRowToDto } from "@/lib/app/task-dto";
import { effectiveDisplayName } from "@/lib/display-name";
import { getSessionUserId } from "@/lib/auth/session";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Inbox — Brainpost",
  description: "Your structured tasks from every thought.",
};

export default async function AppPage() {
  const uid = await getSessionUserId();
  if (!uid) {
    redirect("/signup?next=%2Fapp");
  }

  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { name: true, email: true, displayName: true },
  });
  if (!user) {
    redirect("/signup?next=%2Fapp");
  }

  const rows = await prisma.task.findMany({
    where: { userId: uid },
    orderBy: { createdAt: "desc" },
  });

  const tasks = rows.map(taskRowToDto);

  return (
    <AppShell
      displayName={effectiveDisplayName(user.name, user.displayName)}
      email={user.email}
      tasks={tasks}
    />
  );
}
