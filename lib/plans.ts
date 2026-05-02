export const FEATURES_PRO = [
  "Unlimited posts",
  "AI structuring with custom rules",
  "Recurring tasks",
  "Calendar, Things, Linear, Notion sync",
  "iOS + Mac app",
  "Email-to-post inbox",
] as const;

export const FEATURES_TEAM = [
  "Everything in Pro",
  "Shared projects & assignments",
  "Team-wide tags and templates",
  "SAML SSO",
  "Admin & billing roles",
  "Priority support",
] as const;

export const PLAN_IDS = ["pro", "team"] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export function isValidPlanId(value: string): value is PlanId {
  return (PLAN_IDS as readonly string[]).includes(value);
}

export const TEAM_PRICE_PER_SEAT = 14;
export const PRO_PRICE = 8;

/** `bp_team_seats` cookie — Team checkout seat count (clamped ≥2, ≤500). */
export function parseTeamSeatsFromCookie(raw: string | undefined): number {
  if (!raw) return 3;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n)) return 3;
  return Math.min(500, Math.max(2, n));
}

export type PlanMeta = {
  name: string;
  priceDisplay: string;
  priceSuffix: string;
  blurb: string;
  features: readonly string[];
  highlighted: boolean;
  cta: string;
};

export const PLAN_META: Record<PlanId, PlanMeta> = {
  pro: {
    name: "Pro",
    priceDisplay: String(PRO_PRICE),
    priceSuffix: "/ month",
    blurb: "For one brain that wants to stay clear.",
    features: FEATURES_PRO,
    highlighted: true,
    cta: "Start with Pro",
  },
  team: {
    name: "Team",
    priceDisplay: String(TEAM_PRICE_PER_SEAT),
    priceSuffix: "/ seat / month",
    blurb: "When the whole team is dropping thoughts.",
    features: FEATURES_TEAM,
    highlighted: false,
    cta: "Start with Team",
  },
};
