import { useMemo } from "react";

const COLORS = ["var(--accent)", "var(--hover)", "#e8a65d", "#d9738a", "#f2d9a8"];

/** One-shot burst; remounting (via key) replays it. Positions are random once per mount. */
export function Confetti({ count = 24, delay = 0 }: { count?: number; delay?: number }) {
  const parts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 60;
        return {
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * dist - 20),
          rot: Math.round(Math.random() * 540 - 270),
          color: COLORS[i % COLORS.length],
          size: 4 + Math.round(Math.random() * 3),
        };
      }),
    [count]
  );
  return (
    <span className="dv__confetti" aria-hidden="true">
      {parts.map((p, i) => (
        <span
          key={i}
          className="dv__confetto"
          style={
            {
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rot": `${p.rot}deg`,
              "--c": p.color,
              width: p.size,
              height: p.size,
              animationDelay: `${delay}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
