"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { openContact } from "./ContactModal";

/**
 * A boarding pass for the build: tilted at rest, it straightens on hover and scissors wait on the perforation;
 * press it and they cut down it, the stub tears off, and the project form opens.
 */
export function TicketCta() {
  const stub = useRef<HTMLSpanElement>(null);
  const perf = useRef<HTMLSpanElement>(null);
  const cut = useRef<HTMLSpanElement>(null);
  const scissors = useRef<HTMLSpanElement>(null);
  const blades = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);

  const tear = () => {
    if (busy.current) return;
    if (prefersReducedMotion() || !stub.current || !perf.current || !cut.current || !scissors.current || !blades.current) return openContact();
    busy.current = true;
    const run = perf.current.offsetHeight;
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      // the scissors snip down the perforation, inking the cut behind them
      .set(scissors.current, { opacity: 1 })
      .call(() => scissors.current?.classList.add("is-cutting"))
      .fromTo(scissors.current, { y: 0 }, { y: run, duration: 0.6, ease: "power1.inOut" }, 0.05)
      .fromTo(cut.current, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power1.inOut" }, 0.05)
      .to(scissors.current, { opacity: 0, duration: 0.15 })
      .call(() => scissors.current?.classList.remove("is-cutting"))
      // then the stub drops away and the form opens
      .to(stub.current, { x: 60, y: 20, rotate: 22, opacity: 0, duration: 0.45, ease: "power2.in" })
      .call(openContact)
      .set([stub.current, cut.current, scissors.current], { clearProps: "all" }, "+=0.6");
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

          <span className="mt-5 block font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-[1] tracking-[-0.015em] [font-stretch:85%]">Board the build.</span>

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

          {/* the action, drawn as the same button the navbar uses so there is no doubt it can be pressed */}
          <span className="mt-6 inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-ink pl-6 pr-1.5 text-base font-semibold text-ground shadow-[0_10px_22px_-12px_rgb(0_0_0/0.55)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.03] group-active:scale-[0.97]">
            Start a project
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-signal text-signal-ink transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-45">
              <ArrowRight className="size-4" strokeWidth={2.4} />
            </span>
          </span>
        </span>

        {/* perforation, with the two half-moon notches cut from the ticket edge */}
        <span ref={perf} aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-rule-strong">
          <span className="absolute -left-3 -top-3 size-6 rounded-full bg-ground" />
          <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-ground" />
          {/* the cut: drawn along the perforation in the six line colours as the scissors pass */}
          <span
            ref={cut}
            className="absolute -left-[3px] inset-y-0 w-1 origin-top scale-y-0 rounded-full"
            style={{ background: `linear-gradient(to bottom, ${lines.map((l, i) => `var(--${l.id}) ${(i / lines.length) * 100}% ${((i + 1) / lines.length) * 100}%`).join(", ")})` }}
          />
          {/* scissors wait at the top of the perforation while the ticket is hovered, then run down it on click */}
          <span ref={scissors} className="pointer-events-none absolute -left-[0.8rem] -top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span ref={blades} className="block origin-center rotate-90 text-ink transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5">
              {/* two blades on one pivot, so they can snip */}
              <svg viewBox="0 0 24 24" className="size-[1.4rem]" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <g className="scissor-blade scissor-blade-a">
                  <circle cx="6" cy="6" r="3" />
                  <path d="M8.12 8.12 20 20" />
                </g>
                <g className="scissor-blade scissor-blade-b">
                  <circle cx="6" cy="18" r="3" />
                  <path d="M20 4 8.12 15.88" />
                </g>
              </svg>
            </span>
          </span>
        </span>

        {/* the stub: peels on hover, tears off on click */}
        <span
          ref={stub}
          className="relative flex w-[5.75rem] shrink-0 origin-left flex-col items-center justify-between rounded-r-[1.5rem] bg-card px-2 py-6 sm:px-3 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:w-[8.5rem]"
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
