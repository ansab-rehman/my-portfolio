import { useMemo, useRef, type CSSProperties } from "react";
import { dayInLife } from "../content";
import { useReveal } from "../hooks/useReveal";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { emphasizeTech } from "../lib/emphasizeTech";
import { ClockFace, Coffee, Visual } from "./day-visuals";
import { Battery } from "./day-visuals/Battery";
import { BeatDots } from "./day-visuals/BeatDots";
import { Reactions } from "./day-visuals/Reactions";
import { Sky } from "./day-visuals/Sky";
import { TechChips } from "./day-visuals/TechChips";
import { Toast } from "./day-visuals/Toast";
import { useTilt } from "./day-visuals/useTilt";

export function DayInLife() {
  const { ref: revealRef, visible } = useReveal<HTMLElement>();
  const { ref, activeIndex, progress, beatPos, near } = useScrollProgress<HTMLDivElement>(
    dayInLife.length
  );

  // Clock follows the beat at the viewport centre: it shows that beat's exact
  // time while it is near the middle, then glides to the next beat's time.
  const from = Math.min(dayInLife.length - 1, Math.floor(beatPos));
  const to = Math.min(dayInLife.length - 1, from + 1);
  const frac = Math.min(1, Math.max(0, (beatPos - from - 0.25) / 0.5));
  const eased = frac * frac * (3 - 2 * frac);
  const minutes =
    dayInLife[from].minutes + (dayInLife[to].minutes - dayInLife[from].minutes) * eased;
  const active = dayInLife[activeIndex];
  const n = dayInLife.length;
  const bodies = useMemo(() => dayInLife.map((b) => emphasizeTech(b.body)), []);
  const stageRef = useRef<HTMLDivElement>(null);
  const beatsRef = useRef<HTMLOListElement>(null);
  useTilt(stageRef);

  // Derived, scroll-driven values (all from the single progress value).
  const t1 = Math.min(1, progress * 2); // morning -> midday
  const t2 = Math.min(1, Math.max(0, progress * 2 - 1)); // midday -> sunset
  const level = 1 - progress * 0.85 + (progress > 0.4 && progress < 0.6 ? 0.1 : 0);
  const commits = Math.round(progress * 7);
  const prs = activeIndex >= 5 ? 2 : activeIndex >= 4 ? 1 : 0;
  const coffee = 1 + (progress > 0.35 ? 1 : 0) + (progress > 0.7 ? 1 : 0);
  const recharged = progress > 0.5;
  const energy = 1 - progress * 0.8 + (recharged ? 0.2 : 0);
  const goTo = (i: number) => {
    const el = beatsRef.current?.children[i] as HTMLElement | undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };
  const stageVars = { "--p": progress, "--t1": t1, "--t2": t2 } as CSSProperties;

  return (
    <section
      className={`section day reveal ${visible ? "is-visible" : ""}${near ? "" : " day--idle"}`}
      id="day"
      aria-labelledby="day-heading"
      ref={revealRef}
      style={stageVars}
    >
      <div className="section__header">
        <p className="section__eyebrow">How I work</p>
        <h2 className="section__title" id="day-heading">
          A day in my life
        </h2>
        <p className="section__lede">
          From standup to deploy: what a normal working day looks like.
        </p>
      </div>

      <div className="day__layout" ref={ref}>
        <div className="day__stage" aria-hidden="true">
          <div className="day__stage-inner" style={stageVars} ref={stageRef}>
            <Sky />
            <span className="day__glare" />
            {(progress > 0.01 || activeIndex > 0) && <Toast index={activeIndex} />}
            <div className="day__top">
              <ClockFace minutes={minutes} pulse={activeIndex > 0 ? activeIndex : 0} />
              <Coffee level={level} />
            </div>
            <div className="day__panel">
              <div className="day__enter" key={active.id}>
                <Visual kind={active.visual} active />
              </div>
              {activeIndex === 4 && <Reactions key="r4" baseDelay={2.1} />}
              {activeIndex === 5 && <Reactions key="r5" baseDelay={2.7} count={8} />}
            </div>
            <div className="day__stats">
              <span>commits {commits}</span>
              <span>PRs merged {prs}</span>
              <span>coffee {coffee}</span>
              <Battery energy={energy} recharged={recharged} />
            </div>
            <div className="day__rail">
              <span className="day__rail-fill" style={{ transform: `scaleX(${progress})` }} />
            </div>
          </div>
        </div>

        <div className="day__beats-wrap">
        <TechChips />
        <BeatDots
          items={dayInLife.map((b) => ({ id: b.id, time: b.time, title: b.title }))}
          activeIndex={activeIndex}
          progress={progress}
          onGo={goTo}
        />
        <ol className="day__beats" ref={beatsRef}>
          {dayInLife.map((beat, i) => (
            <li
              key={beat.id}
              data-beat
              className={`day__beat${i === activeIndex ? " is-active" : ""}`}
              style={{ "--off": progress * (n - 1) - i } as CSSProperties}
            >
              <span className="day__ghost" aria-hidden="true">
                {beat.time.slice(0, 2)}
              </span>
              <time className="day__beat-time">{beat.time}</time>
              <h3 className="day__beat-title">{beat.title}</h3>
              <p className="day__beat-body">{bodies[i]}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
