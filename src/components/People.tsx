"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Hand, RotateCcw } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, people, type Person } from "@/lib/site";

function Pass({ person, hover }: { person: Person; hover: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const intent = useRef<number | null>(null);
  const later = (fn: () => void, ms: number) => {
    if (intent.current) window.clearTimeout(intent.current);
    intent.current = window.setTimeout(fn, ms);
  };
  useEffect(() => () => { if (intent.current) window.clearTimeout(intent.current); }, []);
  const reduce = useReducedMotion();
  const line = lines.find((l) => l.id === person.line)!;
  const onLine = line.onColor === "light" ? "#ffffff" : "#0c1120";

  return (
    <li className="relative w-[min(78vw,19rem)] shrink-0 snap-center md:w-[17.5rem] lg:w-[18.5rem]">
      <button
        type="button"
        onClick={() => !hover && setFlipped((f) => !f)}
        // on a mouse the pass flips as you rest on it and flips back as you leave; touch taps instead
        onPointerEnter={(e) => hover && e.pointerType === "mouse" && later(() => setFlipped(true), 40)}
        onPointerLeave={(e) => hover && e.pointerType === "mouse" && later(() => setFlipped(false), 30)}
        onPointerMove={(e) => {
          // the foil follows the pointer
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
          e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
        }}
        aria-pressed={flipped}
        aria-label={`${person.name ? `${person.name}, ` : ""}${person.role}. ${flipped ? "Showing details. Press to see the front." : "Press to see more."}`}
        className="group block w-full text-left [perspective:1200px]"
      >
        <motion.div
          className="relative aspect-[5/7] w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          // quick but even: eases in, glides, and stops dead on 180 with no overshoot or wobble
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.45, 0, 0.15, 1] }}
          style={{ willChange: "transform" }}
        >
          {/* front: the photo fills the pass; a fade of their line colour carries the name */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[1.5rem] bg-[#0c1120] shadow-[0_28px_60px_-22px_rgb(0_0_0/0.6)] [backface-visibility:hidden]"
            style={{ color: onLine }}
          >
            {person.photo ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={person.photo}
                  alt={`${person.name}, ${person.role} at CODA`}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </>
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-display text-[6rem] font-extrabold tracking-[-0.05em] [font-stretch:85%]"
                style={{ background: `var(--${line.id})` }}
              >
                {person.initials}
              </span>
            )}

            {/* the fade */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[55%]"
              style={{
                background: `linear-gradient(to top, var(--${line.id}) 0%, var(--${line.id}) 22%, color-mix(in oklab, var(--${line.id}) 55%, transparent) 55%, transparent 100%)`,
              }}
            />

            {/* frosted chips */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between">
              <span className="rounded-full bg-black/45 px-2.5 py-1 font-mono text-[0.6rem] font-bold tracking-[0.18em] text-white">
                CODA · CITIZEN
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 px-5 pb-5">
              {person.name ? (
                <>
                  <p className="font-display text-[1.8rem] font-extrabold leading-[1] tracking-[-0.03em]">{person.name}</p>
                  <p className="mt-2.5 text-[0.92rem] font-semibold opacity-90">{person.role}</p>
                </>
              ) : (
                <p className="font-display text-[1.8rem] font-extrabold leading-[1] tracking-[-0.03em]">{person.role}</p>
              )}
            </div>

            {/* a soft foil that follows the pointer */}
            <span aria-hidden="true" className={`pass-holo pointer-events-none absolute inset-0 transition-opacity duration-300 ${flipped ? "opacity-0" : "opacity-0 group-hover:opacity-70"}`} />
          </div>

          {/* back: the whole pass in the person's line colour, their topic big, and a frosted footer with who they are */}
          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.5rem] p-6 shadow-[0_28px_60px_-22px_rgb(0_0_0/0.6)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{ background: `var(--${line.id})`, color: onLine }}
          >
            {/* light from the top corner */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgb(255_255_255/0.3),transparent_60%)]" />

            <p className="relative mt-1 font-display text-[1.75rem] font-extrabold leading-[1.04] tracking-[-0.03em]">{person.askAbout}</p>
            <p className="relative mt-4 text-[1rem] leading-snug opacity-90">
              <span aria-hidden="true" className="mr-0.5 font-display text-[1.3em] leading-none">&ldquo;</span>
              {person.note}
            </p>

            {/* who they are, and the way back to the front */}
            <div className="relative mt-auto flex items-center justify-between gap-3 rounded-full bg-[color-mix(in_oklab,currentColor_12%,transparent)] p-2">
              <span className="flex min-w-0 items-center gap-2">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-[#0c1120]" style={{ boxShadow: `0 0 0 2px ${onLine}` }}>
                  {person.photo ? (
                    // a small copy of the portrait: the flipped face is painted as a 3D layer, which downscales a large photo
                    // to this size badly and looks pixelated
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={person.photo.replace("/team/", "/team/thumb/")} alt="" className="h-full w-full object-cover" loading="lazy" draggable={false} />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color: `var(--${line.id})` }}>
                      {person.initials}
                    </span>
                  )}
                </span>
                <span className="min-w-0 leading-tight">
                  {person.name && <span className="block truncate text-[0.85rem] font-bold leading-tight">{person.name}</span>}
                  <span className="mt-0.5 block truncate text-[0.7rem] leading-snug tracking-tight opacity-80">{person.role}</span>
                </span>
              </span>
              {/* a compact round flip control, so names and roles get the room */}
              <span
                aria-hidden="true"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full"
                style={{ background: onLine, color: `var(--${line.id})` }}
              >
                <RotateCcw className="size-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-180" strokeWidth={2.6} />
              </span>
            </div>
          </div>
        </motion.div>
      </button>
    </li>
  );
}

export function People() {
  const title = useRef<HTMLHeadingElement>(null);
  const [hover, setHover] = useState(false);

  // the heading is a crowd: letters arrive from below in random order, each wearing a line colour
  // before settling, and a stadium wave follows the pointer across them
  useGSAP(
    () => {
      const el = title.current;
      if (!el || prefersReducedMotion()) return;
      const ids = lines.map((l) => l.id);
      const split = SplitText.create(el, {
        type: "lines,words,chars",
        mask: "lines",
        linesClass: "pt-line",
        charsClass: "pt-char",
        autoSplit: true,
        onSplit: (self) => {
          const chars = self.chars as HTMLElement[];
          chars.forEach((c, i) => c.style.setProperty("--cc", `var(--${ids[i % ids.length]})`));
          return gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } })
            .from(chars, {
              yPercent: 130,
              rotate: () => gsap.utils.random(-28, 28),
              duration: 0.75,
              ease: "back.out(2.4)",
              stagger: { each: 0.025, from: "random" },
            })
            .fromTo(chars, { "--k": 0 }, { "--k": 1, duration: 0.6, ease: "power1.inOut", stagger: { each: 0.02, from: "random" } }, 0.55);
        },
      });

      // the wave: letters near the pointer jump and lean towards it
      if (!window.matchMedia("(pointer: fine)").matches) return () => split.revert();
      let centres: { el: HTMLElement; x: number; y: number; toY: gsap.QuickToFunc; toR: gsap.QuickToFunc }[] = [];
      const measure = () => {
        centres = (split.chars as HTMLElement[]).map((c) => {
          const r = c.getBoundingClientRect();
          return {
            el: c,
            x: r.left + r.width / 2,
            y: r.top + r.height / 2,
            toY: gsap.quickTo(c, "y", { duration: 0.45, ease: "power3.out" }),
            toR: gsap.quickTo(c, "rotate", { duration: 0.45, ease: "power3.out" }),
          };
        });
      };
      const onEnter = () => measure();
      const onMove = (e: PointerEvent) => {
        if (!centres.length) measure();
        const lift = el.getBoundingClientRect().height * 0.11;
        centres.forEach((c) => {
          const dx = e.clientX - c.x;
          const d = Math.hypot(dx, (e.clientY - c.y) * 0.6);
          const k = Math.max(0, 1 - d / 210);
          c.toY(-lift * k * k);
          c.toR(Math.max(-12, Math.min(12, dx * -0.06)) * k);
        });
      };
      const onLeave = () => centres.forEach((c) => (c.toY(0), c.toR(0)));
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        split.revert();
      };
    },
    { scope: title },
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const set = () => setHover(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <section id="people" aria-labelledby="people-title" className="relative isolate overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-ground">
      <div className="gutter flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 ref={title} id="people-title" className="people-title max-w-[12ch] font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
          The citizens behind the network<span className="text-l2">.</span>
        </h2>
        <div className="max-w-[34ch]">
          <p className="text-lg leading-relaxed opacity-80">
            Real people at every station. You work directly with the founders and makers who build your system.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm font-medium opacity-70">
            <Hand className="size-4" aria-hidden="true" />
            {hover ? "Rest on a pass to flip it." : "Swipe through. Tap a pass to flip it."}
          </p>
        </div>
      </div>

      <div className="relative mt-14 md:mt-20 md:px-[clamp(1rem,4vw,3.5rem)] md:py-8">
        {/* on phones the passes scroll sideways, and a scroll row clips whatever hangs outside it: below, the cards'
            soft shadows, and above, the top of a pass as it turns toward you mid-flip. So it gets room on both sides
            (pulled back with negative margins so the section spacing stays the same) */}
        <ul className="gutter -mb-16 -mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-20 pt-10 [scrollbar-width:none] md:mx-auto md:mb-0 md:mt-0 md:max-w-[62rem] md:flex-wrap md:justify-center md:gap-x-6 md:gap-y-16 md:overflow-visible md:px-0 md:pb-0 md:pt-0">
          {people.map((p) => (
            <Pass key={p.role} person={p} hover={hover} />
          ))}
        </ul>
      </div>
    </section>
  );
}
