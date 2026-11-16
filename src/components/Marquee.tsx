"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { marquee } from "@/lib/site";

const dots = ["var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)", "var(--l5)", "var(--l6)"];

function Row({ words, dark }: { words: string[]; dark?: boolean }) {
  // three copies so the loop never shows a gap on ultra-wide screens
  const items = [...words, ...words, ...words];
  return (
    <div className="marquee-track flex w-max items-center will-change-transform [backface-visibility:hidden]">
      {items.map((w, i) => (
        <span key={i} className="flex items-center" aria-hidden={i >= words.length}>
          <span className="whitespace-nowrap px-[0.45em] font-display text-[clamp(2.2rem,6vw,5.2rem)] font-bold leading-[1.15] tracking-[-0.03em] [font-stretch:90%]">
            {w}
          </span>
          <span
            className="size-[0.34em] shrink-0 rounded-full border-[0.09em] border-current text-[clamp(2.2rem,6vw,5.2rem)]"
            style={{ background: dark ? "transparent" : dots[i % dots.length] }}
          />
        </span>
      ))}
    </div>
  );
}

/** Two crossing bands; speed follows the scroll velocity, direction follows the scroll direction. */
export function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tracks = gsap.utils.toArray<HTMLElement>(".marquee-track", root.current);
      const state = tracks.map((el, i) => ({
        el,
        x: 0,
        dir: i === 0 ? -1 : 1,
        width: el.scrollWidth / 3,
        setX: gsap.quickSetter(el, "x", "px"),
      }));
      let boost = 0;
      let flip = 1;
      let active = false;

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (active = self.isActive),
        onUpdate: (self) => {
          const v = self.getVelocity();
          flip = v < 0 ? -1 : 1;
          boost = Math.min(Math.abs(v) / 120, 14);
        },
      });

      const onResize = () => state.forEach((s) => (s.width = s.el.scrollWidth / 3));
      window.addEventListener("resize", onResize);

      const tick = (_t: number, dt: number) => {
        if (!active) return;
        boost *= 0.92;
        const speed = (0.9 + boost) * (dt / 16.67);
        state.forEach((s) => {
          s.x += s.dir * flip * speed;
          s.x = gsap.utils.wrap(-s.width, 0, s.x);
          s.setX(s.x);
        });
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", onResize);
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="What we do" className="relative overflow-hidden py-[clamp(4rem,9vw,8rem)]">
      <p className="sr-only">{marquee.join(", ")}</p>
      <div className="relative -mx-[5%] -rotate-[3deg] transform-gpu bg-l3 py-[0.35em] text-white">
        <Row words={marquee} dark />
      </div>
      <div className="relative -mx-[5%] -mt-[0.2em] rotate-[2deg] transform-gpu bg-l5 py-[0.35em] text-[#0c1120]">
        <Row words={[...marquee].reverse()} dark />
      </div>
    </section>
  );
}
