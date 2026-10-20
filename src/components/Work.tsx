"use client";

import { useRef } from "react";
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

const layout = [
  "md:col-span-7 md:aspect-[16/11]",
  "md:col-span-5 md:aspect-[4/5] md:mt-24",
  "md:col-span-5 md:aspect-[4/5] md:-mt-40",
  "md:col-span-7 md:aspect-[16/11] md:mt-10",
];

export function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        gsap.from(card, {
          y: 80,
          clipPath: "inset(12% 6% 0% 6% round 2rem)",
          duration: 1.4,
          scrollTrigger: { trigger: card, start: "top 88%" },
        });
        gsap.fromTo(
          card.querySelector(".work-media"),
          { yPercent: -6, scale: 1.12 },
          { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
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
          The first station is open. More case studies arrive along the line soon.
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-12 md:gap-6">
        {projects.map((p, i) => {
          const line = lines.find((l) => l.id === p.line)!;
          const Tag = p.href ? "a" : "div";
          return (
            <li key={p.slot} className={`work-card group ${layout[i % layout.length]}`}>
              <Tag
                {...(p.href ? { href: p.href, target: "_blank", rel: "noopener", "aria-label": `${p.title} case study (opens in a new tab)`, "data-cursor": "Read" } : {})}
                className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] border border-rule bg-ground-2 transition-transform duration-500 ease-[var(--ease-out)] md:min-h-0"
              >
                <div className="work-media hatch absolute inset-0">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt="" className={`h-full w-full object-cover ${p.imagePos ?? "object-left-top"}`} loading="lazy" />
                  ) : (
                    <PlannedRoute line={p.line} route={plannedRoutes[i % plannedRoutes.length]} />
                  )}
                </div>

                <div className="relative mt-auto flex items-end justify-between gap-4 p-5 sm:p-7">
                  <div className="rounded-2xl bg-ground/95 px-4 py-3">
                    <p className="flex items-center gap-2 text-xs font-medium text-ink-2">
                      <span className="rounded-full px-2 py-0.5 font-mono text-[0.68rem] font-semibold" style={{ background: `var(--${line.id})`, color: line.onColor === "light" ? "#fff" : "#0c1120" }}>
                        {line.code} · {p.href ? "Case study" : "Planned"}
                      </span>
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em]">
                      {p.title} <span className="text-ink-3">· {p.client}</span>
                    </h3>
                    <p className="mt-1 text-sm text-ink-2">{[...p.tags, p.year].filter(Boolean).join(" · ")}</p>
                  </div>
                  <span className="hidden size-12 shrink-0 items-center justify-center rounded-full bg-ink text-ground transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-45 sm:inline-flex" aria-hidden="true">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </Tag>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
