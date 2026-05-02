# Brainpost — session handoff (paste into next chat)

## Recent work (temporary — delete when no longer needed)

_Last updated for starting a fresh chat._

### This session — copy for a new chat (temporary)

_Paste the block below into your next Cursor chat if you want this thread’s context without re-reading the repo._

```
Brainpost (/Users/steven/Projects/Brainpost) — recent UI/features (2026-05):

• Speech-to-text: POST /api/transcribe (OpenAI whisper-1, multilingual, no language=auto). components/voice-input-button.tsx — MediaRecorder → FormData; used on /intake (intake-client.tsx) and /app composer (app-shell.tsx). Same OPENAI_API_KEY as parse-thought.

• Priority UI: lib/app/task-display.ts — priorityDotColor() 🔴 High / 🟡 Medium / 🟢 Low (#E53935, #F9A825, #43A047). Used in app-shell, intake-client, animated-demo (window dots).

• Tasks: toggle done still toggleTaskDone; TaskDetail has “Mark as done” / “Mark as not done” + Status row.

• Filters & sort (Notion-style): lib/app/task-query.ts — applyTaskFilterRules, sortTasks, field metadata, operators per type (text/tags/date/priority/status/estimate). components/app/task-query-toolbar.tsx — Filter menu (+ Filter), rule chips with editor, Sort popover (Apply / Clear). app-shell.tsx wires view (inbox/today/upcoming/done) → filters → sort. Default: one rule “Status is Open” (id bp-default-open); switching to Done strips “Status is Open” rules. filtersActive / empty copy uses onlyDefaultOpen (single default open rule + no sort = not “custom filters”). Sidebar view changes use setViewAndCleanRules.

• Intake hint includes mic / ⌘⏎ where applicable.

Delete this “This session” subsection when no longer needed.
```

- **Settings (canonical):** **`/settings`** — `app/settings/page.tsx`, **`components/app/settings-screen.tsx`**. Matches **`AI TASK MANAGER DESIGN/settings.jsx`**: **`MiniNav`** (`components/landing/mini-nav.tsx`), sidebar sections (Profile / Email / Password / Billing / Notifications / Integrations), **Sign out** (`signOutAction`), Delete account (placeholder). **Legacy:** **`/app/settings`** → redirects to **`/settings`** (`app/app/settings/page.tsx`).
- **Profile:** name, displayName, time zone (**no** avatar / upload photo). **`components/app/time-zone-field.tsx`**: full IANA list via **`Intl.supportedValuesOf("timeZone")`** (`lib/timezones.ts`), browser detection + **Use current timezone**; legacy **`Europe/Kiev`** → **`Europe/Kyiv`** via **`normalizeTimeZoneId`** (display, validation, save, **`postThoughtFromComposer`**).
- **Email panel:** email + current password; placeholder post-inbox line via **`lib/post-inbox-address.ts`**. **Password panel:** change password + banner.
- **Server actions** (`app/app/actions.ts`): **`updateProfileSettings`**, **`updateEmailSettings`**, **`updatePasswordSettings`**, **`signOutAction`**; still **`saveStructuredTask`**, **`postThoughtFromComposer`**, **`toggleTaskDone`**. **`app/settings/state.ts`**: **`SettingsPanelState`** for `useActionState`.
- **Auth routing:** **`middleware.ts`** requires session for **`/app`**, **`/app/*`**, **`/settings`**. **`lib/auth/safe-next.ts`**: **`next`** may be **`/app`**, **`/app/...`**, or **`/settings`** (no `..`). **`AppShell`** Settings link → **`/settings`**.
- **Prisma `User`:** **`displayName`** (optional), **`timeZone`** (IANA string, default `Europe/London`). **`Task`:** optional **`dueAt`**, **`notes`**, **`estimatedMinutes`**, **`completedAt`** — see **`prisma/schema.prisma`**.
- **App shell display name:** **`lib/display-name.ts`** — **`effectiveDisplayName(name, displayName)`** in **`app/app/page.tsx`**.
- **Stale Prisma client (dev):** **`lib/prisma.ts`** clears **`globalThis.prisma`** when **`task`** delegate missing **or** **`prismaSchemaFingerprint`** (from **`Prisma.dmmf`**) differs — fixes validation errors after **`prisma generate`** without restart.
- **`lib/password.ts`:** **`verifyPassword`** for settings email/password updates.

## Stack
Next.js 16 (App Router), TypeScript, Tailwind v4, ESLint. Fonts in root `app/layout.tsx`: Inter Tight, Instrument Serif, JetBrains Mono. Design tokens / utilities in `app/globals.css` (cream/ink/accent, `.nav-pill`, `.btn-*`, `.card`, `.synapse`, `.input`, `.hr-soft`, etc.). Static folder ESLint-ignored.

## Design source
`Brainpost/AI TASK MANAGER DESIGN/` (HTML + JSX prototypes). Main app shell reference: `AI TASK MANAGER DESIGN/app.jsx`. Settings reference: **`AI TASK MANAGER DESIGN/settings.jsx`**, **`Settings.html`**.

## Routes (implemented)
| Path | Notes |
|------|--------|
| `/` | Landing: `components/landing/*`, `app/page.tsx`. Nav: Product → `/app`, Pricing → `/pricing`, How it works → `/#how-it-works`. Footer CTA: Try it now → `/signup`. |
| `/signup` | `app/signup/page.tsx`, `components/signup/*`. **`?next=`** query: allowed paths in **`lib/auth/safe-next.ts`** (`/app`, `/app/...`, `/settings`, `/intake`, `/pricing`). Hidden `next` on form via **`redirectNext`** prop on **`SignupForm`**. After signup: valid **`bp_plan`** → `/checkout`; else if **`next`** → that path; else `/pricing`. |
| `/pricing` | `PricingNav`, Synapse, Pro + Team cards, seat stepper. **`selectPlanAction`** in `app/pricing/actions.ts` sets **`bp_plan`**, **`bp_team_seats`**; logged in → `/checkout`, else `/signup`. |
| `/checkout` | **No top nav**. Session + valid `bp_plan` required; else middleware → `/signup`, page → `/pricing`. `components/checkout/checkout-order-summary.tsx`, `components/checkout/checkout-payment-panel.tsx` (client). Demo payment → **`/success?last4=XXXX`**. |
| `/success` | `app/success/page.tsx`. CTAs: `/intake`, skip → **`/app`**. Middleware: **`bp_session`**. Invalid plan cookie → `/pricing`. |
| `/intake` | `app/intake/page.tsx`, **`components/intake/intake-client.tsx`**. OpenAI `gpt-4o-mini` via **`parseIntakeThought`** → **`app/intake/actions.ts`** → **`lib/intake/parse-thought.ts`**. Needs **`OPENAI_API_KEY`** in **`.env`** (gitignored; copy **`.env.example`**). **“Save & open app →”** calls **`saveStructuredTask`** from **`app/app/actions.ts`** then **`router.push("/app")`**; if not logged in → **`/signup?next=%2Fapp`** (draft not rehydrated after signup — v1). |
| **`/app`** | **`app/app/page.tsx`**: requires session (else redirect **`/signup?next=%2Fapp`**). Loads **`Task`** rows for user, maps with **`lib/app/task-dto.ts`** → **`components/app/app-shell.tsx`** (client): sidebar Inbox / Today / Upcoming / Done, composer (**`postThoughtFromComposer`**), list + detail panel, **`toggleTaskDone`**, **Settings → `/settings`**. |
| **`/settings`** | Session required (middleware). **`app/settings/page.tsx`** → **`SettingsScreen`**. |

## Funnel cookies (`lib/auth/cookies.ts`)
- `bp_session` — Prisma `User.id` (stand-in for logged-in).
- `bp_plan` — `pro` \| `team`.
- `bp_team_seats` — Team seat count (≥2); cleared when Pro selected.

## Plans (`lib/plans.ts`)
`PLAN_IDS`, `PLAN_META`, `FEATURES_*`, `TEAM_PRICE_PER_SEAT` (14), `PRO_PRICE` (8). **`parseTeamSeatsFromCookie(raw)`** — shared by checkout + success.

## Prisma / DB
- **User**: id, email @unique, passwordHash, name, **displayName?**, **timeZone** (IANA, default `Europe/London`), createdAt.
- **Task**: userId, title, **tags** (JSON as **String** on SQLite), **whenText**, priority, rawThought?, **dueAt?**, **notes?**, **estimatedMinutes?**, done, **completedAt?**, createdAt; **`onDelete: Cascade`** from User.
- **`lib/prisma.ts`**: default **`DATABASE_URL=file:./dev.db`** if unset. **Dev staleness:** disconnect + clear **`globalThis.prisma`** when **`task`** delegate missing **or** cached **schema fingerprint** ≠ current **`Prisma.dmmf`** (after **`prisma generate`** without restart).
- Scripts: **`postinstall`** → prisma generate; **`db:migrate`**, **`db:studio`**. After pulling schema changes: **`npx prisma migrate dev`** (or **`npm run db:migrate`**) + **`npx prisma generate`**; **restart `npm run dev`** if anything still odd.

## Server actions
- **`app/app/actions.ts`**: **`saveStructuredTask`**, **`postThoughtFromComposer`** (user **`timeZone`** normalized for parsing), **`toggleTaskDone`**, **`updateProfileSettings`**, **`updateEmailSettings`**, **`updatePasswordSettings`**, **`signOutAction`**. Task paths **`revalidatePath("/app")`**; profile/email/password also **`revalidatePath("/settings")`**.

## Middleware
`middleware.ts`: **`/checkout`**, **`/success`**, **`/app`**, **`/app/*`**, and **`/settings`** require **`bp_session`**; unauthenticated app/settings → **`/signup`** with **`next`** set to the requested path. **`lib/auth/public-paths.ts`**: `/`, `/signup`, `/pricing`, **`/intake`** (public).

## Pitfalls already hit
- **`"use server"` file**: only async server exports; shared types → **`app/signup/state.ts`**, **`app/settings/state.ts`**, etc.
- **Signup + cookies**: session set on **same** `cookies()` read as **`bp_plan`** in **`signupAction`**.
- **`prisma.task` undefined / `findMany` TypeError**: old dev singleton or client before **`Task`** — run **`npx prisma generate`**, restart dev; **`lib/prisma.ts`** clears stale global when **`task`** missing **or** schema fingerprint drift.
- **`PrismaClientValidationError`** on new **`User`** fields (e.g. **`displayName`**): stale singleton — fingerprint logic in **`lib/prisma.ts`**, or restart dev + **`prisma generate`**.
- **Next dev**: multiple **`package-lock.json`** (e.g. **`~/package-lock.json`** vs Brainpost) → Turbopack root warning; consider **`turbopack.root`** in **`next.config.ts`** or remove stray lockfile. Middleware → “proxy” deprecation: warning only for now.

## Not built / placeholders
Real login, Stripe, production cookie **`secure`** strategy for **`npm start`** on plain HTTP (**`sessionCookieAttributes`**), Billing/Notifications/Integrations settings panels (static UI only), **`⌘N`** composer shortcut, delete account.

## Run locally
`cp .env.example .env`, set **`OPENAI_API_KEY`**, **`npm install`**, **`npm run db:migrate`**, **`npm run dev`** → http://localhost:3000

## OpenAI
`openai@^6` (`package.json`).

---
*Paste this file (or the sections you need) into your next chat for continuity — safe to delete or edit.*
