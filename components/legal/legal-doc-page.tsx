import Link from "next/link";
import { PricingNav } from "@/components/pricing/pricing-nav";
import { Synapse } from "@/components/landing/synapse";
import type { LegalDocContent } from "@/lib/legal/types";

type LegalDocPageProps = {
  doc: LegalDocContent;
  related?: { href: string; label: string };
};

export function LegalDocPage({ doc, related }: LegalDocPageProps) {
  return (
    <div data-screen-label={doc.title} className="min-h-full">
      <PricingNav />
      <main className="grain relative px-6 pb-24 pt-12">
        <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden>
          <Synapse density={28} brightCount={3} seed={doc.synapseSeed ?? 11} />
        </div>

        <div className="relative mx-auto max-w-[760px]">
          <span
            className="text-[12px] font-semibold uppercase tracking-[.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            {doc.eyebrow}
          </span>
          <h1 className="h-display mt-3 text-balance text-[48px] md:text-[56px]">
            {doc.title}
          </h1>
          <p className="mt-3 font-mono text-[14px]" style={{ color: "var(--ink-4)" }}>
            Last updated {doc.updated}
          </p>

          <div className="hr-soft my-8" />

          <div
            className="space-y-7 text-[15.5px] leading-[1.7]"
            style={{ color: "var(--ink-2)" }}
          >
            <p className="text-pretty text-[16px]" style={{ color: "var(--ink-3)" }}>
              {doc.intro}
            </p>

            {doc.sections.map((section, i) => (
              <section key={section.heading}>
                <h2
                  className="mb-2 text-[20px] font-semibold tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  <span className="mr-2 font-mono text-[14px]" style={{ color: "var(--ink-4)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((para, j) => (
                  <p key={j} className="mb-3 text-pretty">
                    {para}
                  </p>
                ))}
                {section.listItems && section.listItems.length > 0 ? (
                  <ul className="list-disc space-y-1.5 pl-6">
                    {section.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {related ? (
              <p className="text-[14px]" style={{ color: "var(--ink-3)" }}>
                <Link href={related.href} className="underline" style={{ color: "var(--ink)" }}>
                  {related.label}
                </Link>
              </p>
            ) : null}

            <div
              className="card mt-10 p-5"
              style={{ background: "var(--cream-2)", boxShadow: "none" }}
            >
              <p className="text-[14px]" style={{ color: "var(--ink-3)" }}>
                {doc.contactBlurb}{" "}
                <a
                  href={`mailto:${doc.contactEmail}`}
                  className="underline"
                  style={{ color: "var(--ink)" }}
                >
                  {doc.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
