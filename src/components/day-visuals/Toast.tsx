import { memo } from "react";
const TOASTS = [
  "📅 Standup in 2 min",
  "📝 Spec doc updated",
  "⌨️ 3 files changed",
  "📈 Eval +15% faithfulness",
  "💬 New review comment",
  "✅ CI passed: deploying",
];

/** Small notification that slides in per beat and hides itself via CSS after ~2.5s. */
export const Toast = memo(function Toast({ index }: { index: number }) {
  return (
    <div className="day__toast" key={index}>
      {TOASTS[index] ?? ""}
    </div>
  );
});
