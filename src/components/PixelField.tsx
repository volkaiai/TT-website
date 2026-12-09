// Decorative grid of "pixels" — the detached square from the TechToly T, multiplied.
// Deterministic (no Math.random) so server and client render the same markup.

const COLORS = ["var(--tt-amber)", "var(--tt-orange)", "var(--tt-coral)", "var(--tt-pink)", "var(--tt-navy)"];

function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function PixelField({ cols = 12, rows = 10, className }: { cols?: number; rows?: number; className?: string }) {
  const cells: { x: number; y: number; c: string; o: number; d: number; delay: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const r = rand(y * cols + x + 1);
      // density rises toward the top-right, like the gradient travelling across the wordmark
      const bias = (x / cols) * 0.55 + (1 - y / rows) * 0.35;
      if (r > bias * 0.85) continue;
      const ci = Math.min(COLORS.length - 1, Math.floor((x / cols) * 4 + rand(x * 7 + y) * 1.6));
      cells.push({ x, y, c: COLORS[ci], o: 0.35 + rand(x + y * 13) * 0.65, d: 4 + rand(x * y + 3) * 6, delay: -rand(x + y) * 8 });
    }
  }
  return (
    <svg viewBox={`0 0 ${cols} ${rows}`} className={className} aria-hidden="true" preserveAspectRatio="xMaxYMin meet">
      {cells.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x + 0.08} y={p.y + 0.08} width={0.84} height={0.84} fill={p.c} className="px-cell"
          style={{ ["--o" as string]: p.o, ["--d" as string]: `${p.d}s`, ["--delay" as string]: `${p.delay}s`, opacity: p.o }} />
      ))}
    </svg>
  );
}

/** The ‹› glyph from "Toly", as a standalone mark. */
export function Brackets({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 274 222" className={className} aria-hidden="true" fill={color}>
      <path d="M107 0v74l-35 37 35 37v74L0 111z" />
      <path d="M167 0v74l35 37-35 37v74l107-111z" />
    </svg>
  );
}
