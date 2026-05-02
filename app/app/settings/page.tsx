import { redirect } from "next/navigation";

/** Legacy URL; canonical settings live at `/settings`. */
export default function LegacyAppSettingsPage() {
  redirect("/settings");
}
