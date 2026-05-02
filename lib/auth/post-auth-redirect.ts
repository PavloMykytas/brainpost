import { isValidPlanId } from "@/lib/plans";

/** Same funnel as email `signupAction` after session cookie is set. */
export function postAuthSignupRedirectPath(
  planSlug: string,
  nextPath: string | null,
): string {
  if (isValidPlanId(planSlug)) return "/checkout";
  if (nextPath) return nextPath;
  return "/pricing";
}
