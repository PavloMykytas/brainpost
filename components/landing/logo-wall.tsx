const LOGOS = [
  "NORTHWIND",
  "Halcyon",
  "FIELDNOTES",
  "Verge & Co.",
  "KILN",
  "Lumen Labs",
  "Paperboat",
  "ATLAS/9",
  "Rote",
  "mercato",
] as const;

export function LogoWall() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <section
      className="py-14"
      style={{
        borderTop: ".5px solid var(--line)",
        borderBottom: ".5px solid var(--line)",
      }}
    >
      <p
        className="mb-8 text-center text-[12px] font-semibold uppercase tracking-[.18em]"
        style={{ color: "var(--ink-4)" }}
      >
        Used by thinkers at
      </p>
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="marq-track flex w-[200%] gap-14 whitespace-nowrap">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-[20px] font-semibold tracking-tight"
              style={{ color: "var(--ink-3)" }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
