import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Brandmark } from "@/components/landing/brandmark";
import { Synapse } from "@/components/landing/synapse";
import {
  BP_PLAN_COOKIE,
  BP_TEAM_SEATS_COOKIE,
} from "@/lib/auth/cookies";
import { getSessionUserId } from "@/lib/auth/session";
import {
  isValidPlanId,
  parseTeamSeatsFromCookie,
  PLAN_META,
  PRO_PRICE,
  TEAM_PRICE_PER_SEAT,
  type PlanId,
} from "@/lib/plans";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Welcome — Brainpost",
  description: "Your Brainpost subscription is active.",
};

function orderRefFromUserId(id: string): string {
  const compact = id.replace(/[^a-z0-9]/gi, "").slice(-5).toUpperCase();
  return `#BP-${compact || "00000"}`;
}

function renewalDateLabel(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function SuccessCheckIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 56 56" fill="none" aria-hidden>
      <circle cx="28" cy="28" r="28" fill="var(--accent)" opacity=".15" />
      <circle cx="28" cy="28" r="20" fill="var(--accent)" />
      <path
        d="M19 28.5l6 6L37.5 22"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type SuccessPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const uid = await getSessionUserId();
  if (!uid) {
    redirect("/signup");
  }
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { email: true, id: true },
  });
  if (!user) {
    redirect("/signup");
  }

  const jar = await cookies();
  const planRaw = jar.get(BP_PLAN_COOKIE)?.value ?? "";
  if (!isValidPlanId(planRaw)) {
    redirect("/pricing");
  }
  const planId = planRaw as PlanId;
  const plan = PLAN_META[planId];
  const seats = parseTeamSeatsFromCookie(jar.get(BP_TEAM_SEATS_COOKIE)?.value);
  const monthlyTotal =
    planId === "team" ? seats * TEAM_PRICE_PER_SEAT : PRO_PRICE;
  const due = monthlyTotal.toFixed(2);

  const sp = await searchParams;
  const last4Param = sp.last4;
  const last4 =
    typeof last4Param === "string" && /^\d{4}$/.test(last4Param)
      ? last4Param
      : null;

  const orderRef = orderRefFromUserId(user.id);
  const renewLabel = renewalDateLabel();
  const orderLine =
    planId === "team"
      ? `Brainpost Team · ${seats} seats`
      : "Brainpost Pro · monthly";

  return (
    <div className="grain relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <Synapse density={28} brightCount={3} seed={6} />
      </div>

      <header className="relative px-6 pt-6">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--ink)]">
          <Brandmark size={20} />
          <span className="font-semibold tracking-tight">Brainpost</span>
        </Link>
      </header>

      <main
        className="relative grid place-items-center px-6"
        style={{ minHeight: "calc(100vh - 80px)" }}
      >
        <div
          className="card fade-in p-10 text-center md:p-12"
          style={{ maxWidth: 520, background: "var(--paper)" }}
        >
          <div className="mb-6 flex justify-center">
            <SuccessCheckIcon />
          </div>
          <span
            className="text-[12px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            Payment received
          </span>
          <h1 className="h-display mt-3 mb-3 text-balance text-[40px] md:text-[44px]">
            You&apos;re in.
          </h1>
          <p className="mb-2 text-[15.5px]" style={{ color: "var(--ink-3)" }}>
            Welcome to Brainpost{" "}
            <span style={{ color: "var(--ink)", fontWeight: 600 }}>{plan.name}</span>.
          </p>
          <p className="mb-7 text-[14px]" style={{ color: "var(--ink-4)" }}>
            ${due} charged to{" "}
            {last4 ? (
              <>
                •••• {last4} · Receipt sent to {user.email}
              </>
            ) : (
              <>Receipt sent to {user.email}</>
            )}
          </p>

          <div
            className="mb-7 rounded-md p-4 text-left"
            style={{ background: "var(--cream-2)" }}
          >
            <div
              className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--ink-4)" }}
            >
              Order
            </div>
            <div className="flex justify-between text-[14px]">
              <span>{orderLine}</span>
              <span className="font-semibold">${due}</span>
            </div>
            <div
              className="mt-1 flex justify-between text-[12.5px]"
              style={{ color: "var(--ink-4)" }}
            >
              <span>Renews {renewLabel}</span>
              <span className="font-mono">{orderRef}</span>
            </div>
          </div>

          <Link
            href="/intake"
            className="btn-accent flex h-12 w-full items-center justify-center"
          >
            Post your first thought →
          </Link>
          <Link
            href="/app"
            className="mt-4 block text-[13px] underline"
            style={{ color: "var(--ink-3)" }}
          >
            Skip for now, take me to the app
          </Link>
        </div>
      </main>
    </div>
  );
}
