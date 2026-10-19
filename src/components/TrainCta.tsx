"use client";

import { ArrowRight } from "lucide-react";
import { lines } from "@/lib/site";
import { openContact } from "./ContactModal";

const TRACK = `linear-gradient(90deg, ${lines.map((l, i) => `var(--${l.id}) ${(i / lines.length) * 100}% ${((i + 1) / lines.length) * 100}%`).join(", ")})`;

/**
 * A departing train: a track runs to the "Start a project" station. Hover and the train races
 * along the track, lighting it in all six line colours; click and you're aboard (the form opens).
 */
export function TrainCta() {
  return (
    <div className="flex items-center py-6 lg:py-14">
      <button
        type="button"
        onClick={openContact}
        aria-label="Start a project: open the project form"
        className="group relative w-full text-left"
      >
        {/* the track */}
        <span className="relative block h-12">
          <span aria-hidden="true" className="absolute inset-x-3 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-rule-strong" />
          {/* the lit track, filling behind the train */}
          <span
            aria-hidden="true"
            className="absolute inset-x-3 top-1/2 h-1.5 origin-left -translate-y-1/2 scale-x-0 rounded-full transition-transform duration-[900ms] ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            style={{ background: TRACK }}
          />
          {/* departure station */}
          <span aria-hidden="true" className="absolute left-0 top-1/2 size-6 -translate-y-1/2 rounded-full border-[5px] border-ink bg-ground" />
          {/* arrival station */}
          <span aria-hidden="true" className="absolute right-0 top-1/2 size-9 -translate-y-1/2 rounded-full border-[6px] border-ink bg-signal transition-transform duration-500 group-hover:scale-110" />
          {/* the train: waits at the start, races to the station on hover */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-1/2 flex h-7 w-20 -translate-y-1/2 items-center justify-center gap-1.5 rounded-full border-[3px] border-ink bg-signal shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)] transition-[left] duration-[900ms] ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:left-[calc(100%-7rem)] group-focus-visible:left-[calc(100%-7rem)]"
          >
            <span className="size-2 rounded-full bg-ink" />
            <span className="size-2 rounded-full bg-ink" />
            <span className="size-2 rounded-full bg-ink" />
          </span>
        </span>

        {/* the destination board */}
        <span className="mt-6 flex items-end justify-between gap-6">
          <span className="font-mono text-xs tracking-[0.18em] text-ink-3">
            NEXT STOP
            <span className="mt-1 block text-ink-2">Your launch</span>
          </span>
          <span className="flex items-center gap-3 text-right font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.015em] [font-stretch:85%]">
            Start a project
            <ArrowRight className="size-[0.75em] shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2.6} />
          </span>
        </span>
      </button>
    </div>
  );
}
