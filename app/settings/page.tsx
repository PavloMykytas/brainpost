import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SettingsScreen } from "@/components/app/settings-screen";
import { getSessionUserId } from "@/lib/auth/session";
import { postInboxAddress } from "@/lib/post-inbox-address";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Settings — Brainpost",
  description: "Account, email, password, and preferences.",
};

export default async function SettingsPage() {
  const uid = await getSessionUserId();
  if (!uid) {
    redirect("/signup?next=%2Fsettings");
  }

  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: {
      id: true,
      name: true,
      email: true,
      displayName: true,
      timeZone: true,
      passwordHash: true,
    },
  });
  if (!user) {
    redirect("/signup?next=%2Fsettings");
  }

  const postInbox = postInboxAddress(user.email, user.id);

  return (
    <SettingsScreen
      userId={user.id}
      name={user.name}
      email={user.email}
      displayName={user.displayName}
      timeZone={user.timeZone}
      postInbox={postInbox}
      hasPassword={user.passwordHash != null}
    />
  );
}
