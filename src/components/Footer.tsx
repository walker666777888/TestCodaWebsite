"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, nav, site } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";
import { FooterBackdrop } from "./FooterBackdrop";

const WORD = ["C", "O", "D", "A"];
const letterColors = ["var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)"];
const letterTilt = [-6, 5, -4, 7];

const dotColors = ["var(--l2)", "var(--l1)", "var(--l3)", "var(--l4)", "var(--l5)", "var(--l6)"];

// footer links each take their own line colour on hover
const linkColors = ["var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)", "var(--l6)"];

export function Footer({ base = "" }: { base?: string } = {}) {
  const root = useRef<HTMLElement>(null);
  const [dot, setDot] = useState(0);
  const [rides, setRides] = useState(0);
  const [canThrow, setCanThrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const set = () => setCanThrow(mq.matches && !prefersReducedMotion());
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useGSAP(
    () => {
      const mark = root.current!.querySelector<HTMLElement>(".foot-mark")!;
      // once the letters have risen, nothing clips them, so they can be thrown anywhere
      const unclip = () => (mark.style.clipPath = "none");
      if (prefersReducedMotion()) return unclip();
      gsap.from(root.current!.querySelectorAll(".foot-rise"), {
        yPercent: 125,
        stagger: 0.07,
        duration: 1.3,
        onComplete: unclip,
        scrollTrigger: { trigger: mark, start: "top 90%" },
      });
    },
    { scope: root },
  );

  const changeLine = (e: React.MouseEvent<HTMLButtonElement>) => {
    setDot((d) => (d + 1) % dotColors.length);
    setRides((r) => r + 1);
    if (prefersReducedMotion()) return;
    const btn = e.currentTarget;
    gsap.fromTo(btn, { scale: 0.7 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    const ring = btn.querySelector(".dot-ring");
    gsap.fromTo(ring, { scale: 1, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.7, ease: "expo.out" });
  };

  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={root} id="footer" className="gutter relative isolate mt-[clamp(6rem,12vw,10rem)] overflow-hidden pb-8">
      <FooterBackdrop />
      {/* above the wordmark, whose oversized letter boxes reach up under the last links and would catch their hover */}
      <div className="relative z-10 grid gap-12 pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <p className="max-w-[16ch] font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.02em] [font-stretch:85%]">
          Every line leads back to you.
        </p>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[0.8fr_1fr_1.5fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-ink-3">EXPLORE</p>
            <ul className="mt-4 flex flex-col">
              {nav.map((n, i) => (
                <li key={n.href}>
                  <a
                    href={`${base}${n.href}`}
                    className="group inline-flex min-h-10 items-center gap-2.5 font-medium text-ink-2 transition-colors duration-300 hover:text-[var(--c)]"
                    style={{ ["--c" as string]: linkColors[i % linkColors.length] }}
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 scale-0 rounded-full transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-100"
                      style={{ background: linkColors[i % linkColors.length] }}
                    />
                    <span className="-ml-[1.125rem] transition-transform duration-300 group-hover:translate-x-[1.125rem]">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-ink-3">SERVICES</p>
            <ul className="mt-4 flex flex-col">
              {lines.map((l) => (
                <li key={l.id}>
                  <a
                    href={`/services/${l.slug}`}
                    className="group inline-flex min-h-10 items-center gap-2.5 font-medium text-ink-2 transition-colors duration-300 hover:text-[var(--c)]"
                    style={{ ["--c" as string]: `var(--${l.id})` }}
                  >
                    <span className="h-1 w-3 shrink-0 rounded-full transition-[width] duration-300 group-hover:w-5" style={{ background: `var(--${l.id})` }} aria-hidden="true" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono text-xs tracking-[0.18em] text-ink-3">SAY HELLO</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 block break-words font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-l2 hover:decoration-l2"
            >
              {site.email}
            </a>
            <button
              type="button"
              data-open-contact
              className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-rule-strong px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ground"
            >
              Start a project
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* the wordmark: letters lean toward the pointer; the full stop is a station you can switch lines on */}
      <div className="relative mt-16 select-none">
        <p aria-label="CODA." className="whitespace-nowrap pb-[0.06em] font-display text-[clamp(5.5rem,27vw,27rem)] font-extrabold leading-[0.82] tracking-[-0.04em] [font-stretch:80%]">
          <span className="foot-mark -mb-[0.12em] inline-block pb-[0.12em] [clip-path:inset(-60%_-10%_0_-10%)]" aria-hidden="true">
            {WORD.map((ch, i) => (
              <span key={ch} className="foot-rise relative inline-block">
                {/* grab a letter and throw it: it springs home with a wobble; hover lights it in its line colour */}
                <motion.span
                  className={`relative inline-block transition-colors duration-300 hover:text-[var(--c)] ${canThrow ? "cursor-grab active:cursor-grabbing" : ""}`}
                  style={{ ["--c" as string]: letterColors[i] }}
                  drag={canThrow}
                  dragSnapToOrigin
                  dragElastic={0.75}
                  dragTransition={{ bounceStiffness: 260, bounceDamping: 11 }}
                  whileHover={canThrow ? { scale: 1.05, rotate: letterTilt[i] } : undefined}
                  whileDrag={{ scale: 1.08, rotate: letterTilt[i] * 3 }}
                  // the thrown letter flies over its neighbours until it is home again
                  onDragStart={(e) => ((e.target as HTMLElement).closest<HTMLElement>(".foot-rise")!.style.zIndex = "10")}
                  onDragTransitionEnd={() => document.querySelectorAll<HTMLElement>(".foot-rise").forEach((n) => (n.style.zIndex = ""))}
                  transition={{ type: "spring", stiffness: 380, damping: 14 }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
          {/* a real full stop: inside the type, on the baseline, clear of the A */}
          <button
            type="button"
            onClick={changeLine}
            aria-label="Switch the full stop to another line colour"
            title="Switch lines"
            className="relative ml-[0.07em] inline-block size-[0.165em] cursor-pointer rounded-full align-baseline"
          >
            <span className="dot-ring pointer-events-none absolute inset-0 rounded-full" style={{ background: dotColors[dot] }} />
            <span className="absolute inset-0 rounded-full transition-colors duration-300" style={{ background: dotColors[dot] }} />
          </button>
        </p>
        {/* the open space beside the wordmark: the profiles, stacked like stations on a vertical line */}
        <nav aria-label="Social" className="absolute inset-y-0 right-0 flex items-center pr-1 sm:pr-4 lg:pr-10">
          <SocialLinks vertical />
        </nav>
        {canThrow && (
          <p aria-hidden="true" className="absolute bottom-full left-0 mb-3 font-mono text-xs tracking-[0.14em] text-ink-3">
            GO ON, THROW A LETTER
          </p>
        )}
        <p
          aria-live="polite"
          className={`absolute bottom-full right-0 mb-2 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-ground transition-[opacity,transform] duration-500 ${
            rides >= dotColors.length ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          {rides >= dotColors.length ? "You rode every line. Welcome, citizen." : ""}
        </p>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-4 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} CODA - {site.long}.
        </p>
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          title="Back to top"
          className="group inline-flex size-11 items-center justify-center self-start text-ink sm:self-auto"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-full border border-rule-strong transition-[transform,background-color,color,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-ink group-hover:bg-ink group-hover:text-ground">
            <ArrowUp className="size-4" />
          </span>
        </button>
      </div>
    </footer>
  );
}
