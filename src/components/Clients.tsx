"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { clients, lines, type Client } from "@/lib/site";

const initials = (name: string) =>
  name
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/** how many times the set of pills is laid end to end; one set can be narrower than a wide screen, so the loop needs several */
const COPIES = 4;

function Pill({ c, copy }: { c: Client; copy?: boolean }) {
  const line = lines.find((l) => l.id === c.line)!;
  const ink = line.onColor === "light" ? "#ffffff" : "#0c1120";
  return (
    // the li is bobbed by the wave; the pill inside it springs on hover
    <li aria-hidden={copy || undefined} className="client-bob shrink-0">
      <div className="client-pill flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-5 md:gap-3.5 md:py-2 md:pl-2 md:pr-7 shadow-[0_14px_28px_-16px_rgb(0_0_0/0.45)]" style={{ background: `var(--${line.id})`, color: ink }}>
        {/* the badge grows to fit a logo of any shape; until one is supplied it carries the initials */}
        <span className={`client-badge inline-flex h-10 min-w-10 max-w-[11rem] items-center justify-center overflow-hidden rounded-full bg-white md:h-12 md:min-w-12 ${c.logoFill ? "w-10 p-[6px] md:w-12 md:p-[7px]" : "px-2.5 md:px-3"}`}>
          {c.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.logo} alt="" draggable={false} className={c.logoFill ? "size-full rounded-full object-cover" : "max-h-6 max-w-full object-contain md:max-h-7"} />
          ) : (
            <span aria-hidden="true" className="font-display text-base font-extrabold tracking-[-0.04em]" style={{ color: `var(--${line.id})` }}>
              {initials(c.name)}
            </span>
          )}
        </span>
        <span className="whitespace-nowrap">
          <span className="block font-display text-[1.05rem] font-extrabold md:text-[1.2rem] tracking-[-0.03em] [font-stretch:88%]">{c.name}</span>
        </span>
      </div>
    </li>
  );
}

/** Clients on board, as one line: a ribbon that follows the scroll, bobs like a train on its rails, and springs when you reach for a pill. */
export function Clients() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const rail = q(".clients-rail")[0] as HTMLElement;
      const track = q(".clients-track")[0] as HTMLElement;
      if (prefersReducedMotion()) {
        rail.style.overflowX = "auto"; // no drifting: the ribbon is simply a row to scroll
        return;
      }

      const bobs = q(".client-bob") as HTMLElement[];
      const pills = q(".client-pill") as HTMLElement[];

      // the pills drop onto the rails one after another when the ribbon arrives
      gsap.from(pills, {
        y: -90,
        opacity: 0,
        rotate: () => gsap.utils.random(-12, 12),
        duration: 1.1,
        ease: "bounce.out",
        stagger: 0.07,
        scrollTrigger: { trigger: rail, start: "top 90%", once: true },
      });

      // the drift: steady, quickened by scroll speed, turning with scroll direction, and resting while a pill is hovered
      const setX = gsap.quickSetter(track, "x", "px");
      const setY = bobs.map((el) => gsap.quickSetter(el, "y", "px"));
      const setR = bobs.map((el) => gsap.quickSetter(el, "rotate", "deg"));
      let width = track.scrollWidth / COPIES;
      let x = 0;
      let boost = 0;
      let dir = 1;
      let rest = 1; // 1 = moving, 0 = paused on a pill
      let restTo = 1;
      let active = false;
      // on touch screens the ribbon just drifts: scroll-speed boosts and a wave on every pill make the finger-driven
      // page scroll stutter, and a phone has no hover to rest on
      const lite = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (active = self.isActive),
        onUpdate: (self) => {
          if (lite) return;
          const v = self.getVelocity();
          if (Math.abs(v) > 40) dir = v < 0 ? -1 : 1;
          boost = Math.min(Math.abs(v) / 140, 12);
        },
      });
      const onResize = () => (width = track.scrollWidth / COPIES);
      window.addEventListener("resize", onResize);

      const tick = (time: number, dt: number) => {
        if (!active) return;
        boost *= 0.92;
        rest += (restTo - rest) * 0.12;
        x -= dir * (0.8 + boost) * rest * (dt / 16.67);
        x = gsap.utils.wrap(-width, 0, x);
        setX(x);
        if (lite) return;
        // the wave: every pill rides a sine, a beat behind its neighbour, with a slight lean
        const t = time * 1.6;
        bobs.forEach((_, i) => {
          const ph = t + i * 0.7;
          setY[i](Math.sin(ph) * 7);
          setR[i](Math.sin(ph + 0.8) * 0.9);
        });
      };
      gsap.ticker.add(tick);

      // reaching for a pill: the ribbon rests, the pill springs up
      const cleanups: (() => void)[] = [];
      pills.forEach((pill) => {
        const enter = () => {
          restTo = 0;
          gsap.to(pill, { scale: 1.1, rotate: -2.5, y: -6, duration: 0.7, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
        };
        const leave = () => {
          restTo = 1;
          gsap.to(pill, { scale: 1, rotate: 0, y: 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        };
        pill.addEventListener("pointerenter", enter);
        pill.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          pill.removeEventListener("pointerenter", enter);
          pill.removeEventListener("pointerleave", leave);
        });
      });

      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", onResize);
        st.kill();
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="clients" aria-labelledby="clients-title" className="relative overflow-hidden bg-ground-2 py-[clamp(3.5rem,7vw,6rem)]">
      {/* a band of its own, edged with the six lines, so it reads apart from the section above */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">
        {lines.map((l) => (
          <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
        ))}
      </span>
      <div className="gutter flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
        <h2 id="clients-title" className="font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
          Clients
          <br />
          on board.
        </h2>
        <p className="max-w-[36ch] text-base leading-relaxed text-ink-2 md:text-lg">The companies we have built with, from first brief to launch day.</p>
      </div>

      <div className="clients-rail relative mt-8 overflow-hidden py-6 md:mt-16 md:py-8 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        <ul className="clients-track flex w-max items-center gap-3 pr-3 will-change-transform md:gap-4 md:pr-4">
          {clients.map((c) => (
            <Pill key={c.name} c={c} />
          ))}
          {/* the same pills again so the loop has no seam and no gap, even on a wide screen */}
          {Array.from({ length: COPIES - 1 }, (_, n) =>
            clients.map((c) => <Pill key={`${c.name}-copy${n}`} c={c} copy />),
          )}
        </ul>
      </div>
    </section>
  );
}
