import type { Metadata } from "next";
import { IntakeClient } from "@/components/intake/intake-client";

export const metadata: Metadata = {
  title: "Your first thought — Brainpost",
  description:
    "Turn a messy thought into a structured task with title, tags, timing, and priority.",
};

export default function IntakePage() {
  return <IntakeClient />;
}
