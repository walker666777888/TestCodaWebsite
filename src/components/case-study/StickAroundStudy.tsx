"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { stickaround, type Shot } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { ContactModal } from "../ContactModal";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, useCaseMotion, useCaseReady, heroTheme, bandTheme, HeroFacts } from "./shared";
import { CaseBackdrop } from "./CaseBackdrop";

const chapters = [
  { id: "brief", label: "The brief" },
  { id: "did", label: "What we did" },
  { id: "look", label: "The look" },
  { id: "result", label: "The result" },
];

export function StickAroundStudy() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("");

  useCaseReady();
  useCaseMotion(root, bar, chapters, setActive);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const split = SplitText.create(q(".cs-title"), { type: "words,chars", mask: "chars" });
      gsap
        .timeline({ delay: 0.15 })
        .from(split.chars, { yPercent: 135, duration: 1.1, stagger: 0.03, ease: "expo.out" })
        .fromTo(q(".cs-hero-fade"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, 0.35)
        .fromTo(q(".cs-hero-shot"), { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 0.5);
      return () => split.revert();
    },
    { scope: root },
  );

  const s = stickaround.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const board = [s.hero, s.why, s.different, s.standard, s.story];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <ContactModal />
      <Lightbox shot={open} onClose={() => setOpen(null)} />
      <CaseBar name={stickaround.short} number={stickaround.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(2.5rem,5vw,4rem)] pt-[6.5rem] sm:pt-28" style={{ ...heroTheme("var(--l4)", "dark") }}>
          <CaseBackdrop />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-6 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full border-2 border-current px-2.5 py-1">Case study {stickaround.number}</span>
              {stickaround.subtitle}
            </p>
            <h1 className="cs-title mt-3 -mb-[0.11em] font-display text-[clamp(3.4rem,11.5vw,10rem)] font-extrabold leading-[1.12] tracking-[-0.045em] [font-stretch:85%]">
              {stickaround.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">{stickaround.tagline}</p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{stickaround.summary}</p>
                <a href={stickaround.liveUrl} target="_blank" rel="noopener" className="cs-hero-fade mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 font-semibold text-ground">
                  See the brand on Amazon
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-signal text-signal-ink">
                    <ArrowUpRight className="size-4" strokeWidth={2.4} />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <HeroFacts facts={stickaround.facts} />
            </div>
          </div>

          <div className="cs-hero-shot relative mx-auto mt-[clamp(2rem,4vw,3.5rem)] max-w-[72rem]">
            <Frame priority shot={s.logo} onOpen={setOpen} label="StickAround · logo" />
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          <section id="brief" className="scroll-mt-28 py-[clamp(3rem,6vw,5rem)]">
            <Eyebrow n="01">The brief</Eyebrow>
            <H2>One identity for a very wide range.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{stickaround.brief}</p>
          </section>
        </div>

        {/* what we did: a CODA line-colour band */}
        <section id="did" className="relative scroll-mt-20 overflow-hidden py-[clamp(4rem,8vw,7rem)] text-[#0c1120]" style={{ background: "var(--l4)" }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.22),transparent_60%)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-90">
              <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-current text-[0.62rem]">02</span>
              What we did
            </p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:85%]">
              Stick. Stay. Standout.
            </h2>
            <p className="cs-reveal mt-6 max-w-[60ch] text-lg leading-relaxed opacity-90">{stickaround.did}</p>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {stickaround.pillars.map((p, i) => (
                <li key={p.title} className="cs-reveal rounded-[1.6rem] bg-white p-6 text-[#0c1120] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)] sm:p-8">
                  <span className="font-mono text-xs font-bold text-[#5d6579]">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.6rem] font-extrabold leading-[1.05] tracking-[-0.025em]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#474f62]">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          <section id="look" className="scroll-mt-28 py-[clamp(3rem,6vw,5rem)]">
            <Eyebrow n="03">The look</Eyebrow>
            <H2>The brand, in use.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">Select any board to enlarge it.</p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {board.map((b, i) => (
                <li key={b.src} className={`cs-reveal ${i === 0 ? "md:col-span-2" : ""}`}>
                  <Frame shot={b} onOpen={setOpen} label="StickAround" />
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* result: a dark band */}
        <section id="result" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(4rem,8vw,7rem)] text-ground" style={bandTheme("var(--l4)", "dark")}>
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">04 · The result</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              One brand, every product.
            </h2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed opacity-80">{stickaround.result}</p>
            <p className="cs-reveal mt-4 max-w-[62ch] text-lg leading-relaxed opacity-80">
              The identity is built to work at any scale: one bold system for a wide range of products and a wide range of people and spaces, from a single sticker to a full wall of prints.
            </p>
          </div>
        </section>

        {/* end of the line */}
        <section className="gutter py-16">
          <div className="relative mx-auto max-w-[80rem] overflow-hidden rounded-[2rem] bg-ink p-[clamp(2rem,6vw,5rem)] text-ground">
            <svg aria-hidden="true" className="pointer-events-none relative -mx-[clamp(2rem,6vw,5rem)] mb-10 block h-[88px] w-[calc(100%+2*clamp(2rem,6vw,5rem))] md:h-[104px]" viewBox="0 0 1600 130" preserveAspectRatio="none">
              {lines.map((l, i) => (
                <path key={l.id} d={`M-10 ${22 + i * 17} H1380`} stroke={`var(--${l.id})`} strokeWidth={8} strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              ))}
              <path d="M1389 8 V122" stroke="currentColor" strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="cs-reveal relative font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">End of the line</p>
            <h2 className="cs-reveal relative mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]">
              {stickaround.closing}
            </h2>
            <div className="cs-reveal relative mt-10 flex flex-wrap items-center gap-4">
              <a href="/#contact" data-open-contact className="inline-flex min-h-14 items-center gap-3 rounded-full bg-signal pl-6 pr-2 text-base font-semibold text-signal-ink">
                Start a project
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-signal-ink text-signal">
                  <ArrowUpRight className="size-5" />
                </span>
              </a>
              <a href="/#work" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-ground/25 px-6 font-semibold transition-colors hover:bg-ground/10">
                <ArrowLeft className="size-4" /> Back to all work
              </a>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-[80rem] text-sm text-ink-3">© {new Date().getFullYear()} CODA · Citizen Of Digital Age.</p>
        </section>
      </main>
    </div>
  );
}
