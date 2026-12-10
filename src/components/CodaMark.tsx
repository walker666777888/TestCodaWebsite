/**
 * The CODA mark, drawn live: six line-coloured arcs coil into a C, inner line first, and the full stop
 * pops in with one ripple. Same geometry and timing as the animated logo (logo/animated/render.js), but as
 * SVG it stays sharp at any size, follows the theme, and costs nothing until it plays.
 *
 * Drawn complete by default (so reduced motion simply shows the mark); the loader animates it: each arc's
 * stroke-dashoffset (pathLength 1), the dot's scale and one ripple. No loop, no filters.
 */
const CX = 526;
const CY = 512;
const R0 = 100;
const SP = 42;
const SW = 32;

// outermost (blue) to innermost (green), as in the logo
const ORDER = ["l1", "l2", "l3", "l4", "l5", "l6"];

function arc(i: number) {
  const r = R0 + i * SP;
  const th = 34 + i * 2.5;
  const p = (d: number) => {
    const q = (d * Math.PI) / 180;
    return `${(CX + r * Math.cos(q)).toFixed(2)} ${(CY - r * Math.sin(q)).toFixed(2)}`;
  };
  return `M${p(th)}A${r} ${r} 0 1 0 ${p(360 - th)}`;
}

export function CodaMark({ className = "", style, dot = "var(--l2)" }: { className?: string; style?: React.CSSProperties; dot?: string }) {
  return (
    <svg className={`coda-mark overflow-visible ${className}`} style={style} viewBox="190 180 680 664" aria-hidden="true">
      {ORDER.map((id, k) => {
        const i = 5 - k; // ring index from the inside out
        return (
          <path
            key={id}
            className="cm-arc"
            d={arc(i)}
            pathLength={1}
            fill="none"
            stroke={`var(--${id})`}
            strokeWidth={SW}
            strokeLinecap="round"
            style={{ ["--i" as string]: i }}
          />
        );
      })}
      <circle className="cm-ripple" cx={CX + 250} cy={CY} r={48} fill="none" stroke={dot} strokeWidth={6} opacity={0} />
      <circle className="cm-dot" cx={CX + 250} cy={CY} r={48} fill={dot} />
    </svg>
  );
}
