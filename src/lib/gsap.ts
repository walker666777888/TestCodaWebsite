"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1 });
  // fewer redundant enter/leave callbacks while a fast scroll skips past many triggers
  ScrollTrigger.config({ limitCallbacks: true });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Resolves once the loader has finished (or immediately if it already has). */
export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (document.documentElement.dataset.ready === "true") {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("coda:ready", handler, { once: true });
  return () => window.removeEventListener("coda:ready", handler);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
