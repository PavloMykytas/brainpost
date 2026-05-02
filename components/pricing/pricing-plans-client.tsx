"use client";

import { useState } from "react";
import { selectPlanAction } from "@/app/pricing/actions";
import { PLAN_IDS, PLAN_META, TEAM_PRICE_PER_SEAT } from "@/lib/plans";
import { PricingCheck } from "./pricing-check";

type PricingPlansClientProps = {
  loggedIn: boolean;
};

export function PricingPlansClient({ loggedIn }: PricingPlansClientProps) {
  const [seats, setSeats] = useState(3);

  return (
    <>
      {loggedIn && (
        <p
          className="relative mx-auto mt-4 max-w-[520px] text-center text-[13px]"
          style={{ color: "var(--ink-4)" }}
        >
          You&apos;re signed in — choosing a plan continues to checkout.
        </p>
      )}

      <div
        className="relative mx-auto mt-14 grid max-w-[880px] gap-6 md:grid-cols-2"
      >
        {PLAN_IDS.map((id) => {
          const meta = PLAN_META[id];
          const { name, priceDisplay, priceSuffix, blurb, features, highlighted, cta } =
            meta;

          return (
            <form
              key={id}
              action={selectPlanAction}
              className="card relative flex min-h-[540px] flex-col p-7"
              style={
                highlighted
                  ? {
                      background: "var(--ink)",
                      color: "var(--cream)",
                      border: "0.5px solid var(--ink)",
                    }
                  : undefined
              }
            >
              <input type="hidden" name="planId" value={id} />
              {id === "team" && (
                <input type="hidden" name="seats" value={String(seats)} />
              )}

              {highlighted && (
                <span
                  className="absolute -top-3 left-7 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[.12em]"
                  style={{ background: "var(--accent)", color: "#fff" }}
                >
                  Most popular
                </span>
              )}

              <h3 className="text-[20px] font-semibold tracking-tight">{name}</h3>
              <p
                className="mb-6 mt-1 text-[14px]"
                style={{
                  color: highlighted ? "rgba(244,239,230,.6)" : "var(--ink-3)",
                }}
              >
                {blurb}
              </p>
              <div className="mb-1 flex items-baseline gap-1">
                <span className="h-display text-[56px]">${priceDisplay}</span>
                <span
                  className="text-[14px]"
                  style={{
                    color: highlighted ? "rgba(244,239,230,.6)" : "var(--ink-3)",
                  }}
                >
                  {priceSuffix}
                </span>
              </div>
              <div
                className="mb-6 text-[12.5px]"
                style={{
                  color: highlighted ? "rgba(244,239,230,.5)" : "var(--ink-4)",
                }}
              >
                Billed monthly · Cancel anytime
              </div>

              <button
                type="submit"
                className={
                  highlighted
                    ? "btn-accent w-full justify-center"
                    : "btn-primary w-full justify-center"
                }
              >
                {cta}
              </button>

              <ul className="mt-7 space-y-3">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-[14px]"
                    style={{
                      color: highlighted
                        ? "rgba(244,239,230,.85)"
                        : "var(--ink-2)",
                    }}
                  >
                    <PricingCheck />
                    {f}
                  </li>
                ))}
              </ul>
            </form>
          );
        })}
      </div>

      <div className="relative mx-auto mt-10 flex max-w-[880px] flex-col gap-4 card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[14px] font-semibold">
            Team plan — how many seats?
          </div>
          <div className="text-[13px]" style={{ color: "var(--ink-3)" }}>
            You can change this any time. We&apos;ll prorate.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-md"
            style={{ border: "0.5px solid var(--line-2)" }}
            onClick={() => setSeats((s) => Math.max(2, s - 1))}
            aria-label="Decrease seats"
          >
            −
          </button>
          <span className="w-7 text-center text-[18px] font-semibold tabular-nums">
            {seats}
          </span>
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-md"
            style={{ border: "0.5px solid var(--line-2)" }}
            onClick={() => setSeats((s) => s + 1)}
            aria-label="Increase seats"
          >
            +
          </button>
          <span className="text-[14px] sm:ml-3" style={{ color: "var(--ink-3)" }}>
            ={" "}
            <span className="font-semibold" style={{ color: "var(--ink)" }}>
              ${seats * TEAM_PRICE_PER_SEAT}
            </span>
            /mo
          </span>
        </div>
      </div>

      <p
        className="relative mx-auto mt-10 max-w-[880px] text-center text-[13px]"
        style={{ color: "var(--ink-4)" }}
      >
        Need invoicing, SOC 2 reports, or 50+ seats?{" "}
        <a
          href="mailto:sales@brainpost.app"
          className="underline"
          style={{ color: "var(--ink-2)" }}
        >
          Talk to sales
        </a>
        .
      </p>
    </>
  );
}
