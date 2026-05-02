"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";
import {
  ApplePayLogo,
  CardIcon,
  GPayLogo,
  LockIcon,
  PayPalLogo,
} from "./checkout-icons";

function formatCard(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExp(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length < 3 ? d : `${d.slice(0, 2)} / ${d.slice(2)}`;
}

function cardDigits(num: string) {
  return num.replace(/\D/g, "");
}

/** Enough to continue to /success (demo — not real card validation). */
function checkoutCardFormComplete(
  num: string,
  exp: string,
  cvc: string,
  name: string,
): boolean {
  const digits = cardDigits(num);
  if (digits.length < 15 || digits.length > 19) return false;
  const expD = exp.replace(/\D/g, "");
  if (expD.length !== 4) return false;
  const mm = Number.parseInt(expD.slice(0, 2), 10);
  if (mm < 1 || mm > 12) return false;
  if (cvc.length < 3 || cvc.length > 4) return false;
  if (name.trim().length < 2) return false;
  return true;
}

function TrustBadge({
  icon,
  label,
  sub,
}: {
  icon?: ReactNode;
  label: string;
  sub: string;
}) {
  return (
    <div
      className="card flex flex-col items-center justify-center p-3 text-center"
      style={{
        boxShadow: "none",
        background: "rgba(255,255,255,.5)",
      }}
    >
      <div
        className="flex items-center gap-1.5 text-[12.5px] font-semibold tracking-[0.04em]"
        style={{ color: "var(--ink-2)" }}
      >
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-mono text-[10.5px]" style={{ color: "var(--ink-4)" }}>
        {sub}
      </div>
    </div>
  );
}

type CheckoutPaymentPanelProps = {
  monthlyTotal: number;
  ctaPlanWord: "Pro" | "Team";
  defaultNameOnCard: string;
  billingEmail: string;
};

export function CheckoutPaymentPanel({
  monthlyTotal,
  ctaPlanWord,
  defaultNameOnCard,
  billingEmail,
}: CheckoutPaymentPanelProps) {
  const router = useRouter();
  const [num, setNum] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState(defaultNameOnCard);
  const [formError, setFormError] = useState<string | null>(null);

  const due = monthlyTotal.toFixed(2);
  const cta = `Pay $${due} — Start ${ctaPlanWord}`;

  const onSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!checkoutCardFormComplete(num, exp, cvc, name)) {
        setFormError(
          "Enter a complete card number (15–19 digits), expiry (MM / YY), CVV, and name on card to continue.",
        );
        return;
      }
      setFormError(null);
      const last4 = cardDigits(num).slice(-4);
      router.push(`/success?last4=${encodeURIComponent(last4)}`);
    },
    [router, num, exp, cvc, name],
  );

  return (
    <section>
      <p className="mb-4 font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
        Billing email <span style={{ color: "var(--ink-2)" }}>{billingEmail}</span>
      </p>

      <div className="card p-6 md:p-8">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            aria-disabled="true"
            title="Wallet checkout coming soon"
            className="flex h-12 items-center justify-center rounded-[10px]"
            style={{ background: "#1F1F22" }}
            onClick={() => {}}
          >
            <ApplePayLogo />
          </button>
          <button
            type="button"
            aria-disabled="true"
            title="Wallet checkout coming soon"
            className="flex h-12 items-center justify-center rounded-[10px]"
            style={{ background: "#1F1F22" }}
            onClick={() => {}}
          >
            <GPayLogo />
          </button>
        </div>

        <button
          type="button"
          aria-disabled="true"
          title="PayPal coming soon"
          className="mt-3 flex h-12 w-full items-center justify-center rounded-[10px]"
          style={{ background: "#FFC439" }}
          onClick={() => {}}
        >
          <PayPalLogo />
        </button>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1" style={{ background: "var(--line-2)" }} />
          <span className="text-[13px]" style={{ color: "var(--ink-3)" }}>
            Pay with Credit Card
          </span>
          <div className="h-px flex-1" style={{ background: "var(--line-2)" }} />
        </div>

        <form className="space-y-5" onSubmit={onSubmit}>
          {formError ? (
            <p
              className="rounded-lg px-3 py-2 text-[14px]"
              style={{
                background: "rgba(224,99,28,.12)",
                color: "var(--accent-deep)",
              }}
              role="alert"
            >
              {formError}
            </p>
          ) : null}
          <div>
            <label htmlFor="checkout-card" className="label">
              Payment Card Number
            </label>
            <div className="relative">
              <span className="absolute top-1/2 left-3 -translate-y-1/2">
                <CardIcon />
              </span>
              <input
                id="checkout-card"
                className="input pl-11 font-mono tracking-wider"
                placeholder="XXXX XXXX XXXX XXXX"
                value={num}
                onChange={(e) => setNum(formatCard(e.target.value))}
                autoComplete="cc-number"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="checkout-exp" className="label">
                Expiry Date
              </label>
              <input
                id="checkout-exp"
                className="input font-mono"
                placeholder="MM / YY"
                value={exp}
                onChange={(e) => setExp(formatExp(e.target.value))}
                autoComplete="cc-exp"
              />
            </div>
            <div>
              <label htmlFor="checkout-cvc" className="label">
                CVV / CVC
              </label>
              <div className="relative">
                <input
                  id="checkout-cvc"
                  className="input pr-9 font-mono"
                  placeholder="•••"
                  value={cvc}
                  onChange={(e) =>
                    setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  autoComplete="cc-csc"
                />
                <span
                  className="absolute top-1/2 right-3 grid h-4 w-4 -translate-y-1/2 place-items-center rounded-full text-[10px]"
                  style={{ border: "1px solid var(--ink-4)", color: "var(--ink-4)" }}
                  title="Security code on the back of your card"
                >
                  i
                </span>
              </div>
            </div>
          </div>
          <div>
            <label htmlFor="checkout-name" className="label">
              Name on Card
            </label>
            <input
              id="checkout-name"
              className="input"
              placeholder="Full name as on card"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="cc-name"
            />
          </div>

          <button
            type="submit"
            className="btn-accent mt-2 flex h-[52px] w-full items-center justify-center text-[16px]"
          >
            {cta}
          </button>

          <p className="text-[12.5px] leading-relaxed" style={{ color: "var(--ink-4)" }}>
            Demo checkout: when all card fields are filled,{" "}
            <span style={{ color: "var(--ink-2)" }}>{cta}</span> goes to your confirmation
            page — you are not charged. When billing is live, you agree to be charged{" "}
            <span style={{ color: "var(--ink-2)" }}>${due} today</span> and then the same
            amount each month until you cancel. See our{" "}
            <Link href="/terms" className="underline" style={{ color: "var(--ink-2)" }}>
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline" style={{ color: "var(--ink-2)" }}>
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <TrustBadge icon={<LockIcon />} label="Secure Checkout" sub="256-bit TLS" />
        <TrustBadge label="Stripe" sub="PCI DSS Lvl 1" />
        <TrustBadge label="SOC 2" sub="Type II" />
        <TrustBadge label="GDPR" sub="Compliant" />
      </div>
    </section>
  );
}
