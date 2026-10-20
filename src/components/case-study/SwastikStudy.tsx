"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { swastik, type Shot } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, useCaseMotion, useCaseReady } from "./shared";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "approach", label: "Our approach" },
  { id: "conversation", label: "The conversation" },
  { id: "safe", label: "Built to be safe" },
  { id: "outcome", label: "Outcome" },
];

const TEAL = "var(--l6)";

export function SwastikStudy() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("");
  const [step, setStep] = useState(0);

  useCaseReady();
  useCaseMotion(root, bar, chapters, setActive);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // hero: the name rises letter by letter, then the assistant tips up into view as you scroll
      const split = SplitText.create(q(".cs-title"), { type: "words,chars", mask: "chars" });
      gsap
        .timeline({ delay: 0.15 })
        .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.025, ease: "expo.out" })
        .from(q(".cs-hero-fade"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(q(".cs-hero-shot"), { y: 80, opacity: 0, duration: 1.2 }, 0.5);
      gsap.fromTo(
        q(".cs-hero-tilt"),
        { rotateX: 16, scale: 0.94 },
        { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: q(".cs-hero-shot")[0], start: "top bottom", end: "center 55%", scrub: true } },
      );

      // the conversation: the question appears, the answer streams in line by line, then the conflict flag lands
      const tl = gsap.timeline({ paused: true });
      tl.from(q(".sw-q"), { opacity: 0, y: 14, scale: 0.97, duration: 0.5, ease: "power3.out" })
        .to(q(".sw-typing"), { opacity: 1, duration: 0.2 })
        .to(q(".sw-typing"), { opacity: 0, height: 0, marginTop: 0, duration: 0.25 }, "+=0.9")
        .from(q(".sw-line"), { opacity: 0, y: 8, duration: 0.35, stagger: 0.16, ease: "power2.out" })
        .from(q(".sw-flag"), { opacity: 0, y: 12, scale: 0.97, duration: 0.5, ease: "back.out(2)" }, "+=0.15");
      gsap.set(q(".sw-q, .sw-line, .sw-flag, .sw-typing"), { opacity: 0 });
      const chat = ScrollTrigger.create({ trigger: q(".sw-chat")[0], start: "top 70%", once: true, onEnter: () => tl.play() });
      const replay = q(".sw-replay");
      const onReplay = () => {
        gsap.set(q(".sw-typing"), { clearProps: "height,marginTop" });
        tl.restart();
      };
      replay.forEach((b) => b.addEventListener("click", onReplay));

      return () => {
        replay.forEach((b) => b.removeEventListener("click", onReplay));
        chat.kill();
        tl.kill();
        split.revert();
      };
    },
    { scope: root },
  );

  const s = swastik.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const st = swastik.steps[step];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <Lightbox shot={open} onClose={() => setOpen(null)} />
      <CaseBar name={swastik.short} number={swastik.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(3rem,8vw,6rem)] pt-32 sm:pt-40">
          <div aria-hidden="true" className="map-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-8 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full px-2.5 py-1 text-[#0c1120]" style={{ background: TEAL }}>Case study {swastik.number}</span>
              {swastik.subtitle}
            </p>
            <h1 className="cs-title mt-6 font-display text-[clamp(3.4rem,11.5vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.045em] [font-stretch:85%]">
              {swastik.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">{swastik.tagline}</p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{swastik.summary}</p>
                <a
                  href={swastik.liveUrl}
                  target="_blank"
                  rel="noopener"
                  className="cs-hero-fade mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 font-semibold text-ground"
                >
                  View the live assistant
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-signal text-signal-ink">
                    <ArrowUpRight className="size-4" strokeWidth={2.4} />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <dl className="cs-hero-fade grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                {swastik.facts.map((x) => (
                  <div key={x.label}>
                    <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-3">{x.label}</dt>
                    <dd className="mt-1.5 text-[0.98rem] leading-snug">{x.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="cs-hero-shot relative mx-auto mt-[clamp(3rem,7vw,5.5rem)] max-w-[80rem] [perspective:1600px]">
            <div className="cs-hero-tilt origin-bottom">
              <Frame shot={s.landing} onOpen={setOpen} label="swastik clinic assistant" />
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* overview */}
          <section id="overview" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="01">Overview</Eyebrow>
            <H2>The same four questions, all day long.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{swastik.overview}</p>
            <ul className="mt-10 flex flex-wrap gap-3">
              {swastik.questions.map((qn, i) => (
                <li key={qn} className="cs-reveal rounded-full border-2 px-5 py-2.5 font-display text-[1.15rem] font-bold tracking-[-0.01em]" style={{ borderColor: `var(--${lines[i].id})` }}>
                  {qn}
                </li>
              ))}
            </ul>
            <p className="cs-reveal mt-4 text-sm text-ink-3">By phone and WhatsApp, often outside working hours.</p>
          </section>

          {/* problem */}
          <section id="problem" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="02">The problem</Eyebrow>
            <H2>Busy staff, waiting patients, mixed-up answers.</H2>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {swastik.problems.map((p, i) => (
                <li key={p.title} className="cs-reveal relative overflow-hidden rounded-[1.4rem] border border-rule bg-card p-6">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: `var(--${lines[i + 1].id})` }} />
                  <span className="font-mono text-xs font-semibold text-ink-3">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.45rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* approach: a CODA line-colour band */}
        <section id="approach" className="relative scroll-mt-20 overflow-hidden py-[clamp(5rem,10vw,9rem)] text-[#0c1120]" style={{ background: TEAL }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.28),transparent_60%)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em]">
              <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-[#0c1120] text-[0.62rem]">03</span>
              Our approach · four steps
            </p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:85%]">
              Design. Build. Secure. Host.
            </h2>

            <div className="cs-reveal mt-12 grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div role="tablist" aria-label="Approach" className="grid grid-cols-4 gap-2 lg:grid-cols-1">
                {swastik.steps.map((x, i) => (
                  <button
                    key={x.key}
                    type="button"
                    role="tab"
                    id={`sw-tab-${i}`}
                    aria-selected={step === i}
                    aria-controls="sw-panel"
                    onClick={() => setStep(i)}
                    className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 border-[#0c1120] px-3 py-3 text-left transition-colors duration-300 sm:px-5 ${step === i ? "bg-[#0c1120] text-white" : "hover:bg-[#0c1120]/10"}`}
                  >
                    <span className="font-mono text-xs font-bold opacity-70">0{i + 1}</span>
                    <span className="font-display text-[1.1rem] font-extrabold tracking-[-0.01em] sm:text-[1.5rem]">{x.key}</span>
                  </button>
                ))}
              </div>
              <div id="sw-panel" role="tabpanel" aria-labelledby={`sw-tab-${step}`} className="rounded-[1.6rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)] sm:p-9">
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{st.headline}</h3>
                <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-[#474f62]">{st.body}</p>
                <p className="mt-7 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#5d6579]">What we delivered</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {st.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 rounded-xl bg-[#eef1f5] px-4 py-3 font-medium">
                      <Check className="size-4 shrink-0" strokeWidth={3} style={{ color: "var(--l6)" }} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* the conversation */}
          <section id="conversation" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="04">The conversation</Eyebrow>
            <H2>Ask in plain words. Get a plain answer.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
              Four starter prompts cover what patients ask most. Here is a real exchange from the assistant, replayed. Watch what it does when the clinic&apos;s own information disagrees with itself.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {swastik.starters.map((x, i) => (
                <li key={x.title} className="cs-reveal flex items-center gap-4 rounded-2xl border border-rule-strong bg-card px-5 py-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold text-[#0c1120]" style={{ background: `var(--${lines[i].id})` }}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{x.title}</span>
                    <span className="block text-sm text-ink-2">{x.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
              {/* replay */}
              <div className="cs-reveal sw-chat overflow-hidden rounded-[1.6rem] border border-rule-strong bg-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)]">
                <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3.5">
                  <span className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-xl bg-ink text-ground">
                      <span aria-hidden="true" className="text-lg font-bold leading-none" style={{ color: "var(--l6)" }}>+</span>
                    </span>
                    <span>
                      <span className="block text-[0.95rem] font-bold leading-tight">Swastik Clinic Assistant</span>
                      <span className="block font-mono text-[0.62rem] tracking-[0.1em] text-ink-3">
                        <span aria-hidden="true" className="mr-1.5 inline-block size-1.5 rounded-full align-middle" style={{ background: "var(--l6)" }} />
                        ONLINE
                      </span>
                    </span>
                  </span>
                  <span className="hidden items-center gap-2 sm:flex" aria-hidden="true">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong px-3 py-1.5 text-xs font-medium">
                      <MessageCircle className="size-3.5" /> WhatsApp
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-ground">
                      <Phone className="size-3.5" /> Call clinic
                    </span>
                  </span>
                </div>

                <div className="min-h-[34rem] p-5 sm:p-6" aria-live="polite">
                  <div className="sw-q ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-[0.95rem] text-ground">{swastik.chat.question}</div>
                  <div className="sw-typing mt-4 flex w-fit items-center gap-1.5 rounded-2xl bg-ground-2 px-4 py-3" aria-hidden="true">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-2 animate-bounce rounded-full bg-ink-3" style={{ animationDelay: `${d * 120}ms` }} />
                    ))}
                  </div>
                  <div className="mt-4 text-[0.95rem] leading-relaxed">
                    <p className="sw-line">{swastik.chat.intro}</p>
                    {swastik.chat.doctors.map((d) => (
                      <div key={d.name} className="mt-3">
                        <p className="sw-line font-semibold">{d.name}</p>
                        <ul className="mt-1 grid gap-1 border-l-2 border-rule pl-4">
                          {d.lines.map((l) => (
                            <li key={l} className={`sw-line ${l.includes("1,100") ? "-ml-1 rounded-md px-1 font-medium" : ""}`} style={l.includes("1,100") ? { boxShadow: "inset 0 -0.45em 0 color-mix(in oklab, var(--l5) 45%, transparent)" } : undefined}>
                              {l}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <p className="sw-flag mt-5 flex gap-3 rounded-2xl border-2 p-4 text-[0.92rem]" style={{ borderColor: "var(--l5)", background: "color-mix(in oklab, var(--l5) 14%, transparent)" }}>
                      <TriangleAlert className="mt-0.5 size-5 shrink-0" style={{ color: "var(--l5)" }} aria-hidden="true" />
                      <span>{swastik.chat.flag}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-5 py-3 text-xs text-ink-3">
                  <span>AI responses may be inaccurate. Please confirm with the clinic. In an emergency, call 112.</span>
                  <button type="button" className="sw-replay shrink-0 rounded-full border border-rule-strong px-3 py-1.5 font-semibold text-ink transition-colors hover:border-ink">
                    Replay
                  </button>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
                <Frame shot={s.answer} onOpen={setOpen} label="swastik clinic assistant · the real thing" className="cs-reveal" />
                <p className="cs-reveal rounded-2xl border border-rule bg-card p-5 text-[0.95rem] leading-relaxed text-ink-2">
                  Two sources gave two different fees for the same doctor. The assistant does not pick one. It shows both, flags the conflict, and tells the patient to confirm when booking.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* built to be safe: a dark band */}
        <section id="safe" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-ground">
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">05 · Built to be safe</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              In healthcare, a wrong answer has a cost.
            </h2>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.6rem] bg-ground/10 sm:grid-cols-2 lg:grid-cols-3">
              {swastik.guardrails.map((x, i) => (
                <li key={x.title} className="cs-reveal bg-ink p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-full" style={{ background: `var(--${lines[i].id})`, color: lines[i].onColor === "light" ? "#fff" : "#0c1120" }}>
                    <Check className="size-5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.25rem] font-bold tracking-[-0.015em]">{x.title}</h3>
                  <p className="mt-2 leading-relaxed opacity-75">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* outcome */}
          <section id="outcome" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="06">Outcome</Eyebrow>
            <H2>A first-line responder that never clocks out.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{swastik.outcome}</p>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {swastik.gains.map((g, i) => (
                <li key={g.title} className="cs-reveal rounded-[1.4rem] p-6" style={{ background: `color-mix(in oklab, var(--${lines[i + 1].id}) 14%, transparent)` }}>
                  <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.015em]">{g.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{g.body}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {swastik.tech.map((t) => (
                <div key={t.group} className="cs-reveal border-t-2 border-ink pt-4">
                  <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-3">{t.group}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {t.items.map((it) => (
                      <span key={it} className="rounded-full bg-ground-2 px-3 py-1 text-sm">
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* end of the line */}
        <section className="gutter pb-16">
          <div className="relative mx-auto max-w-[80rem] overflow-hidden rounded-[2rem] bg-ink p-[clamp(2rem,6vw,5rem)] text-ground">
            <svg aria-hidden="true" className="pointer-events-none relative -mx-[clamp(2rem,6vw,5rem)] mb-10 block h-[88px] w-[calc(100%+2*clamp(2rem,6vw,5rem))] md:h-[104px]" viewBox="0 0 1600 130" preserveAspectRatio="none">
              {lines.map((l, i) => (
                <path key={l.id} d={`M-10 ${22 + i * 17} H1380`} stroke={`var(--${l.id})`} strokeWidth={8} strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              ))}
              <path d="M1389 8 V122" stroke="currentColor" strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="cs-reveal relative font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">End of the line</p>
            <h2 className="cs-reveal relative mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]">
              Want an assistant for your front desk?
            </h2>
            <div className="cs-reveal relative mt-10 flex flex-wrap items-center gap-4">
              <a href="/#contact" className="inline-flex min-h-14 items-center gap-3 rounded-full bg-signal pl-6 pr-2 text-base font-semibold text-signal-ink">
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
          <p className="mx-auto mt-8 max-w-[80rem] text-sm text-ink-3">
            © {new Date().getFullYear()} CODA · Citizen Of Digital Age. The conversation above is replayed from a real exchange with the assistant.
          </p>
        </section>
      </main>
    </div>
  );
}
