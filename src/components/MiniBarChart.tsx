interface MiniBarChartProps {
  values: number[];
  tone?: 'yellow' | 'green' | 'neutral';
  height?: number;
}

export function MiniBarChart({ values, tone = 'green', height = 34 }: MiniBarChartProps) {
  const max = Math.max(1, ...values);
  const barCount = values.length;
  const width = 100;
  const gap = 3.5;
  const barW = (width - gap * (barCount - 1)) / barCount;

  const activeFill =
    tone === 'yellow' ? '#FACC15' : tone === 'green' ? '#22C55E' : '#94A3B8';
  const dimFill =
    tone === 'yellow'
      ? 'rgba(250, 204, 21, 0.24)'
      : tone === 'green'
        ? 'rgba(34, 197, 94, 0.24)'
        : 'rgba(148, 163, 184, 0.22)';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full overflow-visible"
      style={{ height }}
      aria-hidden="true"
    >
      {values.map((val, idx) => {
        const ratio = Math.max(0.14, val / max);
        const h = Math.round(ratio * (height - 2));
        const x = idx * (barW + gap);
        const y = height - h;
        const isLast = idx === barCount - 1;
        return (
          <rect
            key={idx}
            x={x}
            y={y}
            width={barW}
            height={h}
            rx={2.5}
            fill={isLast ? activeFill : dimFill}
          />
        );
      })}
    </svg>
  );
}
