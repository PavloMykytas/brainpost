"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  signOutAction,
  updateEmailSettings,
  updatePasswordSettings,
  updateProfileSettings,
} from "@/app/app/actions";
import { settingsPanelInitialState } from "@/app/settings/state";
import { MiniNav } from "@/components/landing/mini-nav";
import { TimeZoneField } from "@/components/app/time-zone-field";
import { defaultDisplayNameField } from "@/lib/display-name";

const SECTIONS = [
  { id: "profile" as const, label: "Profile" },
  { id: "email" as const, label: "Email" },
  { id: "password" as const, label: "Password" },
  { id: "billing" as const, label: "Billing" },
  { id: "notifications" as const, label: "Notifications" },
  { id: "integrations" as const, label: "Integrations" },
];

type SectionId = (typeof SECTIONS)[number]["id"];

function PanelHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="mb-6">
      <h2 className="text-[24px] font-semibold tracking-tight">{title}</h2>
      {sub ? (
        <p className="mt-1 text-[14px]" style={{ color: "var(--ink-3)" }}>
          {sub}
        </p>
      ) : null}
    </header>
  );
}

function Alert({
  kind,
  children,
}: {
  kind: "error" | "success" | "info";
  children: React.ReactNode;
}) {
  const style =
    kind === "error"
      ? { background: "rgba(224,99,28,.12)", color: "var(--accent-deep)" }
      : kind === "success"
        ? { background: "rgba(34,139,84,.1)", color: "var(--ink)" }
        : { background: "rgba(224,99,28,.08)", color: "var(--accent-deep)" };
  return (
    <p className="rounded-lg px-3 py-2 text-[13px]" style={style} role={kind === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}

type SettingsScreenProps = {
  userId: string;
  name: string;
  email: string;
  displayName: string | null;
  timeZone: string;
  postInbox: string;
  hasPassword: boolean;
};

export function SettingsScreen({
  userId,
  name,
  email,
  displayName,
  timeZone,
  postInbox,
  hasPassword,
}: SettingsScreenProps) {
  const router = useRouter();
  const [section, setSection] = useState<SectionId>("profile");

  return (
    <div data-screen-label="Settings" className="grain min-h-screen" style={{ background: "var(--cream)" }}>
      <MiniNav />

      <main className="px-6 pb-20 pt-10">
        <div className="mx-auto" style={{ maxWidth: 1080 }}>
          <div className="mb-8">
            <span
              className="text-[12px] font-semibold uppercase tracking-[.18em]"
              style={{ color: "var(--accent-deep)" }}
            >
              Account
            </span>
            <h1 className="h-display mt-2 text-[40px] md:text-[44px]">Settings</h1>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr] md:gap-10">
            <nav className="space-y-0.5">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSection(s.id)}
                  className="flex w-full items-center rounded-md px-3 py-2 text-left text-[14px]"
                  style={{
                    background: section === s.id ? "rgba(0,0,0,.06)" : "transparent",
                    color: section === s.id ? "var(--ink)" : "var(--ink-2)",
                    fontWeight: section === s.id ? 600 : 500,
                  }}
                >
                  {s.label}
                </button>
              ))}
              <div className="hr-soft my-3" />
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="w-full rounded-md px-3 py-2 text-left text-[14px]"
                  style={{ color: "var(--ink-3)" }}
                >
                  Sign out
                </button>
              </form>
              <button
                type="button"
                className="w-full rounded-md px-3 py-2 text-left text-[14px]"
                style={{ color: "#B33A3A" }}
                title="Not available yet"
              >
                Delete account
              </button>
            </nav>

            <section>
              {section === "profile" ? (
                <ProfilePanel
                  key={`${userId}:${name}:${displayName ?? ""}:${timeZone}`}
                  name={name}
                  displayName={displayName}
                  timeZone={timeZone}
                  onSaved={() => router.refresh()}
                />
              ) : null}
              {section === "email" ? (
                <EmailPanel
                  key={`${userId}:${email}:${hasPassword}`}
                  email={email}
                  postInbox={postInbox}
                  hasPassword={hasPassword}
                  onSaved={() => router.refresh()}
                />
              ) : null}
              {section === "password" ? (
                <PasswordPanel hasPassword={hasPassword} />
              ) : null}
              {section === "billing" ? <BillingPanel /> : null}
              {section === "notifications" ? <NotificationsPanel /> : null}
              {section === "integrations" ? <IntegrationsPanel /> : null}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function ProfilePanel({
  name,
  displayName,
  timeZone,
  onSaved,
}: {
  name: string;
  displayName: string | null;
  timeZone: string;
  onSaved: () => void;
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileSettings,
    settingsPanelInitialState,
  );

  useEffect(() => {
    if (state.success === "Changes saved.") onSaved();
  }, [state.success, onSaved]);

  return (
    <>
      <PanelHeader title="Profile" sub="How you appear in Brainpost." />
      <div className="card space-y-6 p-7">
        {state.error ? <Alert kind="error">{state.error}</Alert> : null}
        {state.success ? <Alert kind="success">{state.success}</Alert> : null}

        <form action={formAction} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-name" className="label">
                Full name
              </label>
              <input
                id="profile-name"
                name="name"
                className="input"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                defaultValue={name}
              />
            </div>
            <div>
              <label htmlFor="profile-display" className="label">
                Display name
              </label>
              <input
                id="profile-display"
                name="displayName"
                className="input"
                maxLength={80}
                autoComplete="nickname"
                defaultValue={defaultDisplayNameField(name, displayName)}
              />
            </div>
          </div>
          <TimeZoneField initialServerTimeZone={timeZone} />
          <div className="flex flex-wrap justify-end gap-2">
            <button type="reset" className="btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn-accent" disabled={pending}>
              {pending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

function EmailPanel({
  email,
  postInbox,
  hasPassword,
  onSaved,
}: {
  email: string;
  postInbox: string;
  hasPassword: boolean;
  onSaved: () => void;
}) {
  const [state, formAction, pending] = useActionState(
    updateEmailSettings,
    settingsPanelInitialState,
  );

  useEffect(() => {
    if (state.success === "Email updated.") onSaved();
  }, [state.success, onSaved]);

  return (
    <>
      <PanelHeader title="Email" sub="Your sign-in email and email-to-post inbox." />
      <div className="card space-y-5 p-7">
        {state.error ? <Alert kind="error">{state.error}</Alert> : null}
        {state.success ? <Alert kind="success">{state.success}</Alert> : null}
        {!hasPassword ? (
          <Alert kind="info">
            You signed in with Google. Create a password in the Password section
            before you can change your email address.
          </Alert>
        ) : null}

        <form action={formAction} className="space-y-5">
          <div>
            <label htmlFor="email-address" className="label">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              className="input"
              type="email"
              required
              readOnly={!hasPassword}
              autoComplete="email"
              defaultValue={email}
              style={!hasPassword ? { opacity: 0.85 } : undefined}
            />
          </div>
          <div className="rounded-md p-4" style={{ background: "var(--cream-2)" }}>
            <div className="mb-1 text-[13px] font-semibold">Your post-by-email address</div>
            <div className="font-mono text-[13.5px]" style={{ color: "var(--ink-2)" }}>
              {postInbox}
            </div>
            <p className="mt-2 text-[12.5px]" style={{ color: "var(--ink-3)" }}>
              Forward any email here. Brainpost turns the body into a structured task.
            </p>
          </div>
          {hasPassword ? (
            <div>
              <label htmlFor="email-current-pw" className="label">
                Current password
              </label>
              <input
                id="email-current-pw"
                name="currentPassword"
                className="input"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Required to change email"
              />
            </div>
          ) : null}
          <div className="flex flex-wrap justify-end gap-2">
            <button type="reset" className="btn-ghost">
              Cancel
            </button>
            <button
              type="submit"
              className="btn-accent"
              disabled={pending || !hasPassword}
            >
              {pending ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

function PasswordPanel({ hasPassword }: { hasPassword: boolean }) {
  const [state, formAction, pending] = useActionState(
    updatePasswordSettings,
    settingsPanelInitialState,
  );

  return (
    <>
      <PanelHeader
        title="Password"
        sub={
          hasPassword
            ? "Use a strong password unique to Brainpost."
            : "Add a password so you can sign in without Google and change your email."
        }
      />
      <div className="card space-y-5 p-7">
        {state.error ? <Alert kind="error">{state.error}</Alert> : null}
        {state.success ? <Alert kind="success">{state.success}</Alert> : null}

        <form action={formAction} className="space-y-5">
          {hasPassword ? (
            <div>
              <label htmlFor="pw-current" className="label">
                Current password
              </label>
              <input
                id="pw-current"
                name="currentPassword"
                className="input"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pw-new" className="label">
                New password
              </label>
              <input
                id="pw-new"
                name="newPassword"
                className="input"
                type="password"
                required
                minLength={8}
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
            </div>
            <div>
              <label htmlFor="pw-confirm" className="label">
                Confirm new password
              </label>
              <input
                id="pw-confirm"
                name="confirmNewPassword"
                className="input"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </div>
          </div>
          {hasPassword ? (
            <Alert kind="info">
              You&apos;ll be signed out of all other devices when you change your password.
            </Alert>
          ) : null}
          <div className="flex flex-wrap justify-end gap-2">
            <button type="reset" className="btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn-accent" disabled={pending}>
              {pending ? "Saving…" : hasPassword ? "Update password" : "Create password"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

function BillingPanel() {
  return (
    <>
      <PanelHeader title="Billing" sub="Manage your plan, payment method, and invoices." />
      <div className="card mb-5 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div
            className="mb-1 text-[12px] font-semibold uppercase tracking-[.14em]"
            style={{ color: "var(--ink-4)" }}
          >
            Current plan
          </div>
          <div className="text-[20px] font-semibold tracking-tight">Brainpost Pro · $8/mo</div>
          <div className="mt-1 text-[13px]" style={{ color: "var(--ink-3)" }}>
            Renews May 28, 2026
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost">
            Change plan
          </button>
          <button type="button" className="btn-ghost" style={{ color: "#B33A3A" }}>
            Cancel
          </button>
        </div>
      </div>
      <div className="card mb-5 p-6">
        <div
          className="mb-3 text-[12px] font-semibold uppercase tracking-[.14em]"
          style={{ color: "var(--ink-4)" }}
        >
          Payment method
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="grid h-7 w-10 place-items-center rounded text-[10px] font-semibold"
              style={{ background: "var(--ink)", color: "var(--cream)" }}
            >
              VISA
            </span>
            <span className="font-mono text-[14px]">•••• 4242</span>
            <span className="text-[12.5px]" style={{ color: "var(--ink-4)" }}>
              exp 11/27
            </span>
          </div>
          <button type="button" className="btn-ghost self-start sm:self-auto">
            Update
          </button>
        </div>
      </div>
      <div className="card p-6">
        <div
          className="mb-3 text-[12px] font-semibold uppercase tracking-[.14em]"
          style={{ color: "var(--ink-4)" }}
        >
          Recent invoices
        </div>
        <ul className="divide-y text-[14px]" style={{ borderColor: "var(--line)" }}>
          {[
            ["Apr 28, 2026", "$8.00"],
            ["Mar 28, 2026", "$8.00"],
            ["Feb 28, 2026", "$8.00"],
          ].map(([d, a]) => (
            <li key={d} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span>{d}</span>
              <span className="flex items-center gap-4">
                <span style={{ color: "var(--ink-3)" }}>{a}</span>
                <span className="underline" style={{ color: "var(--ink-2)" }}>
                  PDF
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function ToggleRow({
  title,
  sub,
  defaultOn,
  divider,
}: {
  title: string;
  sub: string;
  defaultOn: boolean;
  divider: boolean;
}) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div
      className="flex items-start justify-between gap-6 py-4"
      style={{
        borderBottom: divider ? ".5px solid var(--line)" : "none",
      }}
    >
      <div>
        <div className="text-[14.5px] font-medium">{title}</div>
        <div className="text-[13px]" style={{ color: "var(--ink-3)" }}>
          {sub}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOn(!on)}
        className="relative h-6 w-10 shrink-0 rounded-full transition-colors"
        style={{ background: on ? "var(--accent)" : "var(--line-2)" }}
        aria-pressed={on}
      >
        <span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all"
          style={{ left: on ? 18 : 2 }}
        />
      </button>
    </div>
  );
}

function NotificationsPanel() {
  const items: [string, string, boolean][] = [
    ["Daily digest", "A summary of today's posts and tasks at 8am.", true],
    ["Weekly review", "Sundays at 6pm — what you posted, what you finished.", true],
    ["When tasks are due", "Push notification 15 minutes before.", true],
    ["Product updates", "New features, occasionally. Never marketing.", false],
  ];
  return (
    <>
      <PanelHeader title="Notifications" sub="What we'll email and ping you about." />
      <div className="card p-6">
        {items.map(([t, s, on], i) => (
          <ToggleRow key={t} title={t} sub={s} defaultOn={on} divider={i < items.length - 1} />
        ))}
      </div>
    </>
  );
}

function IntegrationsPanel() {
  const items: [string, string, boolean][] = [
    ["Google Calendar", "Sync due dates as calendar events.", true],
    ["Things", "Send tasks to Things 3.", true],
    ["Linear", "Create issues from posts.", false],
    ["Notion", "Push tasks into a Notion database.", false],
    ["Slack", "Post via /brainpost.", false],
  ];
  return (
    <>
      <PanelHeader title="Integrations" sub="Where your tasks can show up." />
      <div className="card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        {items.map(([n, s, c]) => (
          <div
            key={n}
            className="flex flex-col gap-2 rounded-md p-4"
            style={{ border: ".5px solid var(--line-2)" }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14.5px] font-semibold">{n}</span>
              <span
                className="rounded-md px-2 py-0.5 font-mono text-[11px]"
                style={{
                  background: c ? "rgba(224,99,28,.12)" : "rgba(0,0,0,.05)",
                  color: c ? "var(--accent-deep)" : "var(--ink-4)",
                }}
              >
                {c ? "Connected" : "Off"}
              </span>
            </div>
            <p className="text-[13px]" style={{ color: "var(--ink-3)" }}>
              {s}
            </p>
            <button
              type="button"
              className="btn-ghost mt-1 self-start"
              style={{ padding: "6px 12px", fontSize: 13 }}
            >
              {c ? "Manage" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
