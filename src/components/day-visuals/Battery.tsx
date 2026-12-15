/** Energy battery: drains with progress (green to amber to red) and flashes on recharge. */
export function Battery({ energy, recharged }: { energy: number; recharged: boolean }) {
  const e = Math.min(1, Math.max(0.04, energy));
  return (
    <span className="day__battery">
      <span className="day__battery-body">
        <span
          className="day__battery-fill"
          style={{ transform: `scaleX(${e})`, background: `hsl(${Math.round(e * 120)} 75% 48%)` }}
        />
      </span>
      <span className="day__battery-cap" />
      {recharged && <span className="day__bolt" key="bolt">⚡</span>}
      <span className="day__battery-label">energy</span>
    </span>
  );
}
