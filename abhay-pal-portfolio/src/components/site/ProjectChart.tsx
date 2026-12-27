import type { Project } from "@/data/resume";

/** Abstract, decorative chart sketches — they illustrate the type of work, not real figures. */
export function ProjectChart({ id }: { id: Project["id"] }) {
  return (
    <svg
      viewBox="0 0 320 150"
      className="h-auto w-full"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {[30, 65, 100].map((y) => (
        <line
          key={y}
          x1="0"
          x2="320"
          y1={y}
          y2={y}
          className="stroke-border"
          strokeDasharray="3 5"
        />
      ))}
      <line x1="0" x2="320" y1="135" y2="135" className="stroke-foreground/40" />
      {id === "sales" ? <SalesChart /> : id === "ageing" ? <AgeingChart /> : <ScatterChart />}
    </svg>
  );
}

function SalesChart() {
  const bars = [48, 62, 55, 78, 70, 92, 84, 108];
  return (
    <>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={14 + i * 38}
          y={135 - h}
          width="22"
          height={h}
          rx="1.5"
          className={i === bars.length - 1 ? "fill-primary" : "fill-primary/25"}
        />
      ))}
      <polyline
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-highlight"
        points={bars.map((h, i) => `${25 + i * 38},${118 - h}`).join(" ")}
      />
      {bars.map((h, i) => (
        <circle
          key={i}
          cx={25 + i * 38}
          cy={118 - h}
          r="3"
          className="fill-card stroke-highlight"
          strokeWidth="2"
        />
      ))}
    </>
  );
}

function AgeingChart() {
  const rows = [
    { y: 18, a: 150, b: 60, c: 30 },
    { y: 48, a: 110, b: 85, c: 55 },
    { y: 78, a: 80, b: 70, c: 90 },
    { y: 108, a: 130, b: 40, c: 20 },
  ];
  return (
    <>
      {rows.map((r) => (
        <g key={r.y}>
          <rect x="10" y={r.y} width={r.a} height="16" rx="1.5" className="fill-primary" />
          <rect x={12 + r.a} y={r.y} width={r.b} height="16" rx="1.5" className="fill-primary/40" />
          <rect
            x={14 + r.a + r.b}
            y={r.y}
            width={r.c}
            height="16"
            rx="1.5"
            className="fill-highlight"
          />
        </g>
      ))}
    </>
  );
}

function ScatterChart() {
  const dots: [number, number, number][] = [
    [28, 112, 4],
    [52, 98, 5],
    [70, 104, 3.5],
    [92, 84, 6],
    [112, 90, 4],
    [130, 70, 5],
    [150, 78, 3.5],
    [168, 58, 6.5],
    [190, 62, 4],
    [210, 44, 5],
    [232, 50, 4],
    [252, 30, 6],
    [276, 34, 4],
    [296, 18, 5],
    [100, 116, 3.5],
    [200, 92, 3.5],
    [246, 76, 4],
  ];
  return (
    <>
      <line
        x1="16"
        y1="120"
        x2="304"
        y2="16"
        strokeWidth="2"
        strokeDasharray="6 5"
        className="stroke-highlight"
      />
      {dots.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          className={i % 3 === 0 ? "fill-primary" : "fill-primary/35"}
        />
      ))}
    </>
  );
}
