"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { openContact } from "./ContactModal";

/**
 * A boarding pass for the build: tilted at rest, it straightens and its stub peels on hover;
 * press it and the stub tears off before the project form opens.
 */
export function TicketCta() {
  const stub = useRef<HTMLSpanElement>(null);

  const tear = () => {
    if (prefersReducedMotion() || !stub.current) return openContact();
    gsap
      .timeline()
      .to(stub.current, { x: 60, y: 20, rotate: 22, opacity: 0, duration: 0.45, ease: "power2.in" })
      .call(openContact)
      .set(stub.current, { clearProps: "all" }, "+=0.6");
  };

  return (
    <div className="flex items-center justify-center py-6 lg:py-14">
      <button
        type="button"
        onClick={tear}
        aria-label="Start a project: open the project form"
        className="group relative flex w-full max-w-[34rem] -rotate-2 sm:-rotate-[4deg] text-left transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:rotate-0 focus-visible:rotate-0"
      >
        {/* main part of the ticket */}
        <span className="relative flex min-w-0 flex-1 flex-col rounded-l-[1.5rem] bg-card p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:p-7">
          <span className="flex items-center justify-between gap-3 font-mono text-[0.68rem] tracking-[0.18em] text-ink-3">
            <span className="min-w-0"><span className="hidden sm:inline">CODA · </span>BOARDING PASS</span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-rule-strong px-2 py-0.5">NO. 0001</span>
          </span>

          <span className="mt-5 flex items-center gap-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1] tracking-[-0.015em] [font-stretch:85%]">
            Start a project
            <ArrowRight className="size-[0.8em] shrink-0 transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5" strokeWidth={2.6} />
          </span>

          <span className="mt-6 grid grid-cols-2 gap-4">
            <span>
              <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-ink-3">FROM</span>
              <span className="mt-1 block font-display text-lg font-bold leading-tight">Your idea</span>
            </span>
            <span>
              <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-ink-3">TO</span>
              <span className="mt-1 block font-display text-lg font-bold leading-tight">Your launch</span>
            </span>
          </span>

          {/* the route: all six lines */}
          <span className="mt-6 flex h-2 overflow-hidden rounded-full" aria-hidden="true">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
        </span>

        {/* perforation, with the two half-moon notches cut from the ticket edge */}
        <span aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-rule-strong">
          <span className="absolute -left-3 -top-3 size-6 rounded-full bg-ground" />
          <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-ground" />
        </span>

        {/* the stub: peels on hover, tears off on click */}
        <span
          ref={stub}
          className="relative flex w-[5.75rem] shrink-0 origin-left flex-col items-center justify-between rounded-r-[1.5rem] bg-card px-2 py-6 sm:px-3 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-[5deg] sm:w-[8.5rem]"
        >
          <span className="text-center font-mono text-[0.65rem] font-semibold leading-relaxed tracking-[0.2em] text-ink-2">
            ADMIT
            <br />
            ONE
          </span>
          <span className="text-center">
            <span className="block font-mono text-[0.6rem] tracking-[0.18em] text-ink-3">GATE</span>
            <span className="block font-display text-base font-extrabold sm:text-xl">L1–L6</span>
          </span>
          {/* barcode */}
          <span
            aria-hidden="true"
            className="block h-10 w-full opacity-80"
            style={{
              background:
                "repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 8px, var(--ink) 8px 11px, transparent 11px 13px)",
            }}
          />
        </span>
      </button>
    </div>
  );
}
