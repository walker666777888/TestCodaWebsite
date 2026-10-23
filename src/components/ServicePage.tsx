"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- links home are full page loads on purpose: the home page runs its own scroll setup */

import { ArrowUpRight, Check } from "lucide-react";
import { lines, projects } from "@/lib/site";
import { services, type Service } from "@/lib/seo";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";
import { Cursor } from "./Cursor";
import { ContactModal } from "./ContactModal";
import { Faq } from "./Faq";
import { CaseBackdrop } from "./case-study/CaseBackdrop";
import { heroTheme, useCaseReady } from "./case-study/shared";

const steps = [
  { key: "Design", body: "We map the system first: the users, the screens, the data and how it fits together." },
  { key: "Build", body: "We build it in working increments you can see and use, not in one big reveal at the end." },
  { key: "Secure", body: "Access control, data separation and safe defaults are designed in from the start." },
  { key: "Host", body: "We deploy it, watch it and keep it fast, so launch is the start of the work, not the end." },
];

/** A service page: what is built, how, the work that proves it, and the questions a client asks first. */
export function ServicePage({ service }: { service: Service }) {
  useCaseReady();
  const line = lines.find((l) => l.id === service.line)!;
  const on = line.onColor;
  const others = services.filter((s) => s.slug !== service.slug);
  const work = service.work.map((href) => projects.find((p) => p.href === href)).filter(Boolean) as typeof projects;

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ContactModal />
      <Nav base="/" />

      <main id="main">
        {/* hero, in the colour of its line */}
        <section className="gutter relative overflow-hidden pb-[clamp(3rem,6vw,5rem)] pt-[7.5rem] sm:pt-36" style={heroTheme(`var(--${line.id})`, on)}>
          <CaseBackdrop lightText={on === "light"} />
          <div className="relative mx-auto max-w-[80rem]">
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-ink-2">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="hover:underline">Home</a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#lines" className="hover:underline">Services</a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">{line.name}</li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.8rem,8vw,7rem)] font-extrabold leading-[1.02] tracking-[-0.04em] [font-stretch:85%]">{service.h1}</h1>
            <p className="mt-8 max-w-[58ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-ink-2">{service.lead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="/#contact" data-open-contact className="inline-flex min-h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-base font-semibold text-ground">
                Start a project
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-signal text-signal-ink">
                  <ArrowUpRight className="size-5" />
                </span>
              </a>
              <a href="/#work" className="inline-flex min-h-14 items-center rounded-full border-2 border-current px-6 font-semibold">
                See our work
              </a>
            </div>
          </div>
        </section>

        {/* what gets built */}
        <section aria-labelledby="build-title" className="gutter py-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto max-w-[80rem]">
            <h2 id="build-title" className="max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              What we build.
            </h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-2">
              {service.build.map((b, i) => (
                <li key={b.title} className="rounded-[1.6rem] border border-rule bg-card p-7 sm:p-9">
                  <span className="font-mono text-xs font-bold text-ink-3">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.05] tracking-[-0.025em]">{b.title}</h3>
                  <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-2">{b.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">Who it is for</h3>
              <ul className="mt-5 grid gap-3 md:grid-cols-3">
                {service.for.map((f) => (
                  <li key={f} className="flex gap-3 rounded-2xl bg-ground-2 px-5 py-4 text-[1.02rem] font-medium leading-snug">
                    <Check className="mt-0.5 size-5 shrink-0" style={{ color: `var(--${line.id})` }} strokeWidth={3} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* how it is done: the same four steps as every case study */}
        <section aria-labelledby="how-title" className="gutter bg-ground-2 py-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto max-w-[80rem]">
            <h2 id="how-title" className="max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
              How we work: design, build, secure, host.
            </h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
              {steps.map((s, i) => (
                <li key={s.key} className="border-t-2 pt-5" style={{ borderColor: `var(--${line.id})` }}>
                  <span className="font-mono text-xs font-bold text-ink-3">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.6rem] font-extrabold tracking-[-0.025em]">{s.key}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* the work that proves it */}
        {work.length > 0 && (
          <section aria-labelledby="work-title" className="gutter py-[clamp(4rem,8vw,7rem)]">
            <div className="mx-auto max-w-[80rem]">
              <h2 id="work-title" className="max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
                Work that shows it.
              </h2>
              <ul className="mt-12 grid gap-5 md:grid-cols-3">
                {work.map((p) => {
                  const pl = lines.find((l) => l.id === p.line)!;
                  const ink = pl.onColor === "light" ? "#ffffff" : "#0c1120";
                  return (
                    <li key={p.slot}>
                      <a
                        href={p.href}
                        className="flex h-full flex-col rounded-[1.5rem] p-7 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5"
                        style={{ background: `var(--${pl.id})`, color: ink }}
                      >
                        <span className="self-start rounded-full border-2 border-current px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em]">Case study {p.caseNo ?? p.slot}</span>
                        <h3 className="mt-6 font-display text-[2rem] font-extrabold leading-[0.98] tracking-[-0.03em]">{p.title}</h3>
                        <p className="mt-2 text-[0.95rem] font-semibold opacity-85">{p.client}</p>
                        <p className="mt-3 leading-snug opacity-90">{p.summary}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-bold">
                          Read the case study <ArrowUpRight className="size-4" strokeWidth={2.5} />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <Faq faqs={service.faqs} title={`${line.name}: your questions.`} />

        {/* the other lines */}
        <section aria-labelledby="more-title" className="gutter pb-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto max-w-[80rem] border-t border-rule pt-12">
            <h2 id="more-title" className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.03em]">
              More from CODA
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((o) => {
                const ol = lines.find((l) => l.id === o.line)!;
                return (
                  <li key={o.slug}>
                    <a href={`/services/${o.slug}`} className="inline-flex min-h-12 items-center gap-3 rounded-full border border-rule-strong px-5 font-semibold transition-colors hover:border-ink">
                      <span aria-hidden="true" className="h-1.5 w-5 rounded-full" style={{ background: `var(--${ol.id})` }} />
                      {ol.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <Footer base="/" />
    </>
  );
}
