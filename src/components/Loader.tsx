"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { CodaMark } from "./CodaMark";

function markReady() {
  if (document.documentElement.dataset.ready === "true") return;
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event("coda:ready"));
}

// six hard colour stops for the progress bar: one segment per line
const BAR = `linear-gradient(90deg, ${lines.map((l, i) => `var(--${l.id}) ${(i / lines.length) * 100}% ${((i + 1) / lines.length) * 100}%`).join(", ")})`;

/**
 * Loader: the animated CODA mark. The six lines coil into the C (innermost first) while the count fills,
 * the full stop pops in with a ripple, the rings sway once as the count lands; then the full stop opens
 * into a circle that floods the screen, and the whole curtain lifts to reveal the site.
 * Only stroke-dashoffset on six short arcs plus transform and opacity: cheap even without a GPU.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      // React may mount this twice in development: only the live run is allowed to act
      let cancelled = false;
      let safety = 0;

      const finish = () => {
        if (cancelled) return;
        window.__lenis?.start();
        markReady();
        setDone(true);
      };

      // the opening plays on arrival and on a reload; coming back from a case study goes straight to the site
      try {
        const reloaded = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload";
        if (sessionStorage.getItem("coda-booted") === "1" && !reloaded) {
          finish();
          return () => {
            cancelled = true;
          };
        }
      } catch {}

      if (prefersReducedMotion()) {
        gsap.set(q(".ld-stage"), { opacity: 1 });
        gsap.to(el, { opacity: 0, duration: 0.4, delay: 0.4, onComplete: finish });
        return () => {
          cancelled = true;
        };
      }

      window.__lenis?.stop();
      let seen = false;
      try {
        seen = sessionStorage.getItem("coda-booted") === "1";
      } catch {}

      const arcs = el.querySelectorAll<SVGPathElement>(".cm-arc");
      const dot = el.querySelector<SVGCircleElement>(".cm-dot")!;
      const ripple = el.querySelector<SVGCircleElement>(".cm-ripple")!;
      const iris = q(".ld-iris")[0] as HTMLElement;
      const count = q(".ld-count")[0] as HTMLElement;

      // arcs start undrawn (pathLength is 1), the dot unseen
      gsap.set(arcs, { strokeDasharray: "1 2", strokeDashoffset: 1, opacity: 0, svgOrigin: "526 512" });
      gsap.set([dot, ripple], { transformOrigin: "50% 50%", scale: 0 });
      gsap.set(q(".ld-bar"), { scaleX: 0 });
      gsap.set(q(".ld-meta"), { opacity: 0, y: 12 });

      const progress = { v: 0 };
      let shown = -1;
      const setCount = () => {
        const v = Math.round(progress.v);
        if (v === shown) return;
        shown = v;
        count.textContent = String(v).padStart(3, "0");
      };

      const tl = gsap.timeline({ paused: true });
      const LOAD = 2.2;
      // the DOM lists the arcs outermost first; the logo draws the innermost first
      const inner = [...arcs].reverse();

      // the stage appears only now, after fonts (and a 3D hero) are ready: no swaps, no stalls on screen
      tl.to(q(".ld-stage"), { opacity: 1, duration: 0.3, ease: "power2.out" }, 0)
        // the six lines coil into the C, innermost first (the logo's own timing)
        .to(inner, { opacity: 1, duration: 0.01, stagger: 0.09 }, 0.1)
        .to(inner, { strokeDashoffset: 0, duration: 1, ease: "power3.out", stagger: 0.09 }, 0.1)
        // the full stop pops in, with one ripple
        .to(dot, { scale: 1, duration: 0.55, ease: "back.out(2.2)" }, 1.35)
        .fromTo(ripple, { scale: 1, opacity: 0.55 }, { scale: 3.7, opacity: 0, duration: 0.8, ease: "power3.out", immediateRender: false }, 1.4)
        .to(q(".ld-meta"), { opacity: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.06 }, 0.35)
        // the count and the six-line bar fill together
        .to(progress, { v: 100, duration: LOAD, ease: "power1.inOut", onUpdate: setCount }, 0.35)
        .to(q(".ld-bar"), { scaleX: 1, duration: LOAD, ease: "power1.inOut" }, 0.35);

      // arrival: the rings sway once, in a ripple, and settle
      const arrive = 0.35 + LOAD;
      tl.to(inner, { rotation: 11, duration: 0.4, ease: "sine.inOut", stagger: 0.07 }, arrive - 0.35)
        .to(inner, { rotation: 0, duration: 0.45, ease: "sine.inOut", stagger: 0.07 }, arrive + 0.05)
        .to(q(".ld-meta"), { opacity: 0, duration: 0.3 }, arrive + 0.3);

      // the full stop opens into a circle that floods the screen...
      const irisAt = arrive + 0.75;
      tl.call(
        () => {
          const r = dot.getBoundingClientRect();
          const x = r.left + r.width / 2;
          const y = r.top + r.height / 2;
          const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
          gsap.set(iris, { clipPath: `circle(${r.width / 2}px at ${x}px ${y}px)`, visibility: "visible" });
          gsap.set(dot, { opacity: 0 });
          gsap.to(iris, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: 0.85, ease: "expo.inOut" });
        },
        undefined,
        irisAt,
      )
        // ...then the whole curtain lifts away; the hero starts as it clears
        .to(el, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, irisAt + 0.95)
        .call(
          () => {
            if (cancelled) return;
            window.__lenis?.start();
            markReady();
          },
          undefined,
          irisAt + 1.3,
        )
        .call(finish, undefined, irisAt + 1.85);

      if (seen) tl.timeScale(1.6);

      // wait behind a still, dark screen for fonts and, when the hero is 3D, for its scene to be built
      const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
      const hero3d = [...document.querySelectorAll<HTMLElement>("[data-hero-3d]")].some((e) => e.offsetWidth > 0);
      const heroBuilt =
        !hero3d || (window as Window & { __heroBuilt?: boolean }).__heroBuilt
          ? Promise.resolve()
          : new Promise((r) => window.addEventListener("coda:hero-built", r, { once: true }));

      Promise.race([Promise.all([fontsReady, heroBuilt]), new Promise((r) => setTimeout(r, 3000))]).then(() => {
        if (cancelled) return;
        try {
          sessionStorage.setItem("coda-booted", "1");
        } catch {}
        tl.play();
        // safety net: whatever happens, the loader never stays up
        safety = window.setTimeout(() => {
          if (cancelled) return;
          gsap.to(el, { opacity: 0, duration: 0.4, onComplete: finish });
        }, (tl.duration() / tl.timeScale() + 2) * 1000);
      });

      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        tl.kill();
        gsap.killTweensOf(iris);
      };
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} role="status" aria-label="Loading CODA" className="fixed inset-0 z-[100] bg-[#090c17] text-[#eef1f7] will-change-transform">
      <div className="ld-stage flex h-full flex-col opacity-[0.001] will-change-[opacity]" aria-hidden="true">
        {/* the mark */}
        <div className="flex flex-1 items-center justify-center">
          <CodaMark className="h-[clamp(10rem,40vw,23rem)] w-auto translate-x-[4%]" />
        </div>

        {/* footer: who, and how far */}
        <div className="gutter pb-7 sm:pb-9">
          <div className="flex items-end justify-between gap-6">
            <p className="ld-meta text-sm text-white/60 sm:text-base">Citizen Of Digital Age</p>
            <p className="ld-meta font-mono text-sm tabular text-white/80 sm:text-base">
              <span className="ld-count">000</span>
              <span className="text-white/40"> / 100</span>
            </p>
          </div>
          <div className="ld-meta mt-4 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div className="ld-bar h-full w-full origin-left will-change-transform" style={{ background: BAR }} />
          </div>
        </div>
      </div>

      {/* the full stop, opened up to fill the screen */}
      <div className="ld-iris invisible absolute inset-0 bg-l2" aria-hidden="true" />
    </div>
  );
}
