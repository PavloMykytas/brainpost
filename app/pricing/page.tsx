import type { Metadata } from "next";
import { PricingNav } from "@/components/pricing/pricing-nav";
import { PricingPlansClient } from "@/components/pricing/pricing-plans-client";
import { Synapse } from "@/components/landing/synapse";
import { isLoggedIn } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Pricing — Brainpost",
  description: "Honest pricing for Brainpost — Pro and Team plans.",
};

export default async function PricingPage() {
  const loggedIn = await isLoggedIn();

  return (
    <div data-screen-label="Pricing" className="min-h-full">
      <PricingNav />
      <main className="grain relative px-6 pb-20 pt-16">
        <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden>
          <Synapse density={28} brightCount={3} seed={9} />
        </div>

        <div className="relative mx-auto max-w-[760px] text-center">
          <span
            className="text-[12px] font-semibold uppercase tracking-[.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            Pricing
          </span>
          <h1 className="h-display mt-3 text-balance text-[56px] md:text-[72px]">
            Honest pricing.
            <br />
            <span className="font-serif italic">No</span> surprises.
          </h1>
          <p
            className="mx-auto mt-6 max-w-[520px] text-pretty text-[17px]"
            style={{ color: "var(--ink-3)" }}
          >
            Pick the plan that fits how you work. Switch or cancel any time, no
            questions, no retention emails.
          </p>
        </div>

        <PricingPlansClient loggedIn={loggedIn} />
      </main>
    </div>
  );
}
