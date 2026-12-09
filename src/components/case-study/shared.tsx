"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useEffect, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Expand, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import type { Shot } from "@/lib/caseStudies";
import { ThemeToggle } from "../ThemeToggle";

/** the six line colours, as a hard-stop gradient */
export const SIX = `linear-gradient(90deg, ${lines.map((l, i) => `var(--${l.id}) ${(i / lines.length) * 100}% ${((i + 1) / lines.length) * 100}%`).join(", ")})`;

/** A hero that is a block of one line colour: the page's text tokens flip to the colour that reads on it. */
export function heroTheme(bg: string, on: "light" | "dark"): React.CSSProperties {
  const c = on === "light" ? "#ffffff" : "#0c1120";
  return {
    background: bg,
    color: c,
    ["--ink" as string]: c,
    ["--ink-2" as string]: `color-mix(in oklab, ${c} 92%, transparent)`,
    // the small labels need to stay at 4.5:1 on the colour: white on blue/purple loses more to transparency than dark ink on green/amber
    ["--ink-3" as string]: `color-mix(in oklab, ${c} ${on === "light" ? 94 : 84}%, transparent)`,
    ["--rule" as string]: `color-mix(in oklab, ${c} 22%, transparent)`,
    ["--rule-strong" as string]: `color-mix(in oklab, ${c} 38%, transparent)`,
    ["--ground" as string]: bg,
  };
}

/** A band (or closing panel) in the page's own line colour: what is drawn as "ink" on a dark band becomes the colour, and the text on it flips to the one that reads. */
export function bandTheme(bg: string, on: "light" | "dark"): React.CSSProperties {
  const c = on === "light" ? "#ffffff" : "#0c1120";
  return {
    ["--ink" as string]: bg,
    ["--ground" as string]: c,
    ["--ground-2" as string]: `color-mix(in oklab, ${c} 16%, ${bg})`,
  };
}

const factLabel = "font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-3";

/**
 * The project facts under a case study's title. On a wide screen: the full grid. On a phone: the client and the short facts
 * (a duration, a platform) at a glance, with everything else one tap away, so nobody has to read a wall of labels first.
 */
export function HeroFacts({ facts }: { facts: { label: string; value: string }[] }) {
  const short = facts.slice(1).filter((f) => f.value.length <= 28);
  return (
    <>
      <dl className="cs-hero-fade hidden grid-cols-2 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
        {facts.map((f) => (
          <div key={f.label} className={f.value.length > 40 ? "col-span-2" : ""}>
            <dt className={factLabel}>{f.label}</dt>
            <dd className="mt-1.5 text-[0.98rem] leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="cs-hero-fade border-t border-rule pt-5 sm:hidden">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
          <div className="col-span-2">
            <dt className={factLabel}>{facts[0].label}</dt>
            <dd className="mt-1 line-clamp-2 text-[0.98rem] font-medium leading-snug">{facts[0].value}</dd>
          </div>
          {short.map((f) => (
            <div key={f.label}>
              <dt className={factLabel}>{f.label}</dt>
              <dd className="mt-1 text-[0.98rem] leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
        <details className="group mt-4">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border-2 border-current px-4 text-[0.88rem] font-semibold [&::-webkit-details-marker]:hidden">
            All project details
            <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" strokeWidth={2.4} aria-hidden="true" />
          </summary>
          <dl className="mt-5 grid gap-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className={factLabel}>{f.label}</dt>
                <dd className="mt-1 text-[0.98rem] leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </>
  );
}

export type Chapter = { id: string; label: string };

/** These pages have no loader: mark the document ready before smooth scrolling and the cursor start. */
export function useCaseReady() {
  useLayoutEffect(() => {
    // the visitor has been through the site's opening: coming back to it later skips the loading screen
    try {
      sessionStorage.setItem("coda-booted", "1");
    } catch {}
    document.documentElement.dataset.ready = "true";
    window.dispatchEvent(new Event("coda:ready"));
  }, []);
}

/**
 * The motion every case study shares: the reading-progress line, the chapter label, content that settles
 * in as it arrives (with a safety net for jumps and deep links), and screenshots drifting inside their frames.
 */
export function useCaseMotion(
  root: React.RefObject<HTMLElement | null>,
  bar: React.RefObject<HTMLElement | null>,
  chapters: Chapter[],
  setActive: (id: string) => void,
) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      // reading progress and the chapter label work with or without motion
      const total = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => bar.current && (bar.current.style.transform = `scaleX(${self.progress})`),
      });
      const marks = chapters.map(({ id }) =>
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => (self.isActive ? setActive(id) : self.direction < 0 && id === chapters[0].id && setActive("")),
        }),
      );
      if (prefersReducedMotion()) return () => [total, ...marks].forEach((t) => t.kill());

      // everything settles in as it arrives
      gsap.set(q(".cs-reveal"), { y: 36, opacity: 0 });
      const batch = ScrollTrigger.batch(q(".cs-reveal"), {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: "expo.out", overwrite: true }),
      });

      // safety net: after a jump (deep link, restored scroll) what is on screen is shown at once
      let raf = 0;
      const sweep = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const limit = window.innerHeight * 0.95;
          const hidden = q(".cs-reveal").filter((el) => el.style.opacity === "0");
          const past = hidden.filter((el) => el.getBoundingClientRect().bottom < 0);
          const here = hidden.filter((el) => {
            const r = el.getBoundingClientRect();
            return r.bottom >= 0 && r.top < limit;
          });
          // what was jumped over is simply shown; only what is on screen animates in
          if (past.length) gsap.set(past, { y: 0, opacity: 1, overwrite: true });
          if (here.length) gsap.to(here, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "expo.out", overwrite: true });
        });
      };
      window.addEventListener("scroll", sweep, { passive: true });
      window.addEventListener("resize", sweep);
      const settle = window.setTimeout(sweep, 400);

      // screenshots drift gently inside their frames
      q(".cs-frame").forEach((f) => {
        const img = f.querySelector(".cs-frame-media");
        if (!img) return;
        gsap.fromTo(img, { yPercent: -3, scale: 1.06 }, { yPercent: 3, scale: 1.06, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
      });

      return () => {
        window.removeEventListener("scroll", sweep);
        window.removeEventListener("resize", sweep);
        window.clearTimeout(settle);
        cancelAnimationFrame(raf);
        [total, ...marks, ...batch].forEach((t) => t.kill());
      };
    },
    { scope: root },
  );
}

/** A screenshot in a quiet browser frame; pressing it opens the full-size view. */
export function Frame({ shot, onOpen, className = "", label = "", priority = false }: { shot: Shot; onOpen: (s: Shot) => void; className?: string; label?: string; priority?: boolean }) {
  return (
    <figure className={`cs-frame ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(shot)}
        aria-label={`Enlarge screenshot: ${shot.alt}`}
        data-cursor="View"
        className="group block w-full overflow-hidden rounded-[1.1rem] border border-rule-strong bg-card text-left shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)] transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1"
      >
        <span className="flex items-center gap-2 border-b border-rule bg-ground-2 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-3 truncate font-mono text-[0.68rem] tracking-[0.08em] text-ink-3">{label}</span>
          <Expand className="ml-auto size-3.5 text-ink-3 transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
        </span>
        <span className="block overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className="cs-frame-media block h-auto w-full" />
        </span>
      </button>
      {shot.caption && <figcaption className="mt-3 px-1 text-sm text-ink-2">{shot.caption}</figcaption>}
    </figure>
  );
}

export function Lightbox({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  useEffect(() => {
    if (!shot) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [shot, onClose]);

  return (
    <AnimatePresence>
      {shot && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={shot.alt}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#090c17]/85 p-4 nav-glass-dim backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.img
            src={shot.src}
            alt={shot.alt}
            className="max-h-full max-w-full rounded-xl shadow-2xl"
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white text-[#0c1120] sm:right-6 sm:top-6"
          >
            <X className="size-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-3">
      <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-ink text-[0.62rem] text-ink">{n}</span>
      {children}
    </p>
  );
}

export function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`cs-reveal mt-5 max-w-[18ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%] ${className}`}>
      {children}
    </h2>
  );
}

/** The floating capsule bar every case study shares: home, where you are in the story, theme and contact. */
export function CaseBar({
  name,
  number,
  chapters,
  idx,
  barRef,
}: {
  name: string;
  number: string;
  chapters: Chapter[];
  idx: number;
  barRef: React.RefObject<HTMLSpanElement | null>;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Case study"
        className="relative mx-auto flex h-16 max-w-[68rem] items-center justify-between gap-4 overflow-hidden rounded-full border border-rule bg-ground/80 pl-5 pr-2 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.45)] nav-glass backdrop-blur-xl backdrop-saturate-150"
      >
        <a href="/" className="group flex items-baseline font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:85%]" aria-label="CODA home">
          CODA
          <span className="ml-[0.04em] inline-block size-[0.24em] rounded-full bg-l2 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-[0.35em]" aria-hidden="true" />
        </a>
        {/* where you are in the story */}
        <p className="hidden min-w-0 items-center gap-3 font-mono text-[0.72rem] tracking-[0.14em] text-ink md:flex" aria-live="polite">
          <span className="font-semibold">{name.toUpperCase()}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: `var(--${lines[Math.max(0, idx) % lines.length].id})` }} />
          <span className="truncate font-semibold">
            {idx < 0 ? `CASE STUDY ${number}` : `${String(idx + 1).padStart(2, "0")} / ${chapters.length} · ${chapters[idx].label.toUpperCase()}`}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="/#contact" data-open-contact className="hidden min-h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-[0.92rem] font-semibold text-ground sm:inline-flex">
            Start a project
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-signal text-signal-ink">
              <ArrowUpRight className="size-4" strokeWidth={2.4} />
            </span>
          </a>
        </div>
        <span aria-hidden="true" className="absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full">
          <span ref={barRef} className="block h-full w-full origin-left" style={{ background: SIX, transform: "scaleX(0)" }} />
        </span>
      </nav>
    </header>
  );
}
