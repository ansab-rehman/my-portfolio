/** Cup whose fill drains with `level` (1 = full, 0 = empty), with gentle steam. */
export function Coffee({ level }: { level: number }) {
  return (
    <div className="day__coffee" aria-hidden="true">
      <span className="day__steam day__steam--1" />
      <span className="day__steam day__steam--2" />
      <span className="day__steam day__steam--3" />
      <svg viewBox="0 0 32 28" width="32" height="28">
        <defs>
          <clipPath id="day-cup-clip">
            <path d="M4 6h20v10a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" />
          </clipPath>
        </defs>
        <g clipPath="url(#day-cup-clip)">
          <rect
            className="day__coffee-fill"
            x="0"
            y="6"
            width="32"
            height="20"
            style={{ transform: `scaleY(${Math.max(0.06, level)})` }}
          />
        </g>
        <path
          className="day__coffee-cup"
          d="M4 6h20v10a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8zM24 9h2.5a3 3 0 0 1 0 7H24"
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
