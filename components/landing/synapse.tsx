"use client";

import { useMemo } from "react";

type SynapseProps = {
  density?: number;
  brightCount?: number;
  seed?: number;
};

export function Synapse({
  density = 28,
  brightCount = 4,
  seed = 1,
}: SynapseProps) {
  const nodes = useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const pts: { x: number; y: number; r: number }[] = [];
    for (let i = 0; i < density; i++) {
      pts.push({
        x: rand() * 1000,
        y: rand() * 600,
        r: 1.5 + rand() * 2.5,
      });
    }
    const lines: { a: number; b: number }[] = [];
    pts.forEach((p, i) => {
      const dists = pts
        .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      dists.forEach((d) => lines.push({ a: i, b: d.j }));
    });
    const bright = new Set<number>();
    while (bright.size < brightCount) {
      bright.add(Math.floor(rand() * pts.length));
    }
    return { pts, lines, bright };
  }, [density, brightCount, seed]);

  return (
    <svg
      className="synapse"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      {nodes.lines.map((l, i) => {
        const a = nodes.pts[l.a];
        const b = nodes.pts[l.b];
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
      })}
      {nodes.pts.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r}
          className={nodes.bright.has(i) ? "bright" : undefined}
          style={
            nodes.bright.has(i)
              ? { animationDelay: `${(i % 4) * 0.4}s` }
              : undefined
          }
        />
      ))}
    </svg>
  );
}
