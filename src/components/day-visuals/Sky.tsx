import { memo } from "react";
const STARS = [
  [8, 14], [22, 8], [35, 24], [48, 10], [58, 30], [66, 14], [74, 6], [82, 26], [90, 12], [15, 34], [42, 38], [95, 36],
];

/** Decorative sky: gradient, clouds, sun, dusk stars + moon. Colours are driven by --t1/--t2/--p on the stage. */
export const Sky = memo(function Sky() {
  return (
    <div className="day__sky" aria-hidden="true">
      <span className="day__sky-bg" />
      <span className="day__dusk" />
      <span className="day__stars">
        {STARS.map(([x, y], i) => (
          <span
            key={i}
            className="day__star"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 5) * 0.7}s` }}
          />
        ))}
      </span>
      <span className="day__moon" />
      {[1, 2, 3].map((n) => (
        <span key={n} className={`day__cloud day__cloud--${n}`}>
          <span className="day__cloud-shift">
            <span className="day__cloud-blob" />
          </span>
        </span>
      ))}
      <span className="day__sun" />
    </div>
  );
});
