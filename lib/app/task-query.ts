import type { AppTask } from "./task-dto";

/** Every filterable column on a task */
export type TaskFilterFieldId =
  | "title"
  | "whenText"
  | "tags"
  | "dueAt"
  | "createdAt"
  | "completedAt"
  | "priority"
  | "done"
  | "estimatedMinutes"
  | "notes"
  | "rawThought";

export type TextOp =
  | "contains"
  | "not_contains"
  | "is"
  | "is_not"
  | "starts_with"
  | "ends_with"
  | "is_empty"
  | "is_not_empty";

export type EnumOp = "is" | "is_not";

export type DateOp = "before" | "after" | "on" | "is_empty" | "is_not_empty";

export type NumberOp = "eq" | "gt" | "lt" | "gte" | "lte" | "is_empty" | "is_not_empty";

export type TaskFilterRule = {
  id: string;
  field: TaskFilterFieldId;
  op: TextOp | EnumOp | DateOp | NumberOp;
  /** Meaning depends on field + op (text, ISO date yyyy-mm-dd, number string, priority, open|done) */
  value: string;
};

export type SortFieldId =
  | "title"
  | "whenText"
  | "dueAt"
  | "createdAt"
  | "completedAt"
  | "priority"
  | "done"
  | "estimatedMinutes";

export type SortDirection = "asc" | "desc";

export type TaskSort = {
  field: SortFieldId;
  direction: SortDirection;
} | null;

export const FILTER_FIELD_LIST: {
  id: TaskFilterFieldId;
  label: string;
  kind: "text" | "tags" | "date" | "priority" | "status" | "estimate";
}[] = [
  { id: "title", label: "Title", kind: "text" },
  { id: "whenText", label: "When", kind: "text" },
  { id: "tags", label: "Tags", kind: "tags" },
  { id: "dueAt", label: "Due", kind: "date" },
  { id: "createdAt", label: "Created", kind: "date" },
  { id: "completedAt", label: "Completed", kind: "date" },
  { id: "priority", label: "Priority", kind: "priority" },
  { id: "done", label: "Status", kind: "status" },
  { id: "estimatedMinutes", label: "Estimate (min)", kind: "estimate" },
  { id: "notes", label: "Notes", kind: "text" },
  { id: "rawThought", label: "Original post", kind: "text" },
];

export const SORT_FIELD_LIST: { id: SortFieldId; label: string }[] = [
  { id: "title", label: "Title" },
  { id: "whenText", label: "When" },
  { id: "dueAt", label: "Due" },
  { id: "createdAt", label: "Created" },
  { id: "completedAt", label: "Completed" },
  { id: "priority", label: "Priority" },
  { id: "done", label: "Status" },
  { id: "estimatedMinutes", label: "Estimate" },
];

export function opsForField(field: TaskFilterFieldId): TaskFilterRule["op"][] {
  const meta = FILTER_FIELD_LIST.find((f) => f.id === field);
  if (!meta) return ["contains"];
  switch (meta.kind) {
    case "text":
    case "tags":
      return [
        "contains",
        "not_contains",
        "is",
        "is_not",
        "starts_with",
        "ends_with",
        "is_empty",
        "is_not_empty",
      ];
    case "date":
      return ["before", "after", "on", "is_empty", "is_not_empty"];
    case "priority":
      return ["is", "is_not"];
    case "status":
      return ["is"];
    case "estimate":
      return ["eq", "gt", "lt", "gte", "lte", "is_empty", "is_not_empty"];
    default:
      return ["contains"];
  }
}

export function defaultOpForField(field: TaskFilterFieldId): TaskFilterRule["op"] {
  const ops = opsForField(field);
  return ops[0] ?? "contains";
}

export function defaultValueForField(field: TaskFilterFieldId): string {
  if (field === "priority") return "High";
  if (field === "done") return "open";
  return "";
}

function norm(s: string): string {
  return s.trim().toLowerCase();
}

function textField(task: AppTask, field: TaskFilterFieldId): string {
  switch (field) {
    case "title":
      return task.title;
    case "whenText":
      return task.whenText;
    case "notes":
      return task.notes ?? "";
    case "rawThought":
      return task.rawThought ?? "";
    default:
      return "";
  }
}

function tagsBlob(task: AppTask): string {
  return task.tags.join(" ").toLowerCase();
}

function dayStartMs(isoDate: string): number {
  const d = new Date(isoDate + "T12:00:00");
  return Number.isNaN(d.getTime()) ? NaN : new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function taskDayMs(iso: string | null): number | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function matchesTextOp(
  hay: string,
  op: TextOp,
  needle: string,
): boolean {
  const h = hay.toLowerCase();
  const n = needle.trim().toLowerCase();
  switch (op) {
    case "contains":
      return n === "" ? true : h.includes(n);
    case "not_contains":
      return n === "" ? true : !h.includes(n);
    case "is":
      return h === n;
    case "is_not":
      return h !== n;
    case "starts_with":
      return n === "" ? true : h.startsWith(n);
    case "ends_with":
      return n === "" ? true : h.endsWith(n);
    case "is_empty":
      return hay.trim() === "";
    case "is_not_empty":
      return hay.trim() !== "";
    default:
      return true;
  }
}

function matchesDateField(iso: string | null, op: DateOp, value: string): boolean {
  switch (op) {
    case "is_empty":
      return iso == null;
    case "is_not_empty":
      return iso != null;
    case "before": {
      const t = taskDayMs(iso);
      const v = dayStartMs(value.slice(0, 10));
      if (t == null || Number.isNaN(v)) return false;
      return t < v;
    }
    case "after": {
      const t = taskDayMs(iso);
      const v = dayStartMs(value.slice(0, 10));
      if (t == null || Number.isNaN(v)) return false;
      return t > v;
    }
    case "on": {
      const t = taskDayMs(iso);
      const v = dayStartMs(value.slice(0, 10));
      if (t == null || Number.isNaN(v)) return false;
      return t === v;
    }
    default:
      return true;
  }
}

function matchesNumberField(
  n: number | null,
  op: NumberOp,
  value: string,
): boolean {
  const parsed = Number(value.trim());
  switch (op) {
    case "is_empty":
      return n == null;
    case "is_not_empty":
      return n != null;
    case "eq":
      return n != null && Number.isFinite(parsed) && n === parsed;
    case "gt":
      return n != null && Number.isFinite(parsed) && n > parsed;
    case "lt":
      return n != null && Number.isFinite(parsed) && n < parsed;
    case "gte":
      return n != null && Number.isFinite(parsed) && n >= parsed;
    case "lte":
      return n != null && Number.isFinite(parsed) && n <= parsed;
    default:
      return true;
  }
}

function ruleMatches(task: AppTask, rule: TaskFilterRule): boolean {
  const { field, op, value } = rule;

  if (field === "title" || field === "whenText" || field === "notes" || field === "rawThought") {
    return matchesTextOp(textField(task, field), op as TextOp, value);
  }

  if (field === "tags") {
    if (op === "is_empty") return task.tags.length === 0;
    if (op === "is_not_empty") return task.tags.length > 0;
    const joined = tagsBlob(task);
    const needle = value.trim().toLowerCase();
    const anyTag = task.tags.some((t) => t.toLowerCase().includes(needle));
    const inBlob = needle !== "" && joined.includes(needle);
    const hay = task.tags.join(", ");
    switch (op as TextOp) {
      case "contains":
        return needle === "" ? true : anyTag || inBlob;
      case "not_contains":
        return needle === "" ? true : !anyTag && !inBlob;
      case "is":
        return norm(hay) === needle;
      case "is_not":
        return norm(hay) !== needle;
      case "starts_with":
        return task.tags.some((t) => t.toLowerCase().startsWith(needle));
      case "ends_with":
        return task.tags.some((t) => t.toLowerCase().endsWith(needle));
      default:
        return true;
    }
  }

  if (field === "dueAt") return matchesDateField(task.dueAt, op as DateOp, value);
  if (field === "createdAt") return matchesDateField(task.createdAt, op as DateOp, value);
  if (field === "completedAt") return matchesDateField(task.completedAt, op as DateOp, value);

  if (field === "priority") {
    const p = task.priority;
    if (op === "is") return p === (value as AppTask["priority"]);
    if (op === "is_not") return p !== (value as AppTask["priority"]);
    return true;
  }

  if (field === "done") {
    const wantDone = value === "done";
    if (op === "is") return task.done === wantDone;
    return true;
  }

  if (field === "estimatedMinutes") {
    return matchesNumberField(task.estimatedMinutes, op as NumberOp, value);
  }

  return true;
}

export function applyTaskFilterRules(tasks: AppTask[], rules: TaskFilterRule[]): AppTask[] {
  if (rules.length === 0) return tasks.slice();
  return tasks.filter((t) => rules.every((r) => ruleMatches(t, r)));
}

const PRI_ORDER: Record<AppTask["priority"], number> = { High: 0, Medium: 1, Low: 2 };

function sortComparable(
  task: AppTask,
  field: SortFieldId,
): string | number | null {
  switch (field) {
    case "title":
      return task.title.toLowerCase();
    case "whenText":
      return task.whenText.toLowerCase();
    case "dueAt":
      return task.dueAt ? new Date(task.dueAt).getTime() : null;
    case "createdAt":
      return new Date(task.createdAt).getTime();
    case "completedAt":
      return task.completedAt ? new Date(task.completedAt).getTime() : null;
    case "priority":
      return PRI_ORDER[task.priority];
    case "done":
      return task.done ? 1 : 0;
    case "estimatedMinutes":
      return task.estimatedMinutes ?? null;
    default:
      return null;
  }
}

export function sortTasks(tasks: AppTask[], sort: TaskSort): AppTask[] {
  if (!sort) return tasks.slice();
  const { field, direction } = sort;
  const mul = direction === "asc" ? 1 : -1;
  const out = tasks.slice();
  out.sort((a, b) => {
    const va = sortComparable(a, field);
    const vb = sortComparable(b, field);
    if (va === vb) return 0;
    if (va === null || va === "") return 1;
    if (vb === null || vb === "") return -1;
    if (typeof va === "number" && typeof vb === "number") {
      return va < vb ? -mul : mul;
    }
    const sa = String(va);
    const sb = String(vb);
    return sa < sb ? -mul : sa > sb ? mul : 0;
  });
  return out;
}

export function formatOpLabel(op: TaskFilterRule["op"]): string {
  const map: Record<string, string> = {
    contains: "contains",
    not_contains: "does not contain",
    is: "is",
    is_not: "is not",
    starts_with: "starts with",
    ends_with: "ends with",
    is_empty: "is empty",
    is_not_empty: "is not empty",
    before: "before",
    after: "after",
    on: "on",
    eq: "=",
    gt: ">",
    lt: "<",
    gte: "≥",
    lte: "≤",
  };
  return map[op] ?? String(op);
}

export function formatFilterChip(rule: TaskFilterRule): string {
  const field = FILTER_FIELD_LIST.find((f) => f.id === rule.field)?.label ?? rule.field;
  const op = formatOpLabel(rule.op);
  if (
    rule.op === "is_empty" ||
    rule.op === "is_not_empty" ||
    (rule.field === "done" && rule.op === "is")
  ) {
    const v =
      rule.field === "done" && rule.op === "is"
        ? rule.value === "done"
          ? "Done"
          : "Open"
        : "";
    return v ? `${field}: ${v}` : `${field} ${op}`;
  }
  if (rule.field === "priority" && (rule.op === "is" || rule.op === "is_not")) {
    return `${field} ${op} ${rule.value}`;
  }
  if (
    ["before", "after", "on"].includes(rule.op) &&
    (rule.field === "dueAt" || rule.field === "createdAt" || rule.field === "completedAt")
  ) {
    return `${field} ${op} ${rule.value.slice(0, 10) || "…"}`;
  }
  if (["eq", "gt", "lt", "gte", "lte"].includes(rule.op)) {
    return `${field} ${op} ${rule.value || "…"}`;
  }
  const preview = rule.value.length > 18 ? `${rule.value.slice(0, 18)}…` : rule.value;
  return `${field} ${op}${preview ? ` "${preview}"` : ""}`;
}
