import { memo } from "react";
import type { DayVisual } from "../../content";
import { Confetti } from "./Confetti";
import { useCountUp, useTypewriter } from "./hooks";

export { Coffee } from "./Coffee";

export function ClockFace({ minutes, pulse = 0 }: { minutes: number; pulse?: number }) {
  // Unbounded angles so the hands never spin backwards when passing 12.
  const h = minutes * 0.5;
  const m = minutes * 6;
  const whole = Math.round(minutes);
  const hh = String(Math.floor(whole / 60)).padStart(2, "0");
  const mm = String(whole % 60).padStart(2, "0");
  return (
    <div className="day__clock" aria-hidden="true">
      <div className="day__dial">
        <span key={pulse} className={`day__pulse${pulse > 0 ? " is-pulsing" : ""}`} />
        <span className="day__hand day__hand--h" style={{ transform: `rotate(${h}deg)` }} />
        <span className="day__hand day__hand--m" style={{ transform: `rotate(${m}deg)` }} />
        <span className="day__pin" />
      </div>
      <span className="day__time">
        {hh}:{mm}
      </span>
    </div>
  );
}

function Typed({ text, active }: { text: string; active: boolean }) {
  const { text: shown, done } = useTypewriter(text, active);
  return (
    <pre>
      {shown}
      <span className={`dv__cursor${done ? " is-idle" : ""}`} />
    </pre>
  );
}

export function StandupVisual({ active }: { active: boolean }) {
  return (
    <div className="dv dv--board">
      <div className="dv__col">
        <span className="dv__label">To do</span>
        <span className="dv__card dv__card--dim">Ticket 118</span>
        <span className={`dv__card dv__card--move${active ? " is-moved" : ""}`}>RAG citations</span>
      </div>
      <div className="dv__col">
        <span className="dv__label">In progress</span>
        <span className="dv__card dv__card--dim">Ticket 112</span>
      </div>
    </div>
  );
}

const PLAN = `POST /v1/documents/ingest
GET  /v1/answers/{id}
# failure: retrieval timeout
#   -> fall back to cached chunks`;

export function PlanVisual({ active }: { active: boolean }) {
  return (
    <div className="dv dv--code">
      <Typed text={PLAN} active={active} />
    </div>
  );
}

const CODE = `@router.post("/ask")
async def ask(q: Query):
    docs = await retriever.search(q.text)
    return await answer(q, docs)`;

export function CodeVisual({ active }: { active: boolean }) {
  return (
    <div className="dv dv--code">
      <Typed text={CODE} active={active} />
    </div>
  );
}

function EvalRow({ label, from, to, active }: { label: string; from: number; to: number; active: boolean }) {
  const v = useCountUp(from, to, active);
  return (
    <div className="dv__eval">
      <div className="dv__row">
        <span>{label}</span>
        <span>{v.toFixed(2)}</span>
      </div>
      <span className="dv__bar">
        <span className="dv__bar-fill" style={{ transform: `scaleX(${v})` }} />
      </span>
    </div>
  );
}

export function AiVisual({ active }: { active: boolean }) {
  return (
    <div className="dv dv--code">
      <pre>{`eval run: rag-support-set`}</pre>
      <EvalRow label="retrieval hit@5" from={0.71} to={0.86} active={active} />
      <EvalRow label="faithfulness" from={0.8} to={0.91} active={active} />
    </div>
  );
}

export function ReviewVisual({ active }: { active: boolean }) {
  return (
    <div className="dv dv--code">
      <pre className="dv__diff">
        <span className="dv__diff-line dv__diff-line--del">- docs = retriever.search(q)</span>
        {"\n"}
        <span className="dv__diff-line dv__diff-line--add">+ docs = await retriever.search(q.text)</span>
      </pre>
      <div className="dv__review">
        <span className={`dv__bubble${active ? " is-on" : ""}`}>Nice, can we add a timeout test?</span>
        <span className={`dv__badge${active ? " is-on" : ""}`}>✓ Approved</span>
      </div>
    </div>
  );
}

const STEP_MS = 650;

export function DeployVisual({ active }: { active: boolean }) {
  const steps = ["lint", "tests", "build", "deploy"];
  const doneAt = steps.length * STEP_MS;
  return (
    <div className="dv dv--code">
      <pre>{`$ git push origin main`}</pre>
      <ul className="dv__checks">
        {steps.map((s, i) => (
          <li
            key={s}
            className={active ? "is-on" : ""}
            style={{ "--d": `${i * STEP_MS}ms`, "--n": `${STEP_MS}ms` } as React.CSSProperties}
          >
            <span className="dv__tick" />
            {s}
          </li>
        ))}
      </ul>
      <p className={`dv__done${active ? " is-on" : ""}`} style={{ "--d": `${doneAt}ms` } as React.CSSProperties}>
        Deployed 🚀
        {active && <Confetti delay={doneAt} />}
      </p>
    </div>
  );
}

export const Visual = memo(function Visual({ kind, active }: { kind: DayVisual; active: boolean }) {
  switch (kind) {
    case "standup":
      return <StandupVisual active={active} />;
    case "plan":
      return <PlanVisual active={active} />;
    case "code":
      return <CodeVisual active={active} />;
    case "ai":
      return <AiVisual active={active} />;
    case "review":
      return <ReviewVisual active={active} />;
    case "deploy":
      return <DeployVisual active={active} />;
  }
});
