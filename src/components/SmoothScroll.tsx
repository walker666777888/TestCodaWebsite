"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion, watchLayout } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** px left above the footer's first line when a link scrolls to it: clears the floating navbar with room to breathe */
const FOOTER_CLEAR = 120;

/** Lenis drives the scroll on desktop; touch devices keep native scrolling (fastest there). */
export function SmoothScroll() {
  // every pinned section measures itself again whenever fonts, photos or re-split text change the page's height
  useEffect(() => watchLayout(), []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    // Touchpads on Linux Chrome send large pixel deltas, so a two-finger swipe (native or smoothed) travels much
    // further than the same gesture elsewhere. A gesture that looks like a touchpad (fine or fractional pixel deltas,
    // sideways movement, or a dense stream of events) has its distance scaled down; the classification is held for
    // the whole swipe so it never changes speed mid-gesture. A mouse wheel's notches keep their full distance.
    const PAD_SPEED = 0.5;
    let padUntil = 0;
    let lastWheel = 0;
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      syncTouch: false,
      virtualScroll: (data) => {
        const e = data.event;
        if (!(e instanceof WheelEvent)) return true;
        const now = performance.now();
        const gap = now - lastWheel;
        lastWheel = now;
        const pad =
          e.deltaMode === 0 && (Math.abs(e.deltaY) < 50 || !Number.isInteger(e.deltaY) || e.deltaX !== 0 || gap < 20);
        if (pad || now < padUntil) {
          padUntil = now + 200;
          data.deltaX *= PAD_SPEED;
          data.deltaY *= PAD_SPEED;
        }
        return true;
      },
    });
    window.__lenis = lenis;
    if (document.documentElement.dataset.ready !== "true") lenis.stop();

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // anchor links glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hasAttribute("data-open-contact")) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      // the footer has no padding of its own above its first line, so stop short of it to clear the navbar
      lenis.scrollTo(el as HTMLElement, { offset: id === "#footer" ? -FOOTER_CLEAR : 0, duration: 1.4 });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // coming back to the home page (browser Back, or a link from a case study) returns to where the visitor was.
  // The browser's own restore fires before the pinned sections have added their spacing, so it lands in the wrong
  // section; instead the position is saved on the way out and re-applied once the page has laid itself out.
  useEffect(() => {
    if (location.pathname !== "/") return;
    const KEY = "coda-home-y";
    try {
      history.scrollRestoration = "manual";
    } catch {}
    const save = () => {
      try {
        sessionStorage.setItem(KEY, String(Math.round(window.scrollY)));
      } catch {}
    };
    window.addEventListener("pagehide", save);

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let y = 0;
    try {
      y = Number(sessionStorage.getItem(KEY)) || 0;
    } catch {}
    const timers: number[] = [];
    // a link like /#work has the same problem: the browser jumps to the section before the pinned sections above it
    // have added their spacing, and lands in the wrong place. Find the section again once the page has settled.
    const hash = location.hash.length > 1 ? location.hash : "";
    const toHash = nav?.type !== "back_forward" && !!hash;
    if ((nav?.type === "back_forward" && y > 0) || toHash) {
      const go = () => {
        ScrollTrigger.refresh();
        let to = y;
        if (toHash) {
          const el = document.querySelector<HTMLElement>(hash);
          if (!el) return;
          to = Math.round(el.getBoundingClientRect().top + window.scrollY - (hash === "#footer" ? FOOTER_CLEAR : 0));
        }
        if (window.__lenis) window.__lenis.scrollTo(to, { immediate: true, force: true });
        else window.scrollTo(0, to);
      };
      timers.push(window.setTimeout(go, 120), window.setTimeout(go, 700), window.setTimeout(go, 1600));
      // the moment the visitor scrolls themselves, stop putting them back
      const yield_ = () => timers.forEach((t) => window.clearTimeout(t));
      for (const ev of ["wheel", "touchstart", "keydown"]) window.addEventListener(ev, yield_, { once: true, passive: true });
    }

    return () => {
      window.removeEventListener("pagehide", save);
      timers.forEach((t) => window.clearTimeout(t));
      try {
        history.scrollRestoration = "auto";
      } catch {}
    };
  }, []);

  return null;
}
