"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { principles, route } from "@/lib/site";

const stationColors = ["var(--l1)", "var(--l2)", "var(--l6)", "var(--l4)"];
const routeColors = ["var(--l1)", "var(--l3)", "var(--l2)", "var(--l5)", "var(--l6)"];
// the manifesto's lines, in order (amber last: it's the hardest to read as text)
const ROUTE_IDS = ["l1", "l2", "l3", "l4", "l6", "l5"];


export function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // statement: the section holds while a little CODA train runs each line and the words pop up
      // behind it. Then the copy acts itself out: "website" is struck through, "leave." tips over and
      // walks off, "network" becomes a sticker, and "compounds" climbs a growth curve.
      // autoSplit re-splits (and rebuilds this timeline) when fonts load or the width changes the line breaks.
      const pinEl = q(".m-pin")[0];
      const train = q(".m-train")[0];
      const split = SplitText.create(q(".manifesto"), {
        type: "lines,words,chars",
        mask: "lines",
        linesClass: "m-line",
        wordsClass: "m-word",
        autoSplit: true,
        onSplit: (self) => {
          const base = pinEl.getBoundingClientRect();
          const box = (el: Element) => {
            const r = el.getBoundingClientRect();
            return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
          };
          const tw = train.offsetWidth;
          const th = train.offsetHeight;
          // each line's real text span (line divs are full width, so measure from its words)
          const rows = self.lines.map((line) => {
            const words = (self.words as HTMLElement[]).filter((w) => line.contains(w));
            const first = box(words[0]);
            const last = box(words[words.length - 1]);
            return { words, x: first.x, y: first.y, h: first.h, w: last.x + last.w - first.x };
          });
          // when (in timeline time) the train reaches an element: row index + how far along the row it sits
          const at = (el: Element) => {
            const i = rows.findIndex((r) => r.words.some((w) => el.contains(w) || w.contains(el)));
            const r = rows[Math.max(0, i)];
            return Math.max(0, i) + (box(el).x - r.x) / r.w;
          };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "center center",
              end: () => `+=${window.innerHeight * 1.8}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          rows.forEach((r, i) => {
            // each line is a line of the network: the train wears its colour, and the words it lays down
            // arrive in that colour before settling to ink
            const colour = `var(--${ROUTE_IDS[i % ROUTE_IDS.length]})`;
            tl.set(train, { x: r.x - tw, y: r.y + r.h - th * 0.55, "--tc": colour }, i)
              .to(train, { opacity: 1, duration: 0.06 }, i)
              .to(train, { x: r.x + r.w, duration: 1, ease: "none" }, i);
            r.words.forEach((w) => {
              w.style.setProperty("--wc", colour);
              tl.from(w, { yPercent: 150, rotate: gsap.utils.random(-16, 16, 1), duration: 0.3, ease: "back.out(2.6)" }, at(w) + 0.04).fromTo(
                w,
                { "--w": 0 },
                { "--w": 1, duration: 0.6, ease: "power1.in" },
                at(w) + 0.3,
              );
            });
          });
          // off it goes
          tl.to(train, { x: "+=140", opacity: 0, duration: 0.3, ease: "power2.in" }, rows.length);

          // the four words that act out the sentence, found after splitting (wrapper spans confuse line detection)
          const word = (text: string) => (self.words as HTMLElement[]).find((w) => w.textContent?.trim() === text)!;
          const strike = word("website");
          const leave = word("leave.");
          const pill = word("network");
          const key = word("compounds");
          strike.classList.add("m-strike");
          leave.classList.add("m-leave");
          pill.classList.add("m-pill");
          tl.fromTo(strike, { "--s": 0 }, { "--s": 1, duration: 0.3, ease: "power2.inOut" }, at(strike) + 0.35)
            .fromTo(leave, { rotate: 0, opacity: 1 }, { rotate: 6, opacity: 0.85, duration: 0.4, ease: "back.out(2.5)" }, at(leave) + 0.45)
            .fromTo(pill, { "--p": 0 }, { "--p": 1, duration: 0.3, ease: "back.out(2.2)" }, at(pill) + 0.3);
          // "compounds" climbs a growth curve, each letter catching one of the six line colours
          const keyChars = (self.chars as HTMLElement[]).filter((c) => key.contains(c));
          keyChars.forEach((c, i) => {
            c.classList.add("m-kchar");
            c.style.setProperty("--kc", `var(--${ROUTE_IDS[Math.floor((i * ROUTE_IDS.length) / keyChars.length)]})`);
          });
          tl.fromTo(
            keyChars,
            { yPercent: 0, "--k": 0 },
            { yPercent: (i: number) => -(Math.pow(1.2, i) - 1) * 7, "--k": 1, duration: 0.3, stagger: 0.035, ease: "back.out(3)" },
            at(key) + 0.35,
          );
          // a beat with the whole statement settled before the page moves on
          tl.to({}, { duration: 0.4 });
          return tl;
        },
      });

      gsap.fromTo(
        q(".p-merge"),
        { drawSVG: "0%" },
        { drawSVG: "100%", stagger: 0.12, ease: "none", scrollTrigger: { trigger: q(".p-list")[0], start: "top 95%", end: "top 60%", scrub: true } },
      );

      // principles: each segment runs dot-centre to dot-centre and draws while its principle is being read
      q(".p-item").forEach((item) => {
        const seg = item.querySelector(".p-seg");
        if (seg) {
          gsap.fromTo(seg, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: item, start: "top 60%", end: "bottom 60%", scrub: true } });
        }
        const dot = item.querySelector(".p-dot");
        const body = item.querySelectorAll(".p-reveal");
        gsap.timeline({
          scrollTrigger: { trigger: item, start: "top 60%", toggleActions: "play none none reverse" },
        })
          .fromTo(dot, { scale: 0.6 }, { scale: 1, duration: 0.6, ease: "back.out(3)" })
          .fromTo(dot!.querySelector(".dot-fill"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 0)
          .fromTo(body, { opacity: 0.25, x: -14 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.06 }, 0);
      });

      // route of a build: current travels from station to station
      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 768px)", mob: "(max-width: 767.98px)" }, (ctx) => {
        const desk = ctx.conditions?.desk;
        // desktop: the route holds centre-screen and the current runs the whole line before the page moves on
        const tl = gsap.timeline({
          scrollTrigger: desk
            ? { trigger: q(".r-pin")[0], start: "center center", end: () => `+=${window.innerHeight * 1.6}`, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true }
            : { trigger: q(".r-wrap")[0], start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        });
        // station i lights at t = i, then its segment carries the current to station i + 1
        q(".r-stop").forEach((stop, i) => {
          const dot = stop.querySelector(".r-dot") as HTMLElement;
          const seg = stop.querySelector(".r-seg");
          tl.fromTo(dot, { scale: 0.7 }, { scale: 1, duration: 0.25, ease: "back.out(3)" }, i);
          tl.fromTo(dot.querySelector(".dot-fill"), { scale: 0 }, { scale: 1, duration: 0.25 }, i);
          tl.fromTo(stop.querySelectorAll(".r-text"), { opacity: 0.3 }, { opacity: 1, duration: 0.25 }, i);
          if (seg) tl.fromTo(seg, desk ? { scaleX: 0 } : { scaleY: 0 }, { ...(desk ? { scaleX: 1 } : { scaleY: 1 }), ease: "none", duration: 0.75 }, i + 0.25);
        });
        // a beat at the terminus before the pin lets go
        if (desk) tl.to({}, { duration: 0.6 });
      });

      return () => {
        split.revert();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="philosophy" aria-labelledby="philosophy-title" className="gutter relative py-[clamp(6rem,14vw,12rem)]">
      <h2 id="philosophy-title" className="sr-only">
        Philosophy
      </h2>
      <div className="m-pin relative">
        <p className="manifesto max-w-[22ch] font-display text-[clamp(2.1rem,5.6vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.035em] [font-stretch:90%]">
          Most agencies ship a website and leave. We build the network underneath it, so every release compounds on the last.
        </p>
        {/* the train that lays the words down (same build as the contact CTA's) */}
        <span
          aria-hidden="true"
          className="m-train pointer-events-none absolute left-0 top-0 z-10 flex h-[0.42em] w-[1.35em] items-center justify-center gap-[0.09em] rounded-full border-[0.06em] border-ink bg-[var(--tc,var(--signal))] text-[clamp(2.1rem,5.6vw,5.4rem)] transition-[background-color] duration-300 opacity-0 shadow-[0_0.12em_0.25em_-0.12em_rgb(0_0_0/0.5)]"
        >
          <span className="size-[0.085em] rounded-full bg-ink" />
          <span className="size-[0.085em] rounded-full bg-ink" />
          <span className="size-[0.085em] rounded-full bg-ink" />
        </span>
      </div>

      <div className="mt-[clamp(5rem,10vw,9rem)] grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h3 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]">
            System-first.
            <br />
            Built to compound.
          </h3>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-ink-2">
            Four rules every CODA build runs on, from the first sketch to the thousandth deploy.
          </p>
        </div>

        <ol className="p-list relative mt-20 lg:mt-0">
          {/* lines run in from the right and merge into one rail: the compounding, drawn */}
          <svg aria-hidden="true" className="absolute -top-32 left-0 h-32 w-32 overflow-visible" viewBox="0 0 128 128" fill="none">
            {[...stationColors].reverse().map((c, ri) => {
              const i = stationColors.length - 1 - ri;
              // the first line is the rail itself; the others run in from the right, then turn 45° into it
              const y = 8 + (i - 1) * 30;
              const d = i === 0 ? "M16 0 V152" : `M190 ${y} H56 L16 ${y + 40} V152`;
              return (
                <path
                  key={c}
                  className="p-merge"
                  d={d}
                  stroke={c}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
          {principles.map((p, i) => (
            <li key={p.title} className="p-item relative grid grid-cols-[32px_1fr] gap-6 pb-14 last:pb-0 sm:gap-8">
              {i < principles.length - 1 && (
                <>
                  <span aria-hidden="true" className="absolute left-[13px] top-6 h-full w-1.5 bg-rule" />
                  <span aria-hidden="true" className="p-seg absolute left-[13px] top-6 h-full w-1.5 origin-top" style={{ background: stationColors[i] }} />
                </>
              )}
              <span
                aria-hidden="true"
               
                className="p-dot relative z-10 mt-2 size-8 overflow-hidden rounded-full border-[6px] border-ink bg-station"
              >
                <span className="dot-fill absolute inset-0 rounded-full" style={{ backgroundColor: stationColors[i] }} />
              </span>
              <div>
                <h4 className="p-reveal font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">{p.title}</h4>
                <p className="p-reveal mt-3 max-w-[48ch] text-[1.05rem] leading-relaxed text-ink-2">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* the route of a build: pinned on desktop while the line runs */}
      <div className="r-pin mt-[clamp(6rem,12vw,11rem)]">
        <h3 className="max-w-[18ch] font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
          The route every build rides.
        </h3>
        <div className="r-wrap relative mt-12 md:mt-16">
          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {route.map((r, i) => (
              <li key={r.name} className="r-stop relative grid grid-cols-[32px_1fr] gap-6 md:grid-cols-1 md:gap-5">
                {i < route.length - 1 && (
                  <>
                    {/* dot centre (16px) to the next dot centre: across the 2.5rem / 1.5rem gap */}
                    <span aria-hidden="true" className="absolute left-[13px] top-4 h-[calc(100%+2.5rem)] w-1.5 bg-rule md:left-4 md:top-[13px] md:h-1.5 md:w-[calc(100%+1.5rem)]" />
                    <span aria-hidden="true" className="r-seg absolute left-[13px] top-4 h-[calc(100%+2.5rem)] w-1.5 origin-top md:left-4 md:top-[13px] md:h-1.5 md:w-[calc(100%+1.5rem)] md:origin-left" style={{ background: routeColors[i] }} />
                  </>
                )}
                <span
                  aria-hidden="true"
                 
                  className="r-dot relative z-10 size-8 overflow-hidden rounded-full border-[6px] border-ink bg-station"
                >
                  <span className="dot-fill absolute inset-0 rounded-full" style={{ backgroundColor: routeColors[i] }} />
                </span>
                <div className="r-text">
                  <h4 className="font-display text-2xl font-bold tracking-[-0.025em]">{r.name}</h4>
                  <p className="mt-2 max-w-[30ch] text-[0.98rem] leading-relaxed text-ink-2">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
