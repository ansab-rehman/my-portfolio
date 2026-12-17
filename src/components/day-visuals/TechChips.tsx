import { memo, type CSSProperties } from "react";

const CHIPS: { t: string; x: number; y: number; s: number }[] = [
  { t: "Python", x: 62, y: 6, s: 0.6 },
  { t: "FastAPI", x: 8, y: 22, s: 1 },
  { t: "LangGraph", x: 55, y: 38, s: 0.8 },
  { t: "RAG", x: 15, y: 52, s: 1.2 },
  { t: "React", x: 66, y: 66, s: 0.7 },
  { t: "Docker", x: 20, y: 80, s: 1.1 },
  { t: "Postgres", x: 58, y: 92, s: 0.9 },
];

/** Faint mono chips that drift upward with progress, behind the beats. */
export const TechChips = memo(function TechChips() {
  return (
    <div className="day__chips" aria-hidden="true">
      {CHIPS.map((c) => (
        <span
          key={c.t}
          className="day__chip"
          style={{ left: `${c.x}%`, top: `${c.y}%`, "--s": c.s } as CSSProperties}
        >
          <span className="day__chip-in" style={{ animationDelay: `${-c.y * 0.15}s` }}>
            {c.t}
          </span>
        </span>
      ))}
    </div>
  );
});
