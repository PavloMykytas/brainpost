import Link from "next/link";
import type { PlanId } from "@/lib/plans";
import { LockIcon } from "./checkout-icons";

type CheckoutOrderSummaryProps = {
  planId: PlanId;
  planTitle: string;
  planTagline: string;
  headlinePrice: string;
  seats: number;
  seatPrice: number;
  subtotal: number;
  taxEstimate: number;
  dueToday: number;
  features: readonly string[];
};

function money(n: number) {
  return n.toFixed(2);
}

export function CheckoutOrderSummary({
  planId,
  planTitle,
  planTagline,
  headlinePrice,
  seats,
  seatPrice,
  subtotal,
  taxEstimate,
  dueToday,
  features,
}: CheckoutOrderSummaryProps) {
  return (
    <aside>
      <h1 className="h-display mb-7 text-balance text-[36px] md:text-[40px]">
        Confirm your plan.
      </h1>

      <div className="card mb-5 p-6">
        <div className="mb-1 flex items-center justify-between">
          <span
            className="text-[12px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: "var(--ink-4)" }}
          >
            Plan
          </span>
          <Link
            href="/pricing"
            className="text-[12px] font-medium underline"
            style={{ color: "var(--ink-3)" }}
          >
            Change
          </Link>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[20px] font-semibold tracking-tight">{planTitle}</div>
            <div className="text-[13px]" style={{ color: "var(--ink-3)" }}>
              {planTagline}
            </div>
            {planId === "team" ? (
              <p className="mt-2 font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
                {seats} seats × ${money(seatPrice)} / seat
              </p>
            ) : null}
          </div>
          <div className="shrink-0 text-right">
            <div className="h-display text-[28px]">${headlinePrice}</div>
            <div className="text-[12px]" style={{ color: "var(--ink-4)" }}>
              / month
            </div>
          </div>
        </div>

        <div className="hr-soft my-5" />

        <ul className="space-y-2 text-[13.5px]" style={{ color: "var(--ink-2)" }}>
          <li className="flex justify-between gap-4">
            <span>Subtotal</span>
            <span>${money(subtotal)}</span>
          </li>
          <li className="flex justify-between gap-4">
            <span>Tax (estimated)</span>
            <span>${money(taxEstimate)}</span>
          </li>
        </ul>
        <div className="hr-soft my-4" />
        <div className="flex justify-between text-[16px] font-semibold">
          <span>Due today</span>
          <span>${money(dueToday)}</span>
        </div>
      </div>

      <div className="card p-5">
        <div
          className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: "var(--ink-4)" }}
        >
          <LockIcon />
          What you&apos;re getting
        </div>
        <ul className="space-y-2 text-[13.5px]" style={{ color: "var(--ink-2)" }}>
          {features.map((line) => (
            <li key={line}>· {line}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
