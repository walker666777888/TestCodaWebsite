"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, projects } from "@/lib/site";

type Route = { built: string; planned: string; start: [number, number]; end: [number, number] };

// built segment (solid) → planned extension (dotted) → open station; 0/45/90 routing only
const plannedRoutes: Route[] = [
  { built: "M-20 90 H110", planned: "M110 90 L190 170 H300", start: [110, 90], end: [300, 170] },
  { built: "M200 -20 V70", planned: "M200 70 L280 150 V210", start: [200, 70], end: [280, 210] },
  { built: "M420 80 H300", planned: "M300 80 L220 160 H120", start: [300, 80], end: [120, 160] },
  { built: "M-20 200 H90", planned: "M90 200 L170 120 H320", start: [90, 200], end: [320, 120] },
];

function PlannedRoute({ line, route }: { line: string; route: Route }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeWidth={16} stroke={`var(--${line})`}>
        <path d={route.built} />
        <path
          d={route.planned}
          strokeDasharray="2 30"
          className="transition-[stroke-dashoffset] duration-[1400ms] ease-[var(--ease-out)] group-hover:[stroke-dashoffset:-64]"
        />
      </g>
      <circle cx={route.start[0]} cy={route.start[1]} r={14} fill="var(--station)" stroke="var(--ink)" strokeWidth={6} />
      <circle
        cx={route.end[0]}
        cy={route.end[1]}
        r={18}
        fill="var(--station)"
        stroke="var(--ink)"
        strokeWidth={6}
        strokeDasharray="7 5"
        className="origin-center transition-transform duration-700 [transform-box:fill-box] group-hover:rotate-90"
      />
    </svg>
  );
}

const layout = ["md:col-span-4"];

export function Work() {
  const root = useRef<HTMLElement>(null);

  // `next dev` compiles a page the first time it is asked for, which makes the first case study click slow.
  // In development only, ask for them quietly once the home page is idle so they are ready when clicked.
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const hrefs = projects.map((p) => p.href).filter(Boolean) as string[];
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(async () => {
      for (const h of hrefs) {
        try {
          await fetch(h, { priority: "low" } as RequestInit);
        } catch {}
      }
    });
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        // a calm fade-and-rise, once: no mask, so nothing is ever cropped mid-scroll
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          },
        );
        const media = card.querySelector(".work-media");
        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -6, scale: 1.12 },
            { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="gutter relative py-[clamp(5rem,10vw,9rem)]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="work-title" className="font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
          Work in
          <br />
          transit.
        </h2>
        <p className="max-w-[36ch] text-lg leading-relaxed text-ink-2">
          Seven case studies are open to read.
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-12 md:gap-6">
        {projects.map((p, i) => {
          const line = lines.find((l) => l.id === p.line)!;
                    const ink = line.onColor === "light" ? "#ffffff" : "#0c1120";
          return (
            <li key={p.slot} className={`work-card group ${layout[i % layout.length]}`}>
              {p.href ? (
                /* a finished case study: it wears the project's line colour and says plainly what it is and what to do */
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Read the ${p.title} case study (opens in a new tab)`}
                  data-cursor="Read"
                  className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-6 transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 sm:p-7"
                  style={{ background: `var(--${line.id})`, color: ink }}
                >
                  {/* light from the corner, and the six lines running off the bottom edge: the site's terminus */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.28),transparent_62%)]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-px left-0 right-0 flex h-1.5 opacity-90">
                    {lines.map((l) => (
                      <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
                    ))}
                  </span>

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em]" style={{ borderColor: "currentColor" }}>
                      Case study {p.caseNo ?? p.slot}
                    </span>
                    <span className="min-w-0 text-right font-mono text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.16em] opacity-80">{p.facts?.[0]?.value}</span>
                  </div>

                  <h3 className="relative mt-7 font-display text-[clamp(2rem,3.1vw,2.9rem)] font-extrabold leading-[0.96] tracking-[-0.035em] [font-stretch:86%]">{p.title}</h3>
                  <p className="relative mt-1.5 text-[0.92rem] font-semibold opacity-85">{p.client}</p>
                  <p className="relative mt-4 max-w-[34ch] text-[1.02rem] leading-snug">{p.summary}</p>

                  <ul className="relative mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full px-2.5 py-1 text-[0.74rem] font-semibold" style={{ background: "color-mix(in oklab, currentColor 16%, transparent)" }}>
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* the call to action: unmistakably something to open */}
                  <div className="relative mt-auto flex items-center justify-between gap-3 pt-8">
                    <span className="inline-flex min-h-12 items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[0.95rem] font-bold" style={{ background: ink, color: `var(--${line.id})` }}>
                      Read the case study
                      <span className="inline-flex size-9 items-center justify-center rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-45" style={{ background: `var(--${line.id})`, color: ink }} aria-hidden="true">
                        <ArrowUpRight className="size-[1.1rem]" strokeWidth={2.5} />
                      </span>
                    </span>
                  </div>
                </a>
              ) : (
                <div className="relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-[1.5rem] border border-rule bg-ground-2">
                  <div className="work-media hatch absolute inset-0">
                    <PlannedRoute line={p.line} route={plannedRoutes[i % plannedRoutes.length]} />
                  </div>
                  <div className="relative mt-auto flex items-end justify-between gap-4 p-5 sm:p-7">
                    <div className="rounded-2xl bg-ground/95 px-4 py-3">
                      <p className="flex items-center gap-2 text-xs font-medium text-ink-2">
                        <span className="rounded-full px-2 py-0.5 font-mono text-[0.68rem] font-semibold" style={{ background: `var(--${line.id})`, color: line.onColor === "light" ? "#fff" : "#0c1120" }}>
                          Coming soon
                        </span>
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em]">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-2">{p.tags.join(" · ")}</p>
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
