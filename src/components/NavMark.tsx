"use client";

import { useEffect, useRef } from "react";
import { CodaMark } from "./CodaMark";

/**
 * The navbar logo: the animated CODA mark. It plays once when the site is revealed (after the loader, or at
 * once on pages without one) and again when you point at it. The animation is CSS on a ~40px SVG
 * (stroke-dashoffset and the dot's transform), so it costs next to nothing and never loops.
 */
export function NavMark({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const play = () => {
      el.classList.remove("cm-play");
      void el.getBoundingClientRect(); // restart the CSS animation
      el.classList.add("cm-play");
    };
    if (document.documentElement.dataset.ready === "true") play();
    else window.addEventListener("coda:ready", play, { once: true });
    // replay on hover, only where there is a real pointer, and not while a play is still running
    const hover = window.matchMedia("(hover: hover)").matches;
    let busy = false;
    const onEnter = () => {
      if (busy) return;
      busy = true;
      play();
      window.setTimeout(() => (busy = false), 1600);
    };
    if (hover) el.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("coda:ready", play);
      el.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return (
    <span ref={wrap} className={`nav-mark inline-flex ${className}`}>
      <CodaMark className="h-full w-auto" />
    </span>
  );
}
