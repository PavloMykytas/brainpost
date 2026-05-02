"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FILTER_FIELD_LIST,
  SORT_FIELD_LIST,
  type TaskFilterFieldId,
  type TaskFilterRule,
  type TaskSort,
  defaultOpForField,
  defaultValueForField,
  formatFilterChip,
  formatOpLabel,
  opsForField,
} from "@/lib/app/task-query";

function todayYmd(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function newRule(field: TaskFilterFieldId): TaskFilterRule {
  const op = defaultOpForField(field);
  let value = defaultValueForField(field);
  if (field === "dueAt" || field === "createdAt" || field === "completedAt") {
    if (op === "before" || op === "after" || op === "on") value = todayYmd();
  }
  return {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `r-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    field,
    op,
    value,
  };
}

function useOnClickOutside(
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void,
  active: boolean,
) {
  useEffect(() => {
    if (!active) return;
    const fn = (e: MouseEvent) => {
      const el = ref.current;
      if (el && !el.contains(e.target as Node)) handler();
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [ref, handler, active]);
}

type FieldMenuProps = {
  search: string;
  onSearchChange: (s: string) => void;
  onPick: (field: TaskFilterFieldId) => void;
};

function FieldMenuInner({ search, onSearchChange, onPick }: FieldMenuProps) {
  const q = search.trim().toLowerCase();
  const items = useMemo(
    () =>
      FILTER_FIELD_LIST.filter(
        (f) => !q || f.label.toLowerCase().includes(q) || f.id.toLowerCase().includes(q),
      ),
    [q],
  );

  return (
    <div
      className="absolute left-0 top-full z-50 mt-1 w-[min(100vw-2rem,280px)] max-h-[min(70vh,360px)] overflow-y-auto rounded-lg border py-1 shadow-lg"
      style={{
        background: "var(--paper)",
        borderColor: "var(--line-2)",
        boxShadow: "0 12px 40px rgba(0,0,0,.12)",
      }}
    >
      <div className="border-b px-2 py-2" style={{ borderColor: "var(--line)" }}>
        <input
          autoFocus
          type="search"
          placeholder="Filter by…"
          className="input w-full py-2 text-[13px]"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <ul className="py-1">
        {items.map((f) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => onPick(f.id)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13.5px] hover:bg-black/[0.04]"
              style={{ color: "var(--ink-2)" }}
            >
              <FieldIcon kind={f.kind} />
              {f.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FieldIcon({ kind }: { kind: (typeof FILTER_FIELD_LIST)[number]["kind"] }) {
  const stroke = "currentColor";
  if (kind === "text" || kind === "tags")
    return (
      <span className="font-mono text-[11px] font-semibold opacity-70" aria-hidden>
        Aa
      </span>
    );
  if (kind === "date")
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0 opacity-70" aria-hidden>
        <rect x="1.5" y="2.5" width="11" height="9" rx="1" stroke={stroke} strokeWidth="1.2" fill="none" />
        <path d="M1.5 5h11M4 1.5V4M10 1.5V4" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  if (kind === "priority" || kind === "status")
    return (
      <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border opacity-70" aria-hidden>
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      </span>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0 opacity-70" aria-hidden>
      <text x="3" y="11" fontSize="10" fill={stroke}>
        #
      </text>
    </svg>
  );
}

function RuleEditor({
  rule,
  onChange,
  onRemove,
  onClose,
}: {
  rule: TaskFilterRule;
  onChange: (r: TaskFilterRule) => void;
  onRemove: () => void;
  onClose: () => void;
}) {
  const ops = opsForField(rule.field);
  const meta = FILTER_FIELD_LIST.find((f) => f.id === rule.field);

  const setField = (field: TaskFilterFieldId) => {
    const next = newRule(field);
    onChange({ ...next, id: rule.id });
  };

  return (
    <div
      className="absolute left-0 top-full z-50 mt-1 w-[min(100vw-2rem,320px)] rounded-lg border p-3 shadow-lg"
      style={{
        background: "var(--paper)",
        borderColor: "var(--line-2)",
        boxShadow: "0 12px 40px rgba(0,0,0,.12)",
      }}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[.12em]" style={{ color: "var(--ink-4)" }}>
          Edit filter
        </span>
        <button
          type="button"
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-md text-[16px] hover:bg-black/5"
          style={{ color: "var(--ink-4)" }}
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div className="space-y-2">
        <label className="block">
          <span className="mb-1 block text-[11px]" style={{ color: "var(--ink-4)" }}>
            Field
          </span>
          <select
            className="input h-10 w-full cursor-pointer py-0 text-[13px]"
            value={rule.field}
            onChange={(e) => setField(e.target.value as TaskFilterFieldId)}
          >
            {FILTER_FIELD_LIST.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px]" style={{ color: "var(--ink-4)" }}>
            Condition
          </span>
          <select
            className="input h-10 w-full cursor-pointer py-0 text-[13px]"
            value={rule.op}
            onChange={(e) => {
              const op = e.target.value as TaskFilterRule["op"];
              let value = rule.value;
              if (op === "is_empty" || op === "is_not_empty") value = "";
              if (
                (rule.field === "dueAt" ||
                  rule.field === "createdAt" ||
                  rule.field === "completedAt") &&
                (op === "before" || op === "after" || op === "on") &&
                !value
              ) {
                value = todayYmd();
              }
              onChange({ ...rule, op, value });
            }}
          >
            {ops.map((o) => (
              <option key={o} value={o}>
                {formatOpLabel(o)}
              </option>
            ))}
          </select>
        </label>
        {rule.op !== "is_empty" && rule.op !== "is_not_empty" ? (
          <label className="block">
            <span className="mb-1 block text-[11px]" style={{ color: "var(--ink-4)" }}>
              Value
            </span>
            {meta?.kind === "priority" ? (
              <select
                className="input h-10 w-full cursor-pointer py-0 text-[13px]"
                value={rule.value}
                onChange={(e) => onChange({ ...rule, value: e.target.value })}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            ) : meta?.kind === "status" ? (
              <select
                className="input h-10 w-full cursor-pointer py-0 text-[13px]"
                value={rule.value}
                onChange={(e) => onChange({ ...rule, value: e.target.value })}
              >
                <option value="open">Open</option>
                <option value="done">Done</option>
              </select>
            ) : meta?.kind === "date" ? (
              <input
                type="date"
                className="input h-10 w-full py-0 text-[13px]"
                value={rule.value.slice(0, 10)}
                onChange={(e) => onChange({ ...rule, value: e.target.value })}
              />
            ) : meta?.kind === "estimate" ? (
              <input
                type="number"
                min={1}
                className="input h-10 w-full py-0 text-[13px]"
                value={rule.value}
                onChange={(e) => onChange({ ...rule, value: e.target.value })}
              />
            ) : (
              <input
                type="text"
                className="input h-10 w-full py-0 text-[13px]"
                placeholder="Type a value…"
                value={rule.value}
                onChange={(e) => onChange({ ...rule, value: e.target.value })}
              />
            )}
          </label>
        ) : null}
      </div>
      <div className="mt-3 flex justify-between gap-2 border-t pt-3" style={{ borderColor: "var(--line)" }}>
        <button
          type="button"
          onClick={onRemove}
          className="text-[13px] font-medium"
          style={{ color: "var(--accent-deep)" }}
        >
          Remove filter
        </button>
      </div>
    </div>
  );
}

function SortEditor({
  initialSort,
  onApply,
  onClear,
  onClose,
}: {
  initialSort: TaskSort;
  onApply: (s: NonNullable<TaskSort>) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<NonNullable<TaskSort>>(
    () =>
      initialSort ?? {
        field: "createdAt",
        direction: "desc",
      },
  );

  return (
    <div
      className="absolute left-0 top-full z-50 mt-1 w-[min(100vw-2rem,280px)] rounded-lg border p-3 shadow-lg"
      style={{
        background: "var(--paper)",
        borderColor: "var(--line-2)",
        boxShadow: "0 12px 40px rgba(0,0,0,.12)",
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[.12em]" style={{ color: "var(--ink-4)" }}>
          Sort
        </span>
        <button
          type="button"
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-md text-[16px] hover:bg-black/5"
          style={{ color: "var(--ink-4)" }}
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div className="space-y-2">
        <label className="block">
          <span className="mb-1 block text-[11px]" style={{ color: "var(--ink-4)" }}>
            Property
          </span>
          <select
            className="input h-10 w-full cursor-pointer py-0 text-[13px]"
            value={draft.field}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                field: e.target.value as NonNullable<TaskSort>["field"],
              }))
            }
          >
            {SORT_FIELD_LIST.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px]" style={{ color: "var(--ink-4)" }}>
            Direction
          </span>
          <select
            className="input h-10 w-full cursor-pointer py-0 text-[13px]"
            value={draft.direction}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                direction: e.target.value as "asc" | "desc",
              }))
            }
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 border-t pt-3" style={{ borderColor: "var(--line)" }}>
        <button
          type="button"
          className="btn-accent px-3 py-2 text-[13px]"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
        >
          Apply
        </button>
        <button
          type="button"
          className="btn-ghost px-3 py-2 text-[13px]"
          onClick={() => {
            onClear();
            onClose();
          }}
        >
          Clear sort
        </button>
      </div>
    </div>
  );
}

type TaskQueryToolbarProps = {
  rules: TaskFilterRule[];
  onRulesChange: (rules: TaskFilterRule[]) => void;
  sort: TaskSort;
  onSortChange: (sort: TaskSort) => void;
};

export function TaskQueryToolbar({ rules, onRulesChange, sort, onSortChange }: TaskQueryToolbarProps) {
  const [fieldSearch, setFieldSearch] = useState("");
  const [menu, setMenu] = useState<null | "fields" | "sort" | string>(null);
  const [sortEditorKey, setSortEditorKey] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const closeAll = useCallback(() => {
    setMenu(null);
    setFieldSearch("");
  }, []);

  useOnClickOutside(wrapRef, closeAll, menu !== null);

  const updateRule = useCallback(
    (id: string, next: TaskFilterRule) => {
      onRulesChange(rules.map((r) => (r.id === id ? next : r)));
    },
    [rules, onRulesChange],
  );

  const removeRule = useCallback(
    (id: string) => {
      onRulesChange(rules.filter((r) => r.id !== id));
      setMenu((m) => (m === id ? null : m));
    },
    [rules, onRulesChange],
  );

  const addRule = useCallback(
    (field: TaskFilterFieldId) => {
      onRulesChange([...rules, newRule(field)]);
      setMenu(null);
      setFieldSearch("");
    },
    [rules, onRulesChange],
  );

  const openFields = useCallback(() => {
    setMenu("fields");
    setFieldSearch("");
  }, []);

  return (
    <div ref={wrapRef} className="relative flex flex-wrap items-center gap-2">
      <div className="relative inline-flex">
        <button
          type="button"
          onClick={() => setMenu((m) => (m === "fields" ? null : "fields"))}
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12.5px] font-medium"
          style={{
            borderColor: "var(--line-2)",
            color: "var(--ink-2)",
            background: menu === "fields" ? "rgba(0,0,0,.06)" : "transparent",
          }}
          aria-expanded={menu === "fields"}
          aria-haspopup="listbox"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" className="opacity-70" aria-hidden>
            <path
              d="M2 3.5h10M4 7h6M6 10.5h2"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
          Filter
        </button>
        {menu === "fields" ? (
          <div className="absolute left-0 top-full z-50 pt-1">
            <FieldMenuInner
              search={fieldSearch}
              onSearchChange={setFieldSearch}
              onPick={(field) => {
                addRule(field);
              }}
            />
          </div>
        ) : null}
      </div>

      <div className="relative inline-flex">
        <button
          type="button"
          onClick={() =>
            setMenu((m) => {
              if (m === "sort") return null;
              setSortEditorKey((k) => k + 1);
              return "sort";
            })
          }
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12.5px] font-medium"
          style={{
            borderColor: "var(--line-2)",
            color: "var(--ink-2)",
            background: menu === "sort" ? "rgba(0,0,0,.06)" : "transparent",
          }}
          aria-expanded={menu === "sort"}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" className="opacity-70" aria-hidden>
            <path d="M4 2v10M4 2l2 2M4 2L2 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M10 12V2m0 10l2-2m-2 2l-2-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Sort
          {sort ? (
            <span className="ml-0.5 max-w-[100px] truncate font-mono text-[10px] opacity-80">
              {sort.direction === "desc" ? "↓" : "↑"}{" "}
              {SORT_FIELD_LIST.find((f) => f.id === sort.field)?.label ?? sort.field}
            </span>
          ) : null}
        </button>
        {menu === "sort" ? (
          <div className="absolute left-0 top-full z-50 pt-1">
            <SortEditor
              key={sortEditorKey}
              initialSort={sort}
              onApply={(s) => onSortChange(s)}
              onClear={() => onSortChange(null)}
              onClose={closeAll}
            />
          </div>
        ) : null}
      </div>

      {rules.map((r) => (
        <div key={r.id} className="relative inline-flex max-w-full">
          <button
            type="button"
            onClick={() => setMenu((m) => (m === r.id ? null : r.id))}
            className="inline-flex max-w-[min(100%,220px)] items-center gap-1 truncate rounded-md border px-2.5 py-1.5 text-left text-[12px] font-medium"
            style={{
              borderColor: "var(--accent)",
              background: "rgba(224,99,28,.1)",
              color: "var(--accent-deep)",
            }}
            title={formatFilterChip(r)}
          >
            <span className="truncate">{formatFilterChip(r)}</span>
            <span className="shrink-0 opacity-60">▾</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              removeRule(r.id);
            }}
            className="ml-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md text-[14px] hover:bg-black/5"
            style={{ color: "var(--ink-4)" }}
            aria-label="Remove filter"
          >
            ×
          </button>
          {menu === r.id ? (
            <div className="absolute left-0 top-full z-50 pt-1">
              <RuleEditor
                rule={r}
                onChange={(next) => updateRule(r.id, next)}
                onRemove={() => removeRule(r.id)}
                onClose={closeAll}
              />
            </div>
          ) : null}
        </div>
      ))}

      <button
        type="button"
        onClick={openFields}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[12.5px] font-medium hover:bg-black/[0.04]"
        style={{ color: "var(--ink-3)" }}
      >
        + Filter
      </button>
    </div>
  );
}
