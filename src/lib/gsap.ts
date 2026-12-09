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

/**
 * Pinned sections measure the page when they are created. On a first visit fonts and photos land later and change
 * the page's height, which leaves pins further down measuring a page that no longer exists: they start in the wrong
 * place and slide over their neighbours. Any change that moves the layout asks for one re-measure, batched.
 */
let refreshTimer = 0;
export function requestRefresh(delay = 120) {
  if (typeof window === "undefined") return;
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), delay);
}

/** Re-measures whenever the document's real height changes (fonts, late images, re-split text). Call once. */
export function watchLayout() {
  if (typeof window === "undefined") return () => {};
  document.fonts?.ready.then(() => requestRefresh(0));
  const onLoad = () => requestRefresh(0);
  if (document.readyState !== "complete") window.addEventListener("load", onLoad, { once: true });

  // pin spacers change the height during a refresh itself; only a settled height that differs from the last one counts
  let last = document.body.offsetHeight;
  let refreshing = false;
  const ro = new ResizeObserver(() => {
    if (refreshing) return;
    const h = document.body.offsetHeight;
    if (Math.abs(h - last) < 2) return;
    last = h;
    requestRefresh();
  });
  ro.observe(document.body);
  const onInit = () => (refreshing = true);
  const onRefresh = () => {
    refreshing = false;
    last = document.body.offsetHeight;
  };
  ScrollTrigger.addEventListener("refreshInit", onInit);
  ScrollTrigger.addEventListener("refresh", onRefresh);

  return () => {
    ro.disconnect();
    window.removeEventListener("load", onLoad);
    ScrollTrigger.removeEventListener("refreshInit", onInit);
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    window.clearTimeout(refreshTimer);
  };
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
