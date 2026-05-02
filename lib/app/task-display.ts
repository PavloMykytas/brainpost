import type { AppTask } from "./task-dto";

const locale = "en-US";

/** Traffic-light dots (High → red, Medium → yellow, Low → green), aligned with 🔴🟡🟢 */
export function priorityDotColor(p: AppTask["priority"]): string {
  if (p === "High") return "#E53935";
  if (p === "Medium") return "#F9A825";
  return "#43A047";
}

export function formatDueDateTime(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
}

export function formatCompletedDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatEstimatedMinutes(minutes: number | null): string | null {
  if (minutes == null || minutes <= 0) return null;
  return `~${minutes} min`;
}

export function isTaskOverdue(task: Pick<AppTask, "done" | "dueAt">): boolean {
  if (task.done || !task.dueAt) return false;
  const t = new Date(task.dueAt).getTime();
  if (Number.isNaN(t)) return false;
  return t < Date.now();
}
