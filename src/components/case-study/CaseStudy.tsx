"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own loader and scroll setup */

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Check, Lock, ShieldCheck, X } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { tari, type Shot } from "@/lib/caseStudies";
import { SmoothScroll } from "../SmoothScroll";
import { Cursor } from "../Cursor";
import { CaseBar, Eyebrow, Frame, H2, Lightbox, SIX, useCaseMotion, useCaseReady } from "./shared";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "The challenge" },
  { id: "approach", label: "Our approach" },
  { id: "intake", label: "Complaint intake" },
  { id: "cases", label: "Case management" },
  { id: "roles", label: "Roles and access" },
  { id: "analytics", label: "Analytics" },
  { id: "security", label: "Security and privacy" },
  { id: "design", label: "Design" },
  { id: "build", label: "Performance and tech" },
];

export function CaseStudy() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("");
  const [role, setRole] = useState(0);

  useCaseReady();
  useCaseMotion(root, bar, chapters, setActive);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // hero: the name rises letter by letter, then the dashboard tips up into view as you scroll
      const split = SplitText.create(q(".cs-title"), { type: "chars", mask: "chars" });
      gsap
        .timeline({ delay: 0.15 })
        .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.035, ease: "expo.out" })
        .from(q(".cs-hero-fade"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(q(".cs-hero-shot"), { y: 80, opacity: 0, duration: 1.2 }, 0.5);
      gsap.fromTo(
        q(".cs-hero-tilt"),
        { rotateX: 16, scale: 0.94 },
        { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: q(".cs-hero-shot")[0], start: "top bottom", end: "center 55%", scrub: true } },
      );

      // the case lifecycle: the line draws through each stage as you read it
      const life = q(".cs-life")[0];
      const dots = q(".cs-life-dot");
      gsap.fromTo(
        q(".cs-life-fill"),
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: life,
            start: "top 70%",
            end: "bottom 55%",
            scrub: 0.5,
            onUpdate: (self) => dots.forEach((d, i) => d.classList.toggle("is-on", self.progress >= i / (dots.length - 1) - 0.02)),
          },
        },
      );

      return () => split.revert();
    },
    { scope: root },
  );

  const s = tari.shots;
  const idx = chapters.findIndex((c) => c.id === active);
  const r = tari.roles[role];

  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Cursor />
      <Lightbox shot={open} onClose={() => setOpen(null)} />

      <CaseBar name={tari.name} number={tari.number} chapters={chapters} idx={idx} barRef={bar} />

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="gutter relative overflow-hidden pb-[clamp(3rem,8vw,6rem)] pt-32 sm:pt-40">
          <div aria-hidden="true" className="map-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[80rem]">
            <a href="/#work" className="cs-hero-fade inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4" /> All work
            </a>
            <p className="cs-hero-fade mt-8 flex flex-wrap items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-2">
              <span className="rounded-full px-2.5 py-1 text-[#0c1120]" style={{ background: "var(--l6)" }}>Case study {tari.number}</span>
              Governance, risk and compliance
            </p>
            <h1 className="cs-title mt-6 font-display text-[clamp(3.6rem,13vw,11rem)] font-extrabold leading-[0.88] tracking-[-0.045em] [font-stretch:85%]">
              {tari.name}
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <p className="cs-hero-fade font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                  {tari.tagline.split(". ").map((t, i, a) => (
                    <span key={t} className="block">
                      {t}
                      {i < a.length - 1 ? "." : ""}
                    </span>
                  ))}
                </p>
                <p className="cs-hero-fade mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">{tari.summary}</p>
              </div>
              <dl className="cs-hero-fade grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                {tari.facts.map((f) => (
                  <div key={f.label} className={f.label === "Services" ? "sm:col-span-2" : ""}>
                    <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-3">{f.label}</dt>
                    <dd className="mt-1.5 text-[0.98rem] leading-snug">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="cs-hero-shot relative mx-auto mt-[clamp(3rem,7vw,5.5rem)] max-w-[80rem] [perspective:1600px]">
            <div className="cs-hero-tilt origin-bottom">
              <Frame shot={s.dashboard} onOpen={setOpen} label="tari ethics · dashboard" />
            </div>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
            {/* overview */}
            <section id="overview" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
              <Eyebrow n="01">Overview</Eyebrow>
              <H2>One platform for the whole life of a concern.</H2>
              <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{tari.overview}</p>
              <ol className="mt-12 grid gap-4 sm:grid-cols-2">
                {tari.pillars.map((p, i) => (
                  <li key={p.title} className="cs-reveal relative overflow-hidden rounded-[1.4rem] border border-rule bg-card p-6">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: `var(--${lines[i].id})` }} />
                    <span className="font-mono text-xs font-semibold text-ink-3">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-[1.45rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                  </li>
                ))}
              </ol>
              <div className="cs-reveal mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-4 py-2 text-sm font-medium">
                  <Lock className="size-4 text-l6" /> Complainants can stay anonymous
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-4 py-2 text-sm font-medium">
                  <ShieldCheck className="size-4 text-l6" /> Every action on a case is permanently recorded
                </span>
              </div>
            </section>

            {/* challenge */}
            <section id="challenge" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
              <Eyebrow n="02">The challenge</Eyebrow>
              <H2>Whistleblowing only works when people trust the channel.</H2>
              <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">{tari.challenge}</p>
              <ul className="mt-10 grid gap-x-10 gap-y-1 md:grid-cols-2">
                {tari.needs.map((n, i) => (
                  <li key={n} className="cs-reveal flex gap-4 border-b border-rule py-5">
                    <span className="font-display text-2xl font-extrabold leading-none text-ink-3 [font-stretch:85%]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[1.05rem] leading-relaxed">{n}</span>
                  </li>
                ))}
              </ul>
            </section>
        </div>

        {/* approach: a full-width band in a CODA line colour, like the service line tiles */}
        <section id="approach" className="relative scroll-mt-20 overflow-hidden py-[clamp(5rem,10vw,9rem)] text-white" style={{ background: "var(--l3)" }}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgb(255_255_255/0.22),transparent_60%)]" />
          {/* the six lines run off the band's lower edge */}
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-2">
            {lines.map((l) => (
              <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
            ))}
          </span>
          <div className="gutter relative mx-auto max-w-[80rem]">
            <p className="cs-reveal flex items-center gap-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-90">
              <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-white text-[0.62rem]">03</span>
              Our approach · one idea
            </p>
            <h2 className="cs-reveal mt-6 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] [font-stretch:85%]">
              &ldquo;{tari.approach.idea}.&rdquo;
            </h2>
            <p className="cs-reveal mt-8 max-w-[60ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed opacity-95">{tari.approach.body}</p>
            <p className="cs-reveal mt-12 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] opacity-80">The product&apos;s palette</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {tari.approach.palette.map((c) => (
                <li key={c.name} className="cs-reveal overflow-hidden rounded-[1.2rem] bg-white text-[#0c1120] shadow-[0_24px_50px_-28px_rgb(0_0_0/0.5)]">
                  <span className="block h-24" style={{ background: c.hex, boxShadow: "inset 0 -1px 0 rgb(12 17 32/0.08)" }} />
                  <span className="flex items-baseline justify-between gap-3 px-4 py-3">
                    <span>
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-[#474f62]">{c.note}</span>
                    </span>
                    <span className="font-mono text-xs text-[#5d6579]">{c.hex}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* 4.1 intake */}
          <section id="intake" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="04">The solution · Complaint intake</Eyebrow>
            <H2>Raising a concern takes minutes, and no account.</H2>
            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
              <ol className="grid gap-1">
                {tari.intake.points.map((p, i) => (
                  <li key={p.title} className="cs-reveal flex gap-4 border-b border-rule py-5">
                    <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold text-[#0c1120]" style={{ background: "var(--l6)" }}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-[1.2rem] font-bold tracking-[-0.015em]">{p.title}</span>
                      <span className="mt-1 block leading-relaxed text-ink-2">{p.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="lg:sticky lg:top-28">
                <Frame shot={s.portal} onOpen={setOpen} label="tari ethics · complainant portal" className="cs-reveal" />
                <p className="cs-reveal mt-4 rounded-2xl border border-rule bg-card p-5 text-[0.95rem] leading-relaxed text-ink-2">
                  The Tracking Code and PIN are the complainant&apos;s only key. They come back with them to read replies and add evidence, without ever giving a name or creating a login.
                </p>
              </div>
            </div>
          </section>

          {/* 4.2 case management */}
          <section id="cases" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="05">The solution · Case management</Eyebrow>
            <H2>Every case moves along one clear line.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
              Compliance teams see exactly where each case stands. Six stages, always in the same order, and every step written to the record.
            </p>

            {/* lifecycle: horizontal on desktop, vertical on phones */}
            <div className="cs-life cs-reveal relative mt-14">
              <span aria-hidden="true" className="absolute left-[15px] top-4 h-[calc(100%-2rem)] w-1.5 rounded-full bg-rule md:left-4 md:right-4 md:top-[13px] md:h-1.5 md:w-auto" />
              <span
                aria-hidden="true"
                className="cs-life-fill absolute left-[15px] top-4 h-[calc(100%-2rem)] w-1.5 origin-top rounded-full md:left-4 md:right-4 md:top-[13px] md:h-1.5 md:w-auto md:origin-left"
                style={{ background: SIX }}
              />
              <ol className="relative grid gap-8 md:grid-cols-6 md:gap-4">
                {tari.lifecycle.map((st, i) => (
                  <li key={st.stage} className="grid grid-cols-[32px_1fr] gap-5 md:grid-cols-1 md:gap-4">
                    <span
                      aria-hidden="true"
                      className="cs-life-dot relative z-10 size-8 rounded-full border-[6px] border-ink bg-station transition-[background-color,transform] duration-500"
                      style={{ ["--dot" as string]: `var(--${lines[i].id})` }}
                    />
                    <span>
                      <span className="block font-mono text-[0.68rem] font-semibold text-ink-3">STAGE {i + 1}</span>
                      <span className="mt-1 block font-display text-[1.2rem] font-bold leading-tight tracking-[-0.015em]">{st.stage}</span>
                      <span className="mt-1.5 block text-[0.92rem] leading-snug text-ink-2">{st.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-16 grid gap-6 lg:grid-cols-2">
              <Frame shot={s.intake} onOpen={setOpen} label="tari ethics · intake queue" className="cs-reveal" />
              <Frame shot={s.caseFile} onOpen={setOpen} label="tari ethics · case file" className="cs-reveal" />
            </div>
            <ul className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2 xl:grid-cols-3">
              {tari.caseTools.map((t) => (
                <li key={t.title} className="cs-reveal border-t-2 border-ink pt-4">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.015em]">{t.title}</h3>
                  <p className="mt-1.5 pb-6 leading-relaxed text-ink-2">{t.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Frame shot={s.register} onOpen={setOpen} label="tari ethics · case register" className="cs-reveal" />
              <Frame shot={s.allCases} onOpen={setOpen} label="tari ethics · all cases" className="cs-reveal" />
            </div>
          </section>

          {/* 4.3 roles */}
          <section id="roles" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="06">The solution · Roles and access</Eyebrow>
            <H2>Exactly the access each person needs, and no more.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">Pick a role to see what it can, and cannot, see.</p>

            <div className="cs-reveal mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div role="tablist" aria-label="Roles" className="flex flex-col gap-3">
                {tari.roles.map((ro, i) => (
                  <button
                    key={ro.role}
                    type="button"
                    role="tab"
                    id={`role-tab-${i}`}
                    aria-selected={role === i}
                    aria-controls="role-panel"
                    onClick={() => setRole(i)}
                    className={`group flex min-h-16 items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
                      role === i ? "border-ink bg-ink text-ground" : "border-rule-strong hover:border-ink"
                    }`}
                  >
                    <span>
                      <span className="block font-display text-[1.25rem] font-bold tracking-[-0.015em]">{ro.role}</span>
                      <span className={`mt-0.5 block text-sm ${role === i ? "opacity-80" : "text-ink-2"}`}>{ro.summary}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`size-3 shrink-0 rounded-full transition-transform duration-300 ${role === i ? "scale-125" : ""}`}
                      style={{ background: `var(--${lines[[0, 2, 5][i]].id})` }}
                    />
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={r.role}
                  id="role-panel"
                  role="tabpanel"
                  aria-labelledby={`role-tab-${role}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid gap-4 rounded-[1.6rem] border border-rule bg-card p-6 sm:grid-cols-2 sm:p-8"
                >
                  <div>
                    <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-l6">Can see</p>
                    <ul className="mt-4 grid gap-3">
                      {r.sees.map((x) => (
                        <li key={x} className="flex gap-3 leading-snug">
                          <Check className="mt-0.5 size-4 shrink-0 text-l6" strokeWidth={3} aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-rule pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-danger">Never sees</p>
                    <ul className="mt-4 grid gap-3">
                      {r.never.map((x) => (
                        <li key={x} className="flex gap-3 leading-snug">
                          <X className="mt-0.5 size-4 shrink-0 text-danger" strokeWidth={3} aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <Frame shot={s.orgs} onOpen={setOpen} label="tari ethics · client organisations" className="cs-reveal" />
              <Frame shot={s.investigators} onOpen={setOpen} label="tari ethics · investigators" className="cs-reveal" />
              <Frame shot={s.pocs} onOpen={setOpen} label="tari ethics · organisation pocs" className="cs-reveal" />
            </div>
          </section>

          {/* 4.4 analytics + 4.5 live */}
          <section id="analytics" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="07">The solution · Analytics and live updates</Eyebrow>
            <H2>A live picture of the caseload, never its content.</H2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
              <p className="cs-reveal max-w-[58ch] text-lg leading-relaxed text-ink-2">
                Compliance leaders get the numbers that matter at a glance. Every chart has an accessible table view, and analytics show aggregates only, never case content.
              </p>
              <ul className="cs-reveal flex flex-wrap content-start gap-2">
                {tari.analytics.map((a) => (
                  <li key={a} className="rounded-full border border-rule-strong px-3.5 py-1.5 text-sm">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <Frame shot={s.analytics} onOpen={setOpen} label="tari ethics · analytics" className="cs-reveal mt-12" />
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {s.gallery.map((g) => (
                <Frame key={g.src} shot={g} onOpen={setOpen} label="tari ethics · analytics" className="cs-reveal" />
              ))}
            </div>
            <div className="cs-reveal mt-12 flex flex-col gap-4 rounded-[1.6rem] border border-rule bg-card p-6 sm:flex-row sm:items-center sm:p-8">
              <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full" style={{ background: "color-mix(in oklab, var(--l6) 18%, transparent)" }}>
                <span className="absolute inset-0 animate-ping rounded-full opacity-30" style={{ background: "var(--l6)" }} aria-hidden="true" />
                <span className="relative size-3 rounded-full" style={{ background: "var(--l6)" }} />
              </span>
              <div>
                <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.015em]">Live updates</h3>
                <p className="mt-1 leading-relaxed text-ink-2">Case changes and new messages appear in real time for the right people, so teams always see the current state of a case.</p>
              </div>
            </div>
          </section>
        </div>

        {/* security: a dark band */}
        <section id="security" className="relative scroll-mt-20 overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-ground">
          <div className="gutter mx-auto max-w-[80rem]">
            <p className="cs-reveal font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">08 · Security and privacy by design</p>
            <h2 className="cs-reveal mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              Built so that trust is not a promise. It is the architecture.
            </h2>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.6rem] bg-ground/10 sm:grid-cols-2 lg:grid-cols-3">
              {tari.security.map((x, i) => (
                <li key={x.title} className="cs-reveal bg-ink p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-full" style={{ background: `var(--${lines[i].id})`, color: lines[i].onColor === "light" ? "#fff" : "#0c1120" }}>
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.25rem] font-bold tracking-[-0.015em]">{x.title}</h3>
                  <p className="mt-2 leading-relaxed opacity-75">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="gutter mx-auto max-w-[80rem]">
          {/* design */}
          <section id="design" className="scroll-mt-28 py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="09">Design</Eyebrow>
            <H2>Calm, official and fast on purpose.</H2>
            <p className="cs-reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2">
              Pale security-paper backgrounds, bottle-green sections, and brass accents used only for seals, status and focus. Three typefaces keep reading text, headings and system-generated data clearly apart.
            </p>
            <ul className="mt-12 grid gap-4">
              {tari.design.type.map((t) => (
                <li key={t.family} className="cs-reveal grid items-baseline gap-2 rounded-[1.4rem] border border-rule bg-card p-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
                  <span>
                    <span className="block font-semibold">{t.family}</span>
                    <span className="block text-sm text-ink-3">{t.role}</span>
                  </span>
                  <span
                    className={`block min-w-0 break-words ${t.font === "mono" ? "text-[clamp(1.1rem,2.2vw,1.6rem)]" : "text-[clamp(1.5rem,3.4vw,2.6rem)]"} leading-tight`}
                    style={{
                      fontFamily: t.font === "archivo" ? "var(--font-archivo)" : t.font === "public" ? "var(--font-public)" : "var(--font-jetbrains)",
                      fontWeight: t.font === "archivo" ? 700 : 400,
                    }}
                  >
                    {t.sample}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tari.design.details.map((d) => (
                <li key={d} className="cs-reveal rounded-full border border-rule-strong px-4 py-2 text-sm">
                  {d}
                </li>
              ))}
            </ul>
          </section>

          {/* performance + tech */}
          <section id="build" className="scroll-mt-28 border-t border-rule py-[clamp(4rem,8vw,7rem)]">
            <Eyebrow n="10">Performance and technology</Eyebrow>
            <H2>Quick on every connection.</H2>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {tari.performance.map((p, i) => (
                <li key={p.title} className="cs-reveal rounded-[1.4rem] p-6" style={{ background: `color-mix(in oklab, var(--${lines[i + 3].id}) 14%, transparent)` }}>
                  <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.015em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {tari.tech.map((t) => (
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
            <p className="cs-reveal relative font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-70">
              End of the line
            </p>
            <h2 className="cs-reveal relative mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]">
              Building something people need to trust?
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
            © {new Date().getFullYear()} CODA · Citizen Of Digital Age. Screenshots show test data; personal details have been blurred.
          </p>
        </section>
      </main>
    </div>
  );
}
