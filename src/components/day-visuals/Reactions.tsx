import { memo, useMemo } from "react";

const EMOJI = ["👍", "🎉", "🚀", "🔥", "✨"];

/** Emoji that float up and fade. Remount (via key) to replay; positions are random once per mount. */
export const Reactions = memo(function Reactions({ baseDelay = 0, count = 7 }: { baseDelay?: number; count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        e: EMOJI[i % EMOJI.length],
        x: 8 + Math.random() * 84,
        d: baseDelay + Math.random() * 1.4,
        s: 0.9 + Math.random() * 0.5,
      })),
    [count, baseDelay]
  );
  return (
    <div className="day__reactions" aria-hidden="true">
      {items.map((it, i) => (
        <span
          key={i}
          className="day__reaction"
          style={{ left: `${it.x}%`, animationDelay: `${it.d}s`, fontSize: `${it.s}rem` }}
        >
          {it.e}
        </span>
      ))}
    </div>
  );
});
