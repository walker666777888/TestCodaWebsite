"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Link2, X } from "lucide-react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { nikhil, type Shot } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, useCaseMotion, useCaseReady } from "./shared";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "approach", label: "Our approach" },
  { id: "studio", label: "The studio" },
  { id: "site", label: "The site" },
  { id: "outcome", label: "Outcome" },
];

export function NikhilStudy() {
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

      // hero: the name rises letter by letter, then the site tips up into view as you scroll
      const split = SplitText.create(q(".cs-title"), { type: "words,chars", mask: "chars" });
      gsap
        .timeline({ delay: 0.15 })
        .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.03, ease: "expo.out" })
        .from(q(".cs-hero-fade"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(q(".cs-hero-shot"), { y: 80, opacity: 0, duration: 1.2 }, 0.5);
      gsap.fromTo(
        q(".cs-hero-tilt"),
        { rotateX: 16, scale: 0.94 },
        { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: q(".cs-hero-shot")[0], start: "top bottom", end: "center 55%", scrub: true } },
      );

      // the scattered record: the five places drift in, then settle into a row
      gsap.from(q(".nk-scatter"), {
        x: () => gsap.utils.random(-70, 70),
        y: () => gsap.utils.random(-26, 26),
        rotate: () => gsap.utils.random(-12, 12),
        opacity: 0,
        duration: 1.1,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: { trigger: q(".nk-scatter")[0], start: "top 85%", once: true },
      });

      // paste a link: the link types in, then each field fills in down the form
      const tl = gsap.timeline({ paused: true });
      tl.from(q(".nk-link"), { opacity: 0, y: 10, duration: 0.4 })
        .to(q(".nk-link-fill"), { width: "100%", duration: 0.9, ease: "power1.inOut" }, "+=0.2")
        .to(q(".nk-fetch"), { opacity: 1, duration: 0.2 })
        .to(q(".nk-fetch"), { opacity: 0, duration: 0.2 }, "+=0.7")
        .from(q(".nk-field"), { opacity: 0, y: 12, duration: 0.45, stagger: 0.28, ease: "power2.out" })
        .from(q(".nk-done"), { opacity: 0, scale: 0.9, duration: 0.5, ease: "back.out(2.4)" }, "+=0.1");
      gsap.set(q(".nk-field, .nk-done, .nk-link, .nk-fetch"), { opacity: 0 });
      gsap.set(q(".nk-link-fill"), { width: "0%" });
      const demo = ScrollTrigger.create({ trigger: q(".nk-demo")[0], start: "top 70%", once: true, onEnter: () => tl.play() });
      const replay = q(".nk-replay");
      const onReplay = () => tl.restart();
      replay.forEach((b) => b.addEventListener("click", onReplay));

      // the full page scrolls inside its frame as you scroll the case study
      const view = q(".nk-view")[0];
      const img = q(".nk-view-img")[0] as HTMLImageElement | undefined;
      let tween: gsap.core.Tween | undefined;
      if (view && img) {
        const build = () => {
          tween?.scrollTrigger?.kill();
          tween?.kill();
          gsap.set(img, { y: 0 });
          const dist = Math.max(0, img.offsetHeight - view.clientHeight);
          tween = gsap.to(img, { y: -dist, ease: "none", scrollTrigger: { trigger: q(".nk-track")[0], start: "top 20%", end: "bottom 80%", scrub: 0.4 } });
        };
        if (img.complete) build();
        else img.addEventListener("load", build, { once: true });
        ScrollTrigger.addEventListener("refreshInit", () => gsap.set(img, { y: 0 }));
        ScrollTrigger.addEventListener("refresh", build);
      }

      return () => {
        replay.forEach((b) => b.removeEventListener("click", onReplay));
        demo.kill();
        tl.kill();
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split.revert();
      };
    },
    { scope: root },
  );

  const s = nikhil.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const st = nikhil.steps[step];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <Lightbox shot={open} onClose={() => setOpen(null)} />
      <CaseBar name={nikhil.short} number={nikhil.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(3rem,8vw,6rem)] pt-32 sm:pt-40">
          <div aria-hidden="true" className="map-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-8 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full px-2.5 py-1 text-white" style={{ background: "var(--l3)" }}>Case study {nikhil.number}</span>
              {nikhil.subtitle}
            </p>
            <h1 className="cs-title mt-6 font-display text-[clamp(3.4rem,11.5vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.045em] [font-stretch:85%]">
              {nikhil.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">{nikhil.tagline}</p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{nikhil.summary}</p>
                <a href={nikhil.liveUrl} target="_blank" rel="noopener" className="cs-hero-fade mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 font-semibold text-ground">
                  Visit the live site
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-signal text-signal-ink">
                    <ArrowUpRight className="size-4" strokeWidth={2.4} />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <dl className="cs-hero-fade grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                {nikhil.facts.map((x, i) => (
                  <div key={x.label} className={i === 0 ? "sm:col-span-2" : ""}>
                    <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-3">{x.label}</dt>
                    <dd className="mt-1.5 text-[0.98rem] leading-snug">{x.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="cs-hero-shot relative mx-auto mt-[clamp(3rem,7vw,5.5rem)] max-w-[56rem] [perspective:1600px]">
            <div className="cs-hero-tilt origin-bottom">
              <Frame shot={s.hero} onOpen={setOpen} label="drnikhilagarwal.com" />
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* overview */}
          <section id="overview" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="01">Overview</Eyebrow>
            <H2>A public record, scattered across the internet.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{nikhil.overview}</p>
            <ul className="mt-10 flex flex-wrap gap-3">
              {nikhil.scattered.map((x, i) => (
                <li key={x} className="nk-scatter rounded-full border-2 px-5 py-2.5 font-display text-[1.15rem] font-bold tracking-[-0.01em]" style={{ borderColor: `var(--${lines[i].id})` }}>
                  {x}
                </li>
              ))}
            </ul>
          </section>

          {/* problem */}
          <section id="problem" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="02">The problem</Eyebrow>
            <H2>The usual fix ages quickly.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{nikhil.problem.intro}</p>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2">
              {nikhil.problem.issues.map((p, i) => (
                <li key={p.title} className="cs-reveal relative overflow-hidden rounded-[1.4rem] border border-rule bg-card p-6">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: `var(--${lines[i].id})` }} />
                  <span className="font-mono text-xs font-semibold text-ink-3">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.45rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* approach: a CODA line-colour band */}
        <section id="approach" className="relative scroll-mt-20 overflow-hidden py-[clamp(5rem,10vw,9rem)] text-white" style={{ background: "var(--l3)" }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.22),transparent_60%)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-90">
              <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-white text-[0.62rem]">03</span>
              Our approach · four steps
            </p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:85%]">
              Design. Build. Secure. Host.
            </h2>
            <div className="cs-reveal mt-12 grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div role="tablist" aria-label="Approach" className="grid grid-cols-4 gap-2 lg:grid-cols-1">
                {nikhil.steps.map((x, i) => (
                  <button
                    key={x.key}
                    type="button"
                    role="tab"
                    id={`nk-tab-${i}`}
                    aria-selected={step === i}
                    aria-controls="nk-panel"
                    onClick={() => setStep(i)}
                    className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 border-white px-3 py-3 text-left transition-colors duration-300 sm:px-5 ${step === i ? "bg-white text-[#0c1120]" : "hover:bg-white/15"}`}
                  >
                    <span className="font-mono text-xs font-bold opacity-70">0{i + 1}</span>
                    <span className="font-display text-[1.1rem] font-extrabold tracking-[-0.01em] sm:text-[1.5rem]">{x.key}</span>
                  </button>
                ))}
              </div>
              <div id="nk-panel" role="tabpanel" aria-labelledby={`nk-tab-${step}`} className="rounded-[1.6rem] bg-white p-6 text-[#0c1120] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)] sm:p-9">
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{st.headline}</h3>
                <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-[#474f62]">{st.body}</p>
                <p className="mt-7 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#5d6579]">What we delivered</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {st.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 rounded-xl bg-[#eef1f5] px-4 py-3 font-medium">
                      <Check className="size-4 shrink-0" strokeWidth={3} style={{ color: "var(--l3)" }} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* the studio */}
          <section id="studio" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="04">The studio</Eyebrow>
            <H2>Paste a link. The rest fills itself in.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
              The key feature is press coverage. Paste a news link and the headline, publication, date, excerpt and picture fill in automatically. Here it is on an item from the live site.
            </p>

            <div className="cs-reveal nk-demo mt-10 overflow-hidden rounded-[1.6rem] border border-rule-strong bg-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)]">
              <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3.5">
                <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-3">Studio · Add press coverage</span>
                <button type="button" className="nk-replay rounded-full border border-rule-strong px-3 py-1.5 text-xs font-semibold transition-colors hover:border-ink">
                  Replay
                </button>
              </div>
              <div className="p-5 sm:p-8">
                <div className="nk-link relative overflow-hidden rounded-2xl border border-rule-strong">
                  <div className="flex items-center gap-3 px-4 py-3.5">
                    <Link2 className="size-5 shrink-0 text-ink-3" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-ink-3">{nikhil.paste.link}</span>
                    <span className="nk-fetch font-mono text-xs text-ink-3">Reading the article…</span>
                  </div>
                  <span aria-hidden="true" className="nk-link-fill absolute inset-x-0 bottom-0 block h-1" style={{ width: 0, background: "var(--l3)" }} />
                </div>
                <dl className="mt-6 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
                  {nikhil.paste.fields.map((f) => (
                    <div key={f.label} className="nk-field contents">
                      <dt className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-3 sm:pt-0.5">{f.label}</dt>
                      <dd className="border-b border-rule pb-4 leading-snug sm:border-0 sm:pb-0">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="nk-done mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#0c1120]" style={{ background: "var(--l6)" }}>
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" /> Published in under a minute
                </p>
              </div>
            </div>

            <ul className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {[
                { t: "From his phone", b: "An iPhone share-sheet shortcut sends a link straight into the studio." },
                { t: "Writing, too", b: "He can write articles in the editor, schedule them, or link to op-eds published elsewhere." },
                { t: "Backed up", b: "Each press piece is saved to the Internet Archive in case the original link disappears." },
                { t: "Live in seconds", b: "Changes made in the studio reach the live site within seconds." },
              ].map((x) => (
                <li key={x.t} className="cs-reveal border-t-2 border-ink pt-4">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.015em]">{x.t}</h3>
                  <p className="mt-1.5 pb-6 leading-relaxed text-ink-2">{x.b}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* the site: the whole page scrolls inside a frame */}
          <section id="site" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="05">The site</Eyebrow>
            <H2>Six pages, one clear voice.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
              An editorial look: a serif for reading, one navy accent, generous whitespace and the name as the hero. Scroll down and the whole site scrolls with you.
            </p>

            <div className="nk-track mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
              <ol className="order-2 grid gap-1 lg:order-1">
                {nikhil.pages.map((p, i) => (
                  <li key={p.title} className="cs-reveal flex gap-4 border-b border-rule py-5">
                    <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold text-[#0c1120]" style={{ background: `var(--${lines[i].id})` }}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-[1.2rem] font-bold tracking-[-0.015em]">{p.title}</span>
                      <span className="mt-1 block leading-relaxed text-ink-2">{p.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="order-1 lg:sticky lg:top-28 lg:order-2">
                <div className="mx-auto w-full max-w-[32rem] overflow-hidden rounded-[1.1rem] border border-rule-strong bg-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)]">
                  <span className="flex items-center gap-2 border-b border-rule bg-ground-2 px-4 py-2.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                    <span className="ml-3 truncate font-mono text-[0.68rem] tracking-[0.08em] text-ink-3">drnikhilagarwal.com</span>
                  </span>
                  <button type="button" onClick={() => setOpen(s.site)} aria-label={`Enlarge screenshot: ${s.site.alt}`} data-cursor="View" className="nk-view block h-[min(34rem,62svh)] w-full overflow-hidden text-left">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.site.src} alt={s.site.alt} width={s.site.w} height={s.site.h} loading="lazy" decoding="async" className="nk-view-img block h-auto w-full will-change-transform" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* outcome: a dark band */}
        <section id="outcome" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-ground">
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">06 · Outcome</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              A brand he fully controls.
            </h2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed opacity-80">{nikhil.outcome}</p>
            <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="cs-reveal">
                <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] opacity-60">Everything in one clean place, for</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {nikhil.audience.map((a, i) => (
                    <li key={a} className="rounded-full px-4 py-2 font-semibold text-[#0c1120]" style={{ background: `var(--${lines[i].id})`, color: lines[i].onColor === "light" ? "#fff" : "#0c1120" }}>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="cs-reveal grid gap-px overflow-hidden rounded-[1.4rem] bg-ground/10">
                <li className="grid grid-cols-2 bg-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] opacity-90">
                  <span style={{ color: "var(--l6)" }}>This site</span>
                  <span className="opacity-60">The WordPress route</span>
                </li>
                {nikhil.versus.map((v) => (
                  <li key={v.us} className="grid grid-cols-2 gap-4 bg-ink px-5 py-4">
                    <span className="flex gap-2 font-medium">
                      <Check className="mt-1 size-4 shrink-0" strokeWidth={3} style={{ color: "var(--l6)" }} aria-hidden="true" />
                      {v.us}
                    </span>
                    <span className="flex gap-2 opacity-60">
                      <X className="mt-1 size-4 shrink-0" strokeWidth={3} aria-hidden="true" />
                      {v.them}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          <section className="py-[clamp(3rem,6vw,5rem)]">
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {nikhil.tech.map((t) => (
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
              Need a brand you can run yourself?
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
          <p className="mx-auto mt-8 max-w-[80rem] text-sm text-ink-3">© {new Date().getFullYear()} CODA · Citizen Of Digital Age.</p>
        </section>
      </main>
    </div>
  );
}
