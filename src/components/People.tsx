"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Hand, RotateCcw } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, people, type Person } from "@/lib/site";

// passes stack within the People section's own layer (isolate), so they can never cover the navbar
let topZ = 1;

const tilt = [-3, 2, -1.5, 2.5, -2, 1.5];
const lift = [0, 0.75, -0.5, 0.5, 0.75, -0.25];

function Pass({ person, index, draggable, bounds }: { person: Person; index: number; draggable: boolean; bounds: React.RefObject<HTMLDivElement | null> }) {
  const [flipped, setFlipped] = useState(false);
  const [z, setZ] = useState(0);
  const dragged = useRef(false);
  const reduce = useReducedMotion();
  const line = lines.find((l) => l.id === person.line)!;
  const onLine = line.onColor === "light" ? "#ffffff" : "#0c1120";

  return (
    <motion.li
      className="relative w-[min(78vw,19rem)] shrink-0 snap-center md:w-[17.5rem] lg:w-[18.5rem]"
      style={{ zIndex: z, rotate: draggable && !reduce ? tilt[index] : 0, marginTop: draggable ? `${lift[index]}rem` : 0 }}
      drag={draggable}
      dragConstraints={bounds}
      dragElastic={0.35}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 320, bounceDamping: 16 }}
      whileDrag={{ scale: 1.08, rotate: 0, cursor: "grabbing" }}
      // hover lifts and straightens the pass rather than scaling it: a scaled 3D card gets stretched
      // from its normal-size picture and goes soft, a lift keeps the photo and name sharp
      whileHover={draggable && !reduce ? { y: -10, rotate: 0 } : undefined}
      onDragStart={() => {
        dragged.current = true;
        setZ(++topZ); // the last pass touched sits on top, but only within this section
      }}
      onDragEnd={() => setTimeout(() => (dragged.current = false), 60)}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <button
        type="button"
        onClick={() => !dragged.current && setFlipped((f) => !f)}
        onPointerMove={(e) => {
          // the foil follows the pointer
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
          e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
        }}
        data-cursor={draggable ? "Flip" : undefined}
        aria-pressed={flipped}
        aria-label={`${person.name ? `${person.name}, ` : ""}${person.role}. ${flipped ? "Showing details. Press to see the front." : "Press to see more."}`}
        className={`group block w-full text-left [perspective:1200px] ${draggable ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <motion.div
          className="relative aspect-[5/7] w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 20 }}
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
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-[transform,filter] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.05] group-hover:grayscale-0"
                />
                {/* a wash of their line colour that lifts on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
                  style={{ background: `var(--${line.id})` }}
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
              <span className="rounded-full bg-black/30 px-2.5 py-1 font-mono text-[0.6rem] font-bold tracking-[0.18em] text-white backdrop-blur-md">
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
            <span aria-hidden="true" className="pass-holo pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-70" />
          </div>

          {/* back: the whole pass in the person's line colour, their topic big, and a frosted footer with who they are */}
          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.5rem] p-6 shadow-[0_28px_60px_-22px_rgb(0_0_0/0.6)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{ background: `var(--${line.id})`, color: onLine }}
          >
            {/* light from the top corner */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgb(255_255_255/0.3),transparent_60%)]" />

            <span className="relative font-mono text-[0.64rem] font-bold uppercase tracking-[0.22em] opacity-80">Ask me about</span>

            <p className="relative mt-5 font-display text-[1.75rem] font-extrabold leading-[1.04] tracking-[-0.03em]">{person.askAbout}</p>
            <p className="relative mt-4 text-[0.95rem] leading-snug opacity-85">
              <span aria-hidden="true" className="mr-0.5 font-display text-[1.3em] leading-none">&ldquo;</span>
              {person.note}
            </p>

            {/* who they are, and the way back to the front */}
            <div className="relative mt-auto flex items-center justify-between gap-3 rounded-2xl bg-[color-mix(in_oklab,currentColor_12%,transparent)] p-2.5 pr-3 backdrop-blur-md">
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-[#0c1120]" style={{ boxShadow: `0 0 0 2px ${onLine}` }}>
                  {person.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={person.photo} alt="" className="h-full w-full object-cover" loading="lazy" draggable={false} />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color: `var(--${line.id})` }}>
                      {person.initials}
                    </span>
                  )}
                </span>
                <span className="min-w-0 leading-tight">
                  {person.name && <span className="block text-[0.88rem] font-bold leading-tight">{person.name}</span>}
                  <span className="mt-0.5 block text-[0.74rem] leading-snug opacity-80">{person.role}</span>
                </span>
              </span>
              {/* a compact round flip control, so names and roles get the room */}
              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full"
                style={{ background: onLine, color: `var(--${line.id})` }}
              >
                <RotateCcw className="size-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-180" strokeWidth={2.6} />
              </span>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
}

export function People() {
  const bounds = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [draggable, setDraggable] = useState(false);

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
    const set = () => setDraggable(mq.matches);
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
            {draggable ? "Throw a pass, it springs back. Click one to flip it." : "Swipe through. Tap a pass to flip it."}
          </p>
        </div>
      </div>

      <div ref={bounds} className="relative mt-14 md:mt-20 md:px-[clamp(1rem,4vw,3.5rem)] md:py-8">
        {/* on phones the passes scroll sideways, and a scroll row clips whatever hangs below it, so it gets room
            for the cards' soft shadows (pulled back with a negative margin so the section spacing stays the same) */}
        <ul className="gutter -mb-16 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-20 [scrollbar-width:none] md:mx-auto md:mb-0 md:max-w-[62rem] md:flex-wrap md:justify-center md:gap-x-6 md:gap-y-16 md:overflow-visible md:px-0 md:pb-0">
          {people.map((p, i) => (
            <Pass key={p.role} person={p} index={i} draggable={draggable} bounds={bounds} />
          ))}
        </ul>
      </div>
    </section>
  );
}
