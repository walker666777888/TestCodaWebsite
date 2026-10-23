"use client";

import { useEffect, useId, useState } from "react";
import { lines } from "@/lib/site";
import type { Faq as FaqItem } from "@/lib/seo";

// each question takes a line of the network in turn, and floods with its colour on hover and when open
const order = ["l1", "l2", "l6", "l3", "l4", "l5"] as const;

/**
 * Questions and answers. Every answer is in the page's HTML at all times (the closed ones are only folded, not removed),
 * so search engines and AI tools can read and quote them.
 */
export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  // all closed to begin with. With a mouse a row opens as you rest on it and folds when you leave; on touch a tap opens and closes it.
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const uid = useId();

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => setHover(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <ul className="flex flex-col gap-3">
      {faqs.map((f, i) => {
        const line = lines.find((l) => l.id === order[i % order.length])!;
        const on = line.onColor === "light" ? "#ffffff" : "#0c1120";
        const isOpen = open === i;
        return (
          <li
            key={f.q}
            className="group relative overflow-hidden rounded-[1.5rem] border border-rule bg-card transition-[transform,border-color] duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-transparent"
            style={{ ["--on" as string]: on }}
            onPointerEnter={(e) => hover && e.pointerType === "mouse" && setOpen(i)}
            onPointerLeave={(e) => hover && e.pointerType === "mouse" && setOpen((o) => (o === i ? null : o))}
          >
            {/* the line's colour sweeps across from the left on hover, and stays while the answer is open */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 origin-left transition-transform duration-[650ms] ease-[var(--ease-out)] ${isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              style={{ background: `var(--${line.id})` }}
            />
            <h3 className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                // a tap toggles on touch screens; with a mouse the row is already open from the hover, and the keyboard opens it on focus
                onClick={() => !hover && setOpen(isOpen ? null : i)}
                onFocus={() => hover && setOpen(i)}
                className={`flex min-h-[4.5rem] w-full items-center justify-between gap-6 px-6 py-4 text-left font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-bold leading-snug tracking-[-0.02em] transition-colors duration-300 sm:px-8 ${isOpen ? "text-[var(--on)]" : "group-hover:text-[var(--on)]"}`}
              >
                <span className="flex items-center gap-4">
                  <span aria-hidden="true" className={`font-mono text-[1.35rem] font-extrabold leading-none tabular-nums transition-opacity duration-300 ${isOpen ? "opacity-90" : "opacity-55 group-hover:opacity-90"}`}>
                    0{i + 1}
                  </span>
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative size-9 shrink-0 rounded-full border-2 border-current transition-transform duration-500 ease-[var(--ease-spring)] ${isOpen ? "rotate-45" : "group-hover:rotate-90"}`}
                >
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                </span>
              </button>
            </h3>
            {/* the answer unfolds smoothly; folded, it is still in the page for search engines */}
            <div
              id={`${uid}-${i}`}
              className={`relative grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className={`max-w-[62ch] px-6 pb-7 text-[1.05rem] leading-relaxed transition-colors duration-300 sm:px-8 sm:pl-[4.75rem] ${isOpen ? "text-[var(--on)]" : "text-ink-2"}`}>{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Faq({ faqs, title = "Questions, answered." }: { faqs: FaqItem[]; title?: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="gutter relative py-[clamp(4rem,8vw,7rem)]">
      <div className="mx-auto grid max-w-[80rem] gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <h2 id="faq-title" className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.94] tracking-[-0.04em] [font-stretch:85%]">
          {title}
        </h2>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
