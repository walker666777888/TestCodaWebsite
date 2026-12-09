"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, requestRefresh } from "@/lib/gsap";
import { principles, route } from "@/lib/site";

const stationColors = ["var(--l1)", "var(--l2)", "var(--l6)", "var(--l4)"];
// the line each stage of the route wears: blue, purple, red-orange, amber, green
const ROUTE_STOPS = ["l1", "l3", "l2", "l5", "l6"];

// the manifesto's lines, in order (amber last: it's the hardest to read as text)
const ROUTE_IDS = ["l1", "l2", "l3", "l4", "l6", "l5"];

// the metro map the route is drawn on: the line staircases down and to the right, one level per stage. Each stage's
// station sits mid-way along a level; between levels the line bends away at 45 degrees.
const MAP_SEG = 640; // length of a level
const MAP_DIAG = 280; // run (and drop) of a bend
const MAP_PAD = 140;
const MAP_TOP = 300;
const MAP_VERTS: [number, number][] = ROUTE_STOPS.flatMap((_, k) => {
  const x = MAP_PAD + k * (MAP_SEG + MAP_DIAG);
  const y = MAP_TOP + k * MAP_DIAG;
  return [[x, y], [x + MAP_SEG / 2, y], [x + MAP_SEG, y]] as [number, number][];
});
const MAP_STATIONS = ROUTE_STOPS.map((_, k) => MAP_VERTS[k * 3 + 1]);
const MAP_END = MAP_VERTS[MAP_VERTS.length - 1];
const MAP = {
  w: MAP_END[0] + MAP_PAD + 120,
  h: MAP_END[1] + 340,
};
/** the line through vertices a to b (inclusive) */
const mapPath = (a: number, b: number) => `M${MAP_VERTS.slice(a, b + 1).map(([x, y]) => `${x} ${y}`).join(" L")}`;
// the coloured legs: each runs from the previous station to the next, wearing the colour of the stage it arrives at
// (the last one carries on to the terminus)
const MAP_LEGS = [
  { from: 0, to: 1, stop: 0 },
  { from: 1, to: 4, stop: 1 },
  { from: 4, to: 7, stop: 2 },
  { from: 7, to: 10, stop: 3 },
  { from: 10, to: 13, stop: 4 },
  { from: 13, to: 14, stop: 4 },
];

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
      let splits = 0;
      const split = SplitText.create(q(".manifesto"), {
        // words only: just "compounds" needs letters, split on its own below (whole-paragraph chars meant ~150 extra nodes)
        type: "lines,words",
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
              refreshPriority: 2,
              scrub: true,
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
              // each word is invisible until the train sets it down, with a small pop and a flash of its line's colour
              tl.from(w, { opacity: 0, scale: 0.94, rotate: gsap.utils.random(-8, 8, 1), duration: 0.3, ease: "back.out(2.6)" }, at(w) + 0.04).fromTo(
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
            .fromTo(leave, { rotate: 0, opacity: 1 }, { rotate: 6, opacity: 0.85, duration: 0.4, ease: "back.out(2.5)", immediateRender: false }, at(leave) + 0.45)
            .fromTo(pill, { "--p": 0 }, { "--p": 1, duration: 0.3, ease: "back.out(2.2)" }, at(pill) + 0.3);
          // "compounds" climbs a growth curve, each letter catching one of the six line colours
          // (the main split's revert restores the paragraph's original markup, which drops this inner split with it)
          const keyChars = SplitText.create(key, { type: "chars" }).chars as HTMLElement[];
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
          // a re-split (late font on a first visit, or a new width) rebuilt this pin: everything below must re-measure
          if (splits++ > 0) requestRefresh();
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

      // route of a build: a metro map the camera follows. The line staircases down and across a map much larger
      // than the window; the train rides it, the camera stays on the train, and each station lights up as it arrives.
      // Without motion the stages simply list.
      const frame = q(".r-frame")[0] as HTMLElement;
      const view = q(".map-view")[0] as HTMLElement;
      const world = q(".map-world")[0] as HTMLElement;
      const trackEl = q(".map-track")[0] as unknown as SVGPathElement;
      const legs = q(".map-leg") as unknown as SVGPathElement[];
      const trainEl = q(".map-train")[0] as unknown as SVGGElement;
      const trainBody = trainEl.querySelector("rect") as SVGRectElement;
      const stns = q(".map-stn") as HTMLElement[];
      frame.dataset.deck = "on";

      const total = trackEl.getTotalLength();
      const legLen = legs.map((l) => l.getTotalLength());
      const legStart = legLen.map((_, i) => legLen.slice(0, i).reduce((a, b) => a + b, 0));
      legs.forEach((l, i) => {
        l.style.strokeDasharray = `${legLen[i]}`;
        l.style.strokeDashoffset = `${legLen[i]}`;
      });

      // the train (and its colour) and the camera are all driven from one number: how far along the line it is
      const ride = { p: 0 };
      let colourIdx = -1;
      const render = () => {
        const at = ride.p * total;
        const pt = trackEl.getPointAtLength(at);
        const ahead = trackEl.getPointAtLength(Math.min(total, at + 2));
        const behind = trackEl.getPointAtLength(Math.max(0, at - 2));
        const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
        trainEl.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${angle})`);
        legs.forEach((l, i) => {
          l.style.strokeDashoffset = `${legLen[i] * (1 - Math.min(1, Math.max(0, (at - legStart[i]) / legLen[i])))}`;
        });
        let idx = 0;
        legStart.forEach((s, i) => {
          if (at >= s - 0.5) idx = i;
        });
        if (idx !== colourIdx) {
          colourIdx = idx;
          trainBody.style.fill = `var(--${ROUTE_STOPS[MAP_LEGS[idx].stop]})`;
        }
        // the camera keeps the train a little above centre (the labels hang below the line), and never shows past the map's edge
        const vw = view.clientWidth;
        const vh = view.clientHeight;
        // on a narrow screen the train rides near the left edge, so the label that hangs to its right has room
        const x = Math.min(0, Math.max(vw - MAP.w, vw * (vw < 640 ? 0.12 : 0.5) - pt.x));
        const y = Math.min(0, Math.max(vh - MAP.h, vh * 0.34 - pt.y));
        world.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      };

      gsap.set(stns.map((s) => s.querySelector(".dot-fill")), { scale: 0 });
      gsap.set(stns.map((s) => s.querySelector(".map-label")), { opacity: 0.2, y: 12 });

      const deck = gsap.timeline({
        onUpdate: render,
        scrollTrigger: { trigger: q(".r-pin")[0], start: "center center+=40", end: () => `+=${window.innerHeight * 5}`, pin: true, refreshPriority: 1, scrub: true, invalidateOnRefresh: true },
      });
      stns.forEach((stn, i) => {
        const to = (legStart[i] + legLen[i]) / total;
        deck.to(ride, { p: to, duration: i === 0 ? 1.2 : 1.7, ease: "power1.inOut" });
        const arrive = deck.duration() - 0.3;
        deck
          .fromTo(stn.querySelector(".dot-fill"), { scale: 0 }, { scale: 1, duration: 0.35, ease: "back.out(3)" }, arrive)
          .fromTo(stn.querySelector(".map-label"), { opacity: 0.2, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, arrive)
          .to({}, { duration: 0.7 });
      });
      // on to the end of the line
      deck.to(ride, { p: 1, duration: 1, ease: "power1.inOut" }).to({}, { duration: 0.5 });
      render();

      return () => {
        split.revert();
        deck.scrollTrigger?.kill();
        deck.kill();
        world.style.transform = "";
        delete frame.dataset.deck;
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

      {/* the route of a build: a metro map the camera follows, the train riding the line from station to station */}
      <div className="r-pin mt-[clamp(6rem,12vw,11rem)]">
        <h3 className="max-w-[18ch] font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-stretch:85%]">
          The route every build rides.
        </h3>
        {/* the frame carries data-deck="on" once the map version is running; until then (and with reduced motion) the stages are a plain list */}
        <div className="r-frame relative mt-8 md:mt-12">
          <ol className="border-t border-rule [[data-deck=on]_&]:sr-only">
            {route.map((r, i) => (
              <li key={r.name} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6 md:grid-cols-[5rem_minmax(0,14rem)_1fr] md:items-baseline">
                <span className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="font-display text-2xl font-bold tracking-[-0.025em]">{r.name}</h4>
                <p className="col-start-2 mt-2 max-w-[44ch] leading-relaxed text-ink-2 md:col-start-3 md:mt-0">{r.body}</p>
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="map-view relative hidden h-[min(29rem,60svh)] overflow-hidden rounded-[2rem] border border-rule bg-ground-2 [[data-deck=on]_&]:block">
            <div
              className="map-world absolute left-0 top-0 will-change-transform"
              style={{
                width: MAP.w,
                height: MAP.h,
                backgroundImage: "radial-gradient(circle, var(--rule-strong) 1.6px, transparent 1.8px)",
                backgroundSize: "44px 44px",
              }}
            >
              <svg width={MAP.w} height={MAP.h} viewBox={`0 0 ${MAP.w} ${MAP.h}`} className="absolute inset-0 overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path className="map-track" d={mapPath(0, MAP_VERTS.length - 1)} stroke="var(--rule-strong)" strokeWidth={14} />
                {MAP_LEGS.map((leg, i) => (
                  <path key={i} className="map-leg" d={mapPath(leg.from, leg.to)} stroke={`var(--${ROUTE_STOPS[leg.stop]})`} strokeWidth={14} />
                ))}
                {/* the terminus, as at the foot of the contact section: a bar across the end of the line */}
                <path d={`M${MAP_END[0]} ${MAP_END[1] - 30} V${MAP_END[1] + 30}`} stroke="var(--ink)" strokeWidth={14} />
                <g className="map-train">
                  <rect x={-26} y={-14} width={52} height={28} rx={14} stroke="var(--ink)" strokeWidth={3.5} style={{ fill: `var(--${ROUTE_STOPS[0]})` }} />
                  {[-11, 0, 11].map((dx) => (
                    <circle key={dx} cx={dx} cy={0} r={3.2} fill="var(--ink)" stroke="none" />
                  ))}
                </g>
              </svg>

              {MAP_STATIONS.map(([x, y], i) => (
                <div key={route[i].name} className="map-stn absolute" style={{ left: x, top: y }}>
                  <span className="absolute left-0 top-0 size-9 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[7px] border-ink bg-station">
                    <span className="dot-fill absolute inset-0 rounded-full" style={{ backgroundColor: `var(--${ROUTE_STOPS[i]})` }} />
                  </span>
                  <div className="map-label absolute left-[-1.25rem] top-9 w-[17rem] md:w-[22rem]">
                    <h4 className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:85%]">
                      {route[i].name}
                      <span style={{ color: `var(--${ROUTE_STOPS[i]})` }}>.</span>
                    </h4>
                    <p className="mt-3 max-w-[28ch] text-[1.05rem] leading-snug text-ink-2">{route[i].body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
