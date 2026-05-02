import Link from "next/link";
import { Brandmark } from "@/components/landing/brandmark";

const LINKS = [
  { href: "/app", label: "Product" },
  { href: "/pricing", label: "Pricing" },
  { href: "/signup", label: "Sign up" },
  { href: "/app", label: "App" },
] as const;

export function PricingNav() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav
        className="nav-pill mx-auto flex max-w-[1100px] flex-col gap-2 rounded-2xl px-3 py-2 md:flex-row md:items-center md:justify-between md:gap-0"
        aria-label="Primary"
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-y-2 md:contents">
          <Link href="/" className="flex shrink-0 items-center gap-2 pl-2">
            <Brandmark size={20} />
            <span className="text-[16px] font-semibold tracking-tight">
              Brainpost
            </span>
          </Link>
          <ul
            className="order-3 flex w-full basis-full flex-wrap items-center justify-center gap-1 border-t border-black/[0.06] pt-2 text-[13px] md:order-none md:flex md:w-auto md:basis-auto md:flex-1 md:border-t-0 md:pt-0 md:text-[14px]"
            style={{ color: "var(--ink-2)" }}
          >
            {LINKS.map((x) => {
              const isPricing = x.href === "/pricing";
              return (
                <li key={`${x.href}-${x.label}`}>
                  <Link
                    href={x.href}
                    className={`nav-link rounded-md px-3 py-2 hover:bg-black/5${isPricing ? " font-semibold" : ""}`}
                    style={{
                      whiteSpace: "nowrap",
                      color: isPricing ? "var(--ink)" : "var(--ink-2)",
                    }}
                  >
                    {x.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/signup"
              className="nav-link rounded-md px-3 py-2 text-[14px] hover:bg-black/5"
              style={{ color: "var(--ink-2)", whiteSpace: "nowrap" }}
            >
              Log in
            </Link>
            <Link href="/signup" className="btn-primary">
              Get Brainpost
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
