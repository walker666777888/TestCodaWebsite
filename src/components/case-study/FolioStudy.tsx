"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { folio } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, useCaseMotion, useCaseReady } from "./shared";
import type { Shot } from "@/lib/caseStudies";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "design", label: "Design" },
  { id: "build", label: "Build" },
  { id: "secure", label: "Secure" },
  { id: "outcome", label: "Outcome" },
];

export function FolioStudy() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("");
  const [feature, setFeature] = useState(0);

  useCaseReady();
  useCaseMotion(root, bar, chapters, setActive);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // hero: the name rises letter by letter, then the directory tips up into view as you scroll
      const split = SplitText.create(q(".cs-title"), { type: "chars", mask: "chars" });
      gsap
        .timeline({ delay: 0.15 })
        .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.04, ease: "expo.out" })
        .from(q(".cs-hero-fade"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(q(".cs-hero-shot"), { y: 80, opacity: 0, duration: 1.2 }, 0.5);
      gsap.fromTo(
        q(".cs-hero-tilt"),
        { rotateX: 16, scale: 0.94 },
        { rotateX: 1, scale: 1, ease: "none", scrollTrigger: { trigger: q(".cs-hero-shot")[0], start: "top bottom", end: "center 55%", scrub: true } },
      );

      // the numbers count up when they arrive
      q(".cs-count").forEach((el) => {
        const to = Number(el.dataset.to);
        const o = { v: 0 };
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          snap: { v: 1 },
          onUpdate: () => (el.textContent = String(o.v)),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // the five modules chain together as a route
      gsap.fromTo(
        q(".fo-route-fill"),
        { scaleX: 0, scaleY: 0 },
        { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: q(".fo-route")[0], start: "top 75%", end: "bottom 55%", scrub: 0.5 } },
      );
      return () => split.revert();
    },
    { scope: root },
  );

  const s = folio.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const f = folio.build.features[feature];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <Lightbox shot={open} onClose={() => setOpen(null)} />
      <CaseBar name={folio.name} number={folio.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(3rem,8vw,6rem)] pt-32 sm:pt-40">
          <div aria-hidden="true" className="map-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-8 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full px-2.5 py-1 text-white" style={{ background: "var(--l1)" }}>Case study {folio.number}</span>
              {folio.subtitle}
            </p>
            <h1 className="cs-title mt-6 font-display text-[clamp(4.6rem,17vw,14rem)] font-extrabold leading-[0.88] tracking-[-0.045em] [font-stretch:85%]">
              {folio.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">{folio.tagline}</p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{folio.summary}</p>
              </div>
              <dl className="cs-hero-fade grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                {folio.facts.map((x) => (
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
              <Frame shot={s.directory} onOpen={setOpen} label="folio os · startup directory" />
            </div>
          </div>
        </section>

        {/* ---------- results: a band in a CODA line colour ---------- */}
        <section aria-label="Results" className="relative overflow-hidden py-[clamp(4rem,8vw,7rem)] text-white" style={{ background: "var(--l1)" }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.2),transparent_60%)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-90">What it has done so far</p>
            <dl className="mt-8 grid gap-10 md:grid-cols-3 md:gap-6">
              {folio.metrics.map((m) => (
                <div key={m.label} className="cs-reveal border-t-2 border-white/60 pt-5">
                  <dd className="font-display text-[clamp(4.5rem,11vw,9rem)] font-extrabold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
                    <span className="cs-count tabular" data-to={m.value}>
                      {m.value}
                    </span>
                    {m.suffix}
                  </dd>
                  <dt className="mt-3 font-display text-[1.4rem] font-bold tracking-[-0.015em]">{m.label}</dt>
                  <p className="mt-1 opacity-85">{m.note}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* overview + problem */}
          <section id="overview" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="01">Overview</Eyebrow>
            <H2>Scattered trackers, one scattered picture.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{folio.overview}</p>
          </section>

          <section id="problem" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="02">The problem</Eyebrow>
            <H2>A lot of effort, and warnings that came too late.</H2>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2">
              {folio.problems.map((p, i) => (
                <li key={p.title} className="cs-reveal relative overflow-hidden rounded-[1.4rem] border border-rule bg-card p-6">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: `var(--${lines[i].id})` }} />
                  <span className="font-mono text-xs font-semibold text-ink-3">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.45rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* design */}
          <section id="design" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="03">Design</Eyebrow>
            <H2>Shaped around how an incubator really works.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{folio.design.intro}</p>
            <ul className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {folio.design.deliverables.map((d) => (
                <li key={d.title} className="cs-reveal border-t-2 border-ink pt-4">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.015em]">{d.title}</h3>
                  <p className="mt-1.5 pb-6 leading-relaxed text-ink-2">{d.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <Frame shot={s.login} onOpen={setOpen} label="folio os · sign in" className="cs-reveal" />
              <div className="cs-reveal rounded-[1.6rem] border border-rule bg-card p-6 sm:p-8">
                <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-3">One product, four views</p>
                <ul className="mt-4 grid gap-4">
                  {folio.roles.map((r, i) => (
                    <li key={r.role} className="flex gap-3">
                      <span aria-hidden="true" className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: `var(--${lines[i].id})` }} />
                      <span>
                        <span className="block font-semibold">{r.role}</span>
                        <span className="block text-[0.95rem] leading-snug text-ink-2">{r.sees}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* build */}
          <section id="build" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="04">Build</Eyebrow>
            <H2>Eight modules, one portfolio cycle.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{folio.build.intro}</p>

            {/* the modules as stations on a line */}
            <div className="fo-route cs-reveal relative mt-14">
              <span aria-hidden="true" className="absolute left-[15px] top-4 h-[calc(100%-2rem)] w-1.5 rounded-full bg-rule md:left-4 md:right-4 md:top-[13px] md:h-1.5 md:w-auto" />
              <span
                aria-hidden="true"
                className="fo-route-fill absolute left-[15px] top-4 h-[calc(100%-2rem)] w-1.5 origin-top rounded-full md:left-4 md:right-4 md:top-[13px] md:h-1.5 md:w-auto md:origin-left"
                style={{ background: `linear-gradient(90deg, ${lines.map((l) => `var(--${l.id})`).join(", ")})` }}
              />
              <ol className="relative grid gap-6 md:grid-cols-8 md:gap-3">
                {folio.build.modules.map((m, i) => (
                  <li key={m} className="grid grid-cols-[32px_1fr] items-center gap-5 md:grid-cols-1 md:items-start md:gap-4">
                    <span aria-hidden="true" className="relative z-10 size-8 rounded-full border-[6px] border-ink bg-station" style={{ boxShadow: `inset 0 0 0 5px var(--${lines[i % lines.length].id})` }} />
                    <span className="font-display text-[1.05rem] font-bold leading-tight tracking-[-0.01em]">{m}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="cs-reveal mt-16 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div role="tablist" aria-label="What it does" className="flex flex-col gap-2">
                {folio.build.features.map((x, i) => (
                  <button
                    key={x.title}
                    type="button"
                    role="tab"
                    id={`fo-tab-${i}`}
                    aria-selected={feature === i}
                    aria-controls="fo-panel"
                    onClick={() => setFeature(i)}
                    className={`rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${feature === i ? "border-ink bg-ink text-ground" : "border-rule-strong hover:border-ink"}`}
                  >
                    <span className="block font-display text-[1.1rem] font-bold leading-snug tracking-[-0.015em]">{x.title}</span>
                  </button>
                ))}
              </div>
              <div id="fo-panel" role="tabpanel" aria-labelledby={`fo-tab-${feature}`} className="flex flex-col justify-center rounded-[1.6rem] border border-rule bg-card p-6 sm:p-10">
                <span className="font-mono text-xs font-semibold text-ink-3">0{feature + 1} / 0{folio.build.features.length}</span>
                <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{f.title}</h3>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-2">{f.body}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Frame shot={s.add} onOpen={setOpen} label="folio os · add startup" className="cs-reveal" />
              <Frame shot={s.sector} onOpen={setOpen} label="folio os · sector intelligence" className="cs-reveal" />
            </div>
          </section>
        </div>

        {/* secure: a dark band */}
        <section id="secure" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-ground">
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">05 · Secure</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              From demo data to a database that enforces the rules.
            </h2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed opacity-80">{folio.secure.intro}</p>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.6rem] bg-ground/10 sm:grid-cols-2">
              {folio.secure.points.map((x, i) => (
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
          {/* outcome + tech */}
          <section id="outcome" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="06">Outcome</Eyebrow>
            <H2>From chasing spreadsheets to acting on live signals.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{folio.outcome}</p>
            <dl className="mt-14 grid gap-6 sm:grid-cols-3">
              {folio.tech.map((t) => (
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
            {/* every line ends here: the terminus, as on the home page */}
            <svg aria-hidden="true" className="pointer-events-none relative -mx-[clamp(2rem,6vw,5rem)] mb-10 block h-[88px] w-[calc(100%+2*clamp(2rem,6vw,5rem))] md:h-[104px]" viewBox="0 0 1600 130" preserveAspectRatio="none">
              {lines.map((l, i) => (
                <path key={l.id} d={`M-10 ${22 + i * 17} H1380`} stroke={`var(--${l.id})`} strokeWidth={8} strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              ))}
              <path d="M1389 8 V122" stroke="currentColor" strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="cs-reveal relative font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">End of the line</p>
            <h2 className="cs-reveal relative mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]">
              Running a portfolio on spreadsheets?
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
            © {new Date().getFullYear()} CODA · Citizen Of Digital Age. Screenshots are from an early version and show demo data.
          </p>
        </section>
      </main>
    </div>
  );
}
