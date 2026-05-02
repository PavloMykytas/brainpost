"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import {
  postThoughtFromComposer,
  toggleTaskDone,
} from "@/app/app/actions";
import type { AppTask } from "@/lib/app/task-dto";
import {
  formatCompletedDate,
  formatDueDateTime,
  formatEstimatedMinutes,
  isTaskOverdue,
  priorityDotColor,
} from "@/lib/app/task-display";
import { Brandmark } from "@/components/landing/brandmark";
import { IntakeTag } from "@/components/intake/tag";
import { VoiceInputButton } from "@/components/voice-input-button";
import { TaskQueryToolbar } from "@/components/app/task-query-toolbar";
import {
  applyTaskFilterRules,
  sortTasks,
  type TaskFilterRule,
  type TaskSort,
} from "@/lib/app/task-query";

type View = "inbox" | "today" | "upcoming" | "done";

const DEFAULT_OPEN_RULE: TaskFilterRule = {
  id: "bp-default-open",
  field: "done",
  op: "is",
  value: "open",
};

function isTodayish(whenText: string): boolean {
  return /\btoday\b/i.test(whenText);
}

function SidebarItem({
  icon,
  label,
  count,
  active,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[14px]"
      style={{
        background: active ? "rgba(0,0,0,.06)" : "transparent",
        color: active ? "var(--ink)" : "var(--ink-2)",
        fontWeight: active ? 600 : 500,
      }}
    >
      <span
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
        style={{ color: active ? "var(--accent)" : "var(--ink-4)" }}
      >
        {icon}
      </span>
      <span className="flex-1">{label}</span>
      {count !== undefined ? (
        <span className="font-mono text-[11.5px]" style={{ color: "var(--ink-4)" }}>
          {count}
        </span>
      ) : null}
    </button>
  );
}

function TaskRow({
  task,
  selected,
  onOpen,
  onToggle,
}: {
  task: AppTask;
  selected: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group flex cursor-pointer items-start gap-3 rounded-md px-4 py-3"
      style={{
        background: selected ? "rgba(224,99,28,.08)" : "transparent",
        borderBottom: ".5px solid var(--line)",
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-[5px]"
        style={{
          border: `1.2px solid ${task.done ? "var(--accent)" : "var(--ink-4)"}`,
          background: task.done ? "var(--accent)" : "transparent",
        }}
        aria-label={task.done ? "Mark not done" : "Mark done"}
      >
        {task.done ? (
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
            <path
              d="M2 5.2l2 2L8 3"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        ) : null}
      </button>
      <div className="min-w-0 flex-1">
        <div
          className="truncate text-[14.5px]"
          style={{
            color: task.done ? "var(--ink-4)" : "var(--ink)",
            textDecoration: task.done ? "line-through" : "none",
          }}
        >
          {task.title}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px]" style={{ color: "var(--ink-3)" }}>
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: priorityDotColor(task.priority) }}
          />
          <span
            style={{
              color: isTaskOverdue(task) ? "var(--accent-deep)" : undefined,
            }}
          >
            {formatDueDateTime(task.dueAt) ?? task.whenText}
          </span>
          {formatEstimatedMinutes(task.estimatedMinutes) ? (
            <span style={{ color: "var(--ink-4)" }}>
              {formatEstimatedMinutes(task.estimatedMinutes)}
            </span>
          ) : null}
          {task.tags.map((t) => (
            <IntakeTag key={t} tone="neutral">
              {t}
            </IntakeTag>
          ))}
        </div>
      </div>
    </div>
  );
}

function Composer({ onPosted }: { onPosted: () => void }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = useCallback(async () => {
    const t = text.trim();
    if (!t || busy) return;
    setBusy(true);
    setErr(null);
    const r = await postThoughtFromComposer(t);
    setBusy(false);
    if (r.ok) {
      setText("");
      setOpen(false);
      onPosted();
      return;
    }
    if (r.needAuth) {
      window.location.href = "/signup?next=%2Fapp";
      return;
    }
    setErr(r.error);
  }, [text, busy, onPosted]);

  return (
    <div className="card p-3" style={{ background: "var(--paper)" }}>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center gap-3 px-3 py-2 text-left text-[14px]"
          style={{ color: "var(--ink-4)" }}
        >
          <span
            className="grid h-5 w-5 place-items-center rounded-md"
            style={{ background: "var(--accent)" }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <path
                d="M5 1v8M1 5h8"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Post a thought…
          <span className="ml-auto font-mono text-[11.5px]" style={{ color: "var(--ink-4)" }}>
            ⌘ N
          </span>
        </button>
      ) : (
        <div>
          <div className="flex gap-1.5 px-2 pt-2">
            <textarea
              autoFocus
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  void submit();
                }
                if (e.key === "Escape") setOpen(false);
              }}
              placeholder="What's on your mind?"
              className="min-w-0 flex-1 resize-none bg-transparent px-1 py-2 font-mono text-[14.5px] outline-none"
              style={{ color: "var(--ink-2)" }}
            />
            <VoiceInputButton
              disabled={busy}
              className="shrink-0 pt-1"
              onTranscript={(t) =>
                setText((prev) => {
                  const p = prev.trim();
                  return p ? `${p} ${t}` : t;
                })
              }
            />
          </div>
          {err ? (
            <p className="px-3 text-[13px] font-medium" style={{ color: "var(--accent-deep)" }}>
              {err}
            </p>
          ) : null}
          <div className="mt-1 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-2 py-1.5 text-[12.5px]"
              style={{ color: "var(--ink-3)" }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void submit()}
              disabled={!text.trim() || busy}
              className="btn-accent px-3.5 py-2 text-[13px] disabled:opacity-50"
            >
              {busy ? "Structuring…" : "Post →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TaskDetail({
  task,
  onClose,
  onToggleDone,
}: {
  task: AppTask;
  onClose: () => void;
  onToggleDone: () => void;
}) {
  return (
    <aside
      className="flex min-h-[280px] flex-col border-t lg:min-h-0 lg:w-[400px] lg:shrink-0 lg:border-l lg:border-t-0"
      style={{ borderColor: "var(--line-2)", background: "var(--paper)" }}
    >
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: ".5px solid var(--line)" }}
      >
        <span
          className="text-[12px] font-semibold uppercase tracking-[.14em]"
          style={{ color: "var(--ink-4)" }}
        >
          Task
        </span>
        <button
          type="button"
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-md text-[18px] hover:bg-black/5"
          style={{ color: "var(--ink-3)" }}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6">
        <h2 className="text-[22px] font-semibold tracking-tight">{task.title}</h2>
        <div className="grid grid-cols-[80px_1fr] items-start gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            Tags
          </span>
          <div className="flex flex-wrap gap-1.5">
            {task.tags.map((t) => (
              <IntakeTag key={t}>{t}</IntakeTag>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            When
          </span>
          <span className="text-[14px]">{task.whenText}</span>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-start gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            Due
          </span>
          <div className="space-y-1">
            <span
              className="text-[14px]"
              style={{
                color: isTaskOverdue(task) ? "var(--accent-deep)" : "var(--ink)",
                fontWeight: isTaskOverdue(task) ? 600 : 400,
              }}
            >
              {formatDueDateTime(task.dueAt) ?? "—"}
            </span>
            {isTaskOverdue(task) ? (
              <span className="block text-[12px]" style={{ color: "var(--accent-deep)" }}>
                Past due
              </span>
            ) : null}
          </div>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            Priority
          </span>
          <span className="inline-flex items-center gap-2 text-[14px]">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: priorityDotColor(task.priority) }}
            />
            {task.priority}
          </span>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            Status
          </span>
          <span className="text-[14px]" style={{ color: "var(--ink-2)" }}>
            {task.done ? "Done" : "Open"}
          </span>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
            Estimate
          </span>
          <span className="text-[14px]" style={{ color: "var(--ink-2)" }}>
            {formatEstimatedMinutes(task.estimatedMinutes) ?? "—"}
          </span>
        </div>
        {task.done && formatCompletedDate(task.completedAt) ? (
          <div className="grid grid-cols-[80px_1fr] items-center gap-3">
            <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
              Completed
            </span>
            <span className="text-[14px]" style={{ color: "var(--ink-2)" }}>
              {formatCompletedDate(task.completedAt)}
            </span>
          </div>
        ) : null}
        <div>
          <div
            className="mb-2.5 text-[12px] font-semibold uppercase tracking-[.14em]"
            style={{ color: "var(--ink-4)" }}
          >
            Notes
          </div>
          <div
            className="min-h-[48px] rounded-md p-3 font-mono text-[12.5px] leading-relaxed"
            style={{
              background: "var(--cream-2)",
              color: task.notes ? "var(--ink-3)" : "var(--ink-4)",
              fontStyle: task.notes ? "normal" : "italic",
            }}
          >
            {task.notes ?? "No notes yet."}
          </div>
        </div>
        {task.rawThought ? (
          <div>
            <div
              className="mb-2.5 text-[12px] font-semibold uppercase tracking-[.14em]"
              style={{ color: "var(--ink-4)" }}
            >
              Original post
            </div>
            <div
              className="rounded-md p-3 font-mono text-[12.5px] leading-relaxed"
              style={{ background: "var(--cream-2)", color: "var(--ink-3)" }}
            >
              {task.rawThought}
            </div>
          </div>
        ) : null}
      </div>
      <div
        className="shrink-0 border-t p-4"
        style={{ borderColor: "var(--line)" }}
      >
        <button
          type="button"
          onClick={onToggleDone}
          className={task.done ? "btn-ghost w-full py-2.5 text-[14px]" : "btn-accent w-full py-2.5 text-[14px]"}
        >
          {task.done ? "Mark as not done" : "Mark as done"}
        </button>
      </div>
    </aside>
  );
}

const VIEW_TITLES: Record<View, string> = {
  inbox: "Inbox",
  today: "Today",
  upcoming: "Upcoming",
  done: "Done",
};

type AppShellProps = {
  displayName: string;
  email: string;
  tasks: AppTask[];
};

export function AppShell({ displayName, email, tasks }: AppShellProps) {
  const router = useRouter();
  const [view, setView] = useState<View>("inbox");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterRules, setFilterRules] = useState<TaskFilterRule[]>(() => [
    { ...DEFAULT_OPEN_RULE },
  ]);
  const [listSort, setListSort] = useState<TaskSort>(null);

  const setViewAndCleanRules = useCallback((next: View) => {
    setView(next);
    if (next === "done") {
      setFilterRules((r) =>
        r.filter((x) => !(x.field === "done" && x.op === "is" && x.value === "open")),
      );
    }
  }, []);

  const filtered = useMemo(() => {
    let base: AppTask[];
    if (view === "done") {
      base = tasks.filter((t) => t.done);
    } else if (view === "inbox") {
      base = tasks;
    } else if (view === "today") {
      base = tasks.filter((t) => isTodayish(t.whenText));
    } else {
      base = tasks.filter((t) => !isTodayish(t.whenText));
    }

    const afterFilters = applyTaskFilterRules(base, filterRules);
    return sortTasks(afterFilters, listSort);
  }, [tasks, view, filterRules, listSort]);

  const onlyDefaultOpen =
    filterRules.length === 1 &&
    filterRules[0].field === "done" &&
    filterRules[0].op === "is" &&
    filterRules[0].value === "open";
  const filtersActive = listSort != null || !onlyDefaultOpen;

  const counts = useMemo(() => {
    const open = tasks.filter((t) => !t.done);
    return {
      inbox: open.length,
      today: open.filter((t) => isTodayish(t.whenText)).length,
      upcoming: open.filter((t) => !isTodayish(t.whenText)).length,
      done: tasks.filter((t) => t.done).length,
    };
  }, [tasks]);

  const selectedIdInView =
    selectedId && filtered.some((t) => t.id === selectedId) ? selectedId : null;
  const selected = selectedIdInView
    ? (tasks.find((t) => t.id === selectedIdInView) ?? null)
    : null;

  const onToggle = useCallback(
    async (id: string) => {
      const r = await toggleTaskDone(id);
      if (r.ok) router.refresh();
    },
    [router],
  );

  const refresh = useCallback(() => router.refresh(), [router]);

  const initial = displayName.trim().charAt(0).toUpperCase() || "?";

  const weekday = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      data-screen-label="App"
      className="grain flex min-h-screen flex-col md:h-screen md:flex-row"
      style={{ background: "var(--cream)" }}
    >
      <aside
        className="flex w-full shrink-0 flex-col border-b p-4 md:w-[240px] md:border-b-0 md:border-r"
        style={{ borderColor: "var(--line-2)" }}
      >
        <Link href="/" className="mb-6 flex items-center gap-2 px-2 py-1 text-[var(--ink)]">
          <Brandmark size={20} />
          <span className="font-semibold tracking-tight">Brainpost</span>
        </Link>

        <div className="mb-5 space-y-0.5">
          <SidebarItem
            icon={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M2 4l5 4 5-4" stroke="currentColor" strokeWidth="1.4" />
                <rect
                  x="1.5"
                  y="2.5"
                  width="11"
                  height="9"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            }
            label="Inbox"
            count={counts.inbox}
            active={view === "inbox"}
            onClick={() => setViewAndCleanRules("inbox")}
          />
          <SidebarItem
            icon={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M7 4v3l2 1.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            }
            label="Today"
            count={counts.today}
            active={view === "today"}
            onClick={() => setViewAndCleanRules("today")}
          />
          <SidebarItem
            icon={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <rect
                  x="1.5"
                  y="2.5"
                  width="11"
                  height="9"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path d="M1.5 5h11M5 1.5v2M9 1.5v2" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            }
            label="Upcoming"
            count={counts.upcoming}
            active={view === "upcoming"}
            onClick={() => setViewAndCleanRules("upcoming")}
          />
          <SidebarItem
            icon={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path
                  d="M2 11l4-4 2 2 4-5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            }
            label="Done"
            count={counts.done}
            active={view === "done"}
            onClick={() => setViewAndCleanRules("done")}
          />
        </div>

        <div
          className="mb-2 px-3 text-[10.5px] font-semibold uppercase tracking-[.14em]"
          style={{ color: "var(--ink-4)" }}
        >
          Account
        </div>
        <Link
          href="/settings"
          className="mb-2 flex items-center gap-2.5 rounded-md px-3 py-2 text-left text-[14px] font-medium hover:bg-black/[0.04]"
          style={{ color: "var(--ink-2)" }}
        >
          <span
            className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
            style={{ color: "var(--ink-4)" }}
            aria-hidden
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
              <path
                d="M2.5 12.2c.6-2.2 2.4-3.7 4.5-3.7s3.9 1.5 4.5 3.7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Settings
        </Link>
        <div className="mt-auto flex items-center gap-2 rounded-md px-3 py-2 text-[13.5px]" style={{ color: "var(--ink-2)" }}>
          <span
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            {initial}
          </span>
          <span className="min-w-0 flex-1 truncate">{displayName}</span>
        </div>
        <p className="truncate px-3 pb-2 font-mono text-[11px]" style={{ color: "var(--ink-4)" }}>
          {email}
        </p>
      </aside>

      <main className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header
          className="flex flex-col gap-4 px-6 pb-5 pt-6 md:flex-row md:items-end md:justify-between md:px-8 md:pt-7"
          style={{ borderBottom: ".5px solid var(--line)" }}
        >
          <div>
            <span className="font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
              {weekday}
            </span>
            <h1 className="h-display mt-1 text-[32px] md:text-[36px]">{VIEW_TITLES[view]}</h1>
          </div>
          <div className="w-full md:max-w-[420px] md:flex-1 md:pl-4">
            <Composer onPosted={refresh} />
          </div>
        </header>

        <div
          className="flex shrink-0 flex-col gap-2 border-b px-6 py-3 md:px-8"
          style={{ borderColor: "var(--line)" }}
        >
          <TaskQueryToolbar
            rules={filterRules}
            onRulesChange={setFilterRules}
            sort={listSort}
            onSortChange={setListSort}
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4 md:px-8">
            {filtered.length === 0 ? (
              <div className="py-16 text-center text-[14px]" style={{ color: "var(--ink-4)" }}>
                {filtersActive
                  ? "No tasks match your filters."
                  : view === "done"
                    ? "No completed tasks yet."
                    : "All clear. Post a thought to get started."}
              </div>
            ) : (
              filtered.map((t) => (
                <TaskRow
                  key={t.id}
                  task={t}
                  selected={selectedIdInView === t.id}
                  onOpen={() => setSelectedId(t.id)}
                  onToggle={() => void onToggle(t.id)}
                />
              ))
            )}
          </div>
          {selected ? (
            <TaskDetail
              task={selected}
              onClose={() => setSelectedId(null)}
              onToggleDone={() => void onToggle(selected.id)}
            />
          ) : (
            <aside
              className="hidden min-h-[120px] items-center justify-center border-t p-6 text-center text-[13px] lg:flex lg:w-[400px] lg:shrink-0 lg:border-l lg:border-t-0"
              style={{ borderColor: "var(--line-2)", color: "var(--ink-4)" }}
            >
              Select a task for details
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}
