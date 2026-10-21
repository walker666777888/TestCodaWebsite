"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { compliance, type Shot } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { ContactModal } from "../ContactModal";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, useCaseMotion, useCaseReady, heroTheme, bandTheme, HeroFacts } from "./shared";
import { CaseBackdrop } from "./CaseBackdrop";

const chapters = [
  { id: "problem", label: "The problem" },
  { id: "approach", label: "Our approach" },
  { id: "platform", label: "The platform" },
  { id: "outcome", label: "Outcome" },
];

type ShotKey = keyof typeof compliance.shots;

export function ComplianceStudy() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("");
  const [step, setStep] = useState(0);
  const [role, setRole] = useState(0);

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

  const s = compliance.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const st = compliance.steps[step];
  const rl = compliance.roles[role];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <ContactModal />
      <Lightbox shot={open} onClose={() => setOpen(null)} />
      <CaseBar name={compliance.short} number={compliance.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(2.5rem,5vw,4rem)] pt-[6.5rem] sm:pt-28" style={{ ...heroTheme("var(--l4)", "dark") }}>
          <CaseBackdrop />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-6 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full border-2 border-current px-2.5 py-1">Case study {compliance.number}</span>
              {compliance.subtitle}
            </p>
            <h1 className="cs-title mt-3 -mb-[0.11em] font-display text-[clamp(3.4rem,11.5vw,10rem)] font-extrabold leading-[1.12] tracking-[-0.045em] [font-stretch:85%]">
              {compliance.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">{compliance.tagline}</p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{compliance.summary}</p>
              </div>
              <HeroFacts facts={compliance.facts} />
            </div>
          </div>

          <div className="cs-hero-shot relative mx-auto mt-[clamp(2rem,4vw,3.5rem)] max-w-[56rem]">
            <Frame priority shot={s.dashboard} onOpen={setOpen} label="tari compliance · client dashboard" />
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          <section id="problem" className="scroll-mt-28 py-[clamp(3rem,6vw,5rem)]">
            <Eyebrow n="01">The problem</Eyebrow>
            <H2>Policies on paper, proof nowhere.</H2>
            {compliance.problem.map((p) => (
              <p key={p.slice(0, 24)} className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
          </section>
        </div>

        {/* approach: a CODA line-colour band */}
        <section id="approach" className="relative scroll-mt-20 overflow-hidden py-[clamp(4rem,8vw,7rem)] text-[#0c1120]" style={{ background: "var(--l4)" }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.22),transparent_60%)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-90">
              <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-current text-[0.62rem]">02</span>
              Our approach · four steps
            </p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:85%]">
              Design. Build. Secure. Host.
            </h2>
            <div className="cs-reveal mt-12 grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div role="tablist" aria-label="Approach" className="grid grid-cols-4 content-start gap-2 lg:grid-cols-1 lg:self-start">
                {compliance.steps.map((x, i) => (
                  <button
                    key={x.key}
                    type="button"
                    role="tab"
                    id={`cp-tab-${i}`}
                    aria-selected={step === i}
                    aria-controls="cp-panel"
                    onClick={() => setStep(i)}
                    className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 border-[#0c1120] px-3 py-3 text-left transition-colors duration-300 sm:px-5 ${step === i ? "bg-white text-[#0c1120]" : "hover:bg-white/30"}`}
                  >
                    <span className="font-mono text-xs font-bold opacity-70">0{i + 1}</span>
                    <span className="font-display text-[1.1rem] font-extrabold tracking-[-0.01em] sm:text-[1.5rem]">{x.key}</span>
                  </button>
                ))}
              </div>
              <div id="cp-panel" role="tabpanel" aria-labelledby={`cp-tab-${step}`} className="rounded-[1.6rem] bg-white p-6 text-[#0c1120] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)] sm:p-9">
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{st.headline}</h3>
                <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-[#474f62]">{st.body}</p>
                <p className="mt-7 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#5d6579]">What we delivered</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {st.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 rounded-xl bg-[#eef1f5] px-4 py-3 font-medium">
                      <Check className="size-4 shrink-0" strokeWidth={3} style={{ color: "var(--l4)" }} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* the platform: one role at a time */}
          <section id="platform" className="scroll-mt-28 py-[clamp(3rem,6vw,5rem)]">
            <Eyebrow n="03">The platform</Eyebrow>
            <H2>Three roles, one platform.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">Pick a role to see the screens it works in. Select any screen to enlarge it.</p>

            <div className="cs-reveal mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Roles">
              {compliance.roles.map((r, i) => (
                <button
                  key={r.role}
                  type="button"
                  role="tab"
                  id={`cp-role-${i}`}
                  aria-selected={role === i}
                  aria-controls="cp-role-panel"
                  onClick={() => setRole(i)}
                  className={`min-h-12 rounded-full border-2 px-6 font-display text-[1.1rem] font-bold tracking-[-0.01em] transition-colors duration-300 ${role === i ? "border-transparent text-[#0c1120]" : "border-rule-strong hover:border-ink"}`}
                  style={role === i ? { background: "var(--l4)" } : undefined}
                >
                  {r.role}
                </button>
              ))}
            </div>

            <div id="cp-role-panel" role="tabpanel" aria-labelledby={`cp-role-${role}`} className="mt-8">
              <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{rl.line}</h3>
              <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-ink-2">{rl.body}</p>
              <ul className="mt-8 grid gap-6 md:grid-cols-2">
                {rl.shots.map((k, i) => (
                  <li key={k} className={i === 0 && rl.shots.length % 2 === 1 ? "md:col-span-2" : ""}>
                    <Frame shot={s[k as ShotKey]} onOpen={setOpen} label={`tari compliance · ${rl.role.toLowerCase()}`} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* outcome: a band in the page colour */}
        <section id="outcome" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(4rem,8vw,7rem)] text-ground" style={bandTheme("var(--l4)", "dark")}>
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">04 · Outcome</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              Compliance, on the record.
            </h2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed opacity-90">{compliance.outcome}</p>
            <ul className="mt-10 flex flex-wrap gap-2">
              {compliance.outcomes.map((o) => (
                <li key={o} className="cs-reveal rounded-full bg-ground px-4 py-2 font-semibold text-ink">
                  {o}
                </li>
              ))}
            </ul>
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
              {compliance.closing}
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
