import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CheckoutOrderSummary } from "@/components/checkout/checkout-order-summary";
import { CheckoutPaymentPanel } from "@/components/checkout/checkout-payment-panel";
import { BP_PLAN_COOKIE, BP_TEAM_SEATS_COOKIE } from "@/lib/auth/cookies";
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
  title: "Checkout — Brainpost",
  description: "Complete your Brainpost subscription.",
};

export default async function CheckoutPage() {
  const uid = await getSessionUserId();
  if (!uid) {
    redirect("/signup");
  }
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { email: true, name: true },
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
  const headlinePrice = monthlyTotal.toFixed(2);
  const taxEstimate = 0;
  const defaultNameOnCard = user.name?.trim() || "";
  const ctaPlanWord = planId === "team" ? "Team" : "Pro";

  return (
    <div className="grain relative min-h-full">
      <main className="px-6 py-10">
        <div className="mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-[1fr_1.1fr]">
          <CheckoutOrderSummary
            planId={planId}
            planTitle={`Brainpost ${plan.name}`}
            planTagline="Monthly · Cancel anytime"
            headlinePrice={headlinePrice}
            seats={seats}
            seatPrice={TEAM_PRICE_PER_SEAT}
            subtotal={monthlyTotal}
            taxEstimate={taxEstimate}
            dueToday={monthlyTotal}
            features={plan.features}
          />
          <CheckoutPaymentPanel
            monthlyTotal={monthlyTotal}
            ctaPlanWord={ctaPlanWord}
            defaultNameOnCard={defaultNameOnCard}
            billingEmail={user.email}
          />
        </div>
      </main>
    </div>
  );
}
