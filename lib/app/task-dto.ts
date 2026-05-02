import type { Task as PrismaTask } from "@prisma/client";

export type AppTask = {
  id: string;
  title: string;
  tags: string[];
  whenText: string;
  priority: "Low" | "Medium" | "High";
  rawThought: string | null;
  dueAt: string | null;
  notes: string | null;
  estimatedMinutes: number | null;
  done: boolean;
  completedAt: string | null;
  createdAt: string;
};

function parseTagsJson(raw: string): string[] {
  try {
    const p = JSON.parse(raw) as unknown;
    if (!Array.isArray(p)) return [];
    return p
      .filter((x): x is string => typeof x === "string")
      .map((x) => x.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

function normalizePriority(p: string): AppTask["priority"] {
  if (p === "Low" || p === "Medium" || p === "High") return p;
  return "Medium";
}

export function taskRowToDto(row: PrismaTask): AppTask {
  return {
    id: row.id,
    title: row.title,
    tags: parseTagsJson(row.tags),
    whenText: row.whenText,
    priority: normalizePriority(row.priority),
    rawThought: row.rawThought,
    dueAt: row.dueAt?.toISOString() ?? null,
    notes: row.notes,
    estimatedMinutes: row.estimatedMinutes,
    done: row.done,
    completedAt: row.completedAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}
