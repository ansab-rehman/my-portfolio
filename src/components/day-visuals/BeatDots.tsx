import type { CSSProperties } from "react";

type Item = { id: string; time: string; title: string };

/** Vertical step indicator; each dot is a real button that scrolls to its beat. */
export function BeatDots({
  items,
  activeIndex,
  progress,
  onGo,
}: {
  items: Item[];
  activeIndex: number;
  progress: number;
  onGo: (i: number) => void;
}) {
  return (
    <nav className="day__dots" aria-label="Day timeline">
      <div className="day__dots-track" style={{ "--fill": progress } as CSSProperties}>
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            className={`day__dot${i === activeIndex ? " is-active" : ""}${i < activeIndex ? " is-done" : ""}`}
            aria-label={`Go to ${it.time} ${it.title}`}
            aria-current={i === activeIndex ? "step" : undefined}
            onClick={() => onGo(i)}
          />
        ))}
      </div>
    </nav>
  );
}
