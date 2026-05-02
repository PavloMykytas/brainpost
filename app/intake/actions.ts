"use server";

import { parseThoughtFromText } from "@/lib/intake/parse-thought";

export async function parseIntakeThought(text: string) {
  return parseThoughtFromText(text);
}
