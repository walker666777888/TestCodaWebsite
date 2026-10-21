import { lines } from "@/lib/site";

/** Concentric rings around one point (the viewBox's centre), thinning outward. */
function Rings({ className, radii }: { className: string; radii: number[] }) {
  return (
    <svg aria-hidden="true" className={`absolute ${className}`} viewBox="-600 -600 1200 1200" fill="none">
      {radii.map((r, i) => (
        <circle key={r} r={r} stroke="currentColor" strokeWidth={1.5} opacity={Math.max(0.05, 0.26 - i * 0.022)} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/**
 * The hero of a case study: a flat block of the page's line colour, with a corner of light, two families of
 * rings in opposite corners (so nothing crosses the text), and the six lines running off the bottom edge.
 */
export function CaseBackdrop({ lightText = false }: { lightText?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* light from the corner: softer behind white text, so the small labels there keep their contrast */}
      <span className={`absolute inset-0 ${lightText ? "bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.12),transparent_62%)]" : "bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.3),transparent_62%)]"}`} />

      <Rings
        className="right-0 top-0 size-[64rem] translate-x-1/2 -translate-y-1/2"
        radii={[90, 150, 210, 270, 330, 390, 450, 510, 570]}
      />
      <Rings
        className="bottom-0 left-0 size-[44rem] -translate-x-1/2 translate-y-1/2"
        radii={[110, 170, 230, 290, 350, 410, 470]}
      />

      <span className="absolute inset-x-0 bottom-0 flex h-2">
        {lines.map((l) => (
          <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
        ))}
      </span>
    </div>
  );
}
