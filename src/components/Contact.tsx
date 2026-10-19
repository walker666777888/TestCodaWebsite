"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, site } from "@/lib/site";
import { TicketCta } from "./TicketCta";
import { TrainCta } from "./TrainCta";

/** Which call to action sits beside the heading: "ticket" (boarding pass) or "train" (departing train). */
const CTA = "ticket" as "ticket" | "train";

/** The terminus: every line ends here. One clear action opens the project form. */
export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q(".term-line"),
        { drawSVG: "0%" },
        { drawSVG: "100%", stagger: 0.06, ease: "none", scrollTrigger: { trigger: q(".term-svg")[0], start: "top 85%", end: "top 35%", scrub: true } },
      );
      gsap.fromTo(
        q(".term-bar"),
        { scaleY: 0 },
        { scaleY: 1, ease: "back.out(2)", duration: 0.6, scrollTrigger: { trigger: q(".term-svg")[0], start: "top 40%", toggleActions: "play none none reverse" } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative pt-[clamp(5rem,10vw,9rem)]">
      {/* terminus: every line ends here */}
      {/* the band keeps a sensible height at every width and the strokes keep their weight, so the terminus doesn't shrink to hairlines */}
      <svg className="term-svg block h-[clamp(104px,8vw,140px)] w-full lg:pl-14" viewBox="0 0 1600 130" preserveAspectRatio="none" aria-hidden="true">
        {lines.map((l, i) => (
          <path
            key={l.id}
            className="term-line [stroke-width:8px] lg:[stroke-width:9px]"
            d={`M-10 ${22 + i * 17} H1180`}
            stroke={`var(--${l.id})`}
            strokeLinecap="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          className="term-bar [stroke-width:14px] lg:[stroke-width:18px]"
          d="M1189 12 V118"
          stroke="var(--ink)"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ transformOrigin: "1189px 65px" }}
        />
      </svg>

      <div className="gutter mt-[clamp(3rem,6vw,5rem)] grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <div>
          <h2 id="contact-title" className="font-display text-[clamp(3.2rem,8.5vw,8rem)] font-extrabold leading-[1.04] tracking-[-0.02em] [font-stretch:85%]">
            Last stop:
            <br />
            your build.
          </h2>
          <p className="mt-8 max-w-[40ch] text-lg leading-relaxed text-ink-2 lg:text-xl">
            Tell us where you want to go. We&apos;ll map the route, the lines you need, and what it takes to get there.
          </p>
          <p className="mt-8 text-sm text-ink-3">Rather write it yourself?</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-1.5 inline-flex max-w-full items-center gap-2 break-all text-lg font-semibold underline decoration-rule-strong decoration-2 underline-offset-[0.3em] transition-colors hover:text-l2 hover:decoration-l2"
          >
            {site.email}
            <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* the call to action */}
        {CTA === "ticket" ? <TicketCta /> : <TrainCta />}
      </div>
    </section>
  );
}
