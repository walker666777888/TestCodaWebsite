"use client";

import { useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { gsap, SplitText, useGSAP, onReady, prefersReducedMotion } from "@/lib/gsap";
import { heroLines, heroStations, roundedPath } from "@/lib/geometry";
import { MagneticButton } from "./MagneticButton";
import { Latency } from "./Latency";
import { StreamField } from "./StreamField";
import { TubeField } from "./TubeField";
import { MapField } from "./MapField";

/**
 * Hero background style.
 * "map":     the network as a raised 3D model on a tilted plane with real shadows (Three.js)
 * "tubes":   glowing 3D glass tubes in depth with travelling light (Three.js)
 * "streams": particle streams of light along the routes
 * "lines":   the original solid transit lines with trains
 */
type Background = "map" | "tubes" | "streams" | "lines";
const BACKGROUND = "map" as Background;

function NetworkSvg({ className, viewBox, mode }: { className: string; viewBox: string; mode: Background }) {
  const streams = mode === "streams";
  const tubes = mode === "tubes";
  return (
    <svg className={className} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* in streams mode the routes are hairline guides under the light */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={streams ? 0.28 : 1} display={tubes ? "none" : undefined}>
        {heroLines.map((l) => (
          <path
            key={l.id}
            className="net-line"
            d={roundedPath(l.pts, 44)}
            stroke={`var(--${l.id})`}
            strokeWidth={streams ? 1.25 : 14}
          />
        ))}
      </g>

      {mode === "lines" &&
        heroLines.map((l) => (
          <g key={`t-${l.id}`} className="net-train" data-line={l.id} opacity={0}>
            <rect x={-17} y={-6} width={34} height={12} rx={6} fill="var(--station)" stroke="var(--ink)" strokeWidth={2.5} />
          </g>
        ))}

      {heroStations.map((s, i) => (
        <g key={i} className="net-station" display={tubes ? "none" : undefined} style={{ transformOrigin: `${s.x}px ${s.y}px` }}>
          <circle cx={s.x} cy={s.y} r={streams ? 7 : 11} fill="var(--station)" stroke="var(--ink)" strokeWidth={streams ? 2.5 : 4} />
          {s.label && (
            <text
              x={s.anchor === "start" ? s.x + 24 : s.x}
              y={s.y + (s.dy ?? 0)}
              textAnchor={s.anchor ?? "middle"}
              className="fill-ink-2 font-mono"
              fontSize={13}
              letterSpacing={1.5}
            >
              {s.label}
            </text>
          )}
        </g>
      ))}

      {/* the interchange */}
      <g className="net-hub" style={{ transformOrigin: "1150px 400px" }}>
        <rect x={1044} y={368} width={212} height={64} rx={32} fill="var(--station)" stroke="var(--ink)" strokeWidth={5} />
        <text x={1150} y={411} textAnchor="middle" className="fill-ink font-display" fontSize={34} fontWeight={800} letterSpacing={-1}>
          CODA.
        </text>
      </g>
      <text x={1276} y={392} className="net-hub-label fill-ink-2 font-display" fontSize={14} fontWeight={500}>
        Interchange
      </text>
      <text x={1276} y={414} className="net-hub-label fill-ink font-display" fontSize={17} fontWeight={600}>
        Citizen Of Digital Age
      </text>
    </svg>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = prefersReducedMotion();

      // lines clip their words, with room below for descenders (g, y) so nothing is cut
      const split = new SplitText(q(".hero-title"), { type: "lines,words,chars", linesClass: "split-line", charsClass: "hero-char" });

      if (reduce) return () => split.revert();

      gsap.set(split.words, { yPercent: 120 });
      gsap.set(q(".hero-fade"), { opacity: 0, y: 24 });

      const intro = gsap.timeline({ paused: true });
      intro
        .to(split.words, { yPercent: 0, duration: 1.3, stagger: 0.045 }, 0.15)
        .to(q(".hero-fade"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.6);
      // the clip only exists for the rise; once the words have landed, lift it so g and y keep their tails
      intro.call(() => split.lines.forEach((l) => ((l as HTMLElement).style.overflow = "visible")), undefined, 1.6);

      // hover: a word's letters hop up in a wave, flashing that word's line colour, then spring home
      const fine = window.matchMedia("(pointer: fine)").matches;
      const css = getComputedStyle(document.documentElement);
      const wordColours = ["--l1", "--l2", "--l3", "--l6"].map((v) => css.getPropertyValue(v).trim());
      const waves = new Map<Element, gsap.core.Timeline>();
      const onWord = (word: Element, i: number) => () => {
        if (waves.get(word)?.isActive()) return;
        const letters = word.querySelectorAll(".hero-char");
        const tl = gsap
          .timeline()
          .to(letters, {
            yPercent: -16,
            rotate: () => gsap.utils.random(-7, 7),
            color: wordColours[i % wordColours.length],
            duration: 0.28,
            ease: "back.out(3)",
            stagger: 0.035,
          })
          .to(letters, { yPercent: 0, rotate: 0, duration: 0.7, ease: "elastic.out(1, 0.35)", stagger: 0.035 }, 0.22)
          .to(letters, { color: "", duration: 0.5, stagger: 0.035, clearProps: "color" }, 0.55);
        waves.set(word, tl);
      };
      const handlers = fine ? split.words.map((w, i) => {
        const h = onWord(w, i);
        w.addEventListener("pointerenter", h);
        return () => w.removeEventListener("pointerenter", h);
      }) : [];

      // only the visible map (desktop full-bleed or mobile block) gets animated
      const mm = gsap.matchMedia();
      const buildMap = (map: Element) => {
        // the 3D backgrounds draw their own network; there is no SVG map to animate
        if (!map.querySelector(".net-hub")) return;
        const m = gsap.utils.selector(map);
        const lineEls = m(".net-line");
        const trains = m(".net-train");

        gsap.set(lineEls, { drawSVG: "0%" });
        gsap.set(m(".net-station, .net-hub"), { scale: 0 });
        gsap.set(m(".net-hub-label"), { opacity: 0 });

        const trainTweens: gsap.core.Tween[] = [];
        const startTrains = () => {
          trains.forEach((t, i) => {
            const id = (t as unknown as SVGGElement).dataset.line!;
            const path = map.querySelector<SVGPathElement>(`.net-line[stroke="var(--${id})"]`);
            if (!path) return;
            gsap.set(t, { opacity: 1 });
            trainTweens.push(
              gsap.to(t, {
                motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true },
                duration: path.getTotalLength() / 150,
                ease: "none",
                repeat: -1,
                delay: (i % 6) * 0.35,
              }),
            );
          });
        };

        const tl = gsap.timeline({ paused: true });
        tl.to(lineEls, { drawSVG: "100%", duration: 1.8, ease: "power3.inOut", stagger: 0.08 }, 0)
          .to(m(".net-hub"), { scale: 1, duration: 0.9, ease: "back.out(2.2)" }, 0.7)
          .to(m(".net-station"), { scale: 1, duration: 0.6, ease: "back.out(3)", stagger: 0.05 }, 0.9)
          .to(m(".net-hub-label"), { opacity: 1, duration: 0.6 }, 1.2)
          .add(startTrains, 1.4);

        const offMap = onReady(() => tl.play());

        // trains stop when the hero leaves the screen
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            onLeave: () => trainTweens.forEach((tw) => tw.pause()),
            onEnterBack: () => trainTweens.forEach((tw) => tw.resume()),
          },
        });
        return () => {
          offMap();
          st.kill();
        };
      };
      mm.add("(min-width: 1024px)", () => buildMap(q(".map-desktop")[0]));
      mm.add("(max-width: 1023.98px)", () => buildMap(q(".map-mobile")[0]));

      const off = onReady(() => intro.play());

      // scroll out: the copy drifts up a little slower than the page (one composited layer, no repaint)
      gsap.to(q(".hero-copy"), {
        y: () => -window.innerHeight * 0.12,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });

      return () => {
        off();
        handlers.forEach((h) => h());
        waves.forEach((t) => t.kill());
        mm.revert();
        split.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 lg:block lg:min-h-[max(100svh,720px)]"
    >
      {/* desktop: full-bleed map */}
      <div className="hero-map map-desktop pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        {BACKGROUND !== "map" && <div className="map-grid absolute inset-0" />}
        {BACKGROUND === "streams" && <StreamField viewBox={[0, 0, 1600, 900]} />}
        {BACKGROUND === "tubes" && <TubeField viewBox={[0, 0, 1600, 900]} />}
        {BACKGROUND === "map" && <MapField viewBox={[0, 0, 1600, 900]} />}
        {BACKGROUND !== "map" && <NetworkSvg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" mode={BACKGROUND} />}
      </div>

      <div className="hero-copy gutter relative flex flex-col will-change-transform lg:absolute lg:inset-x-0 lg:bottom-[clamp(2rem,6vh,4.5rem)]">
        <h1 className="hero-title font-display text-balance max-w-[11ch] text-[clamp(3.1rem,11.5vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.035em] [font-stretch:85%] lg:max-w-[9.5ch] lg:text-[clamp(4.5rem,8.4vw,9.5rem)]">
          Engineer your unfair advantage.
        </h1>

        <div className="mt-7 flex flex-col gap-7 lg:mt-9 lg:max-w-[46rem] lg:flex-row lg:items-end lg:gap-10">
          <p className="hero-fade text-pretty max-w-[38ch] text-[1.075rem] leading-relaxed text-ink-2 lg:text-lg">
            We wire technology, design and growth into one network, so every build makes the next one faster, sharper
            and harder to catch.
          </p>
          <div className="hero-fade flex shrink-0 flex-wrap items-center gap-3">
            <MagneticButton href="#contact" variant="signal" dataOpenContact>
              Start a project <ArrowRight className="size-[1.1em]" strokeWidth={2.4} />
            </MagneticButton>
            <a
              href="#lines"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-[0.95rem] font-medium text-ink transition-colors hover:text-ink-2"
            >
              See the lines
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* line legend + live latency, desktop */}
      <div className="hero-fade gutter absolute left-0 top-[13rem] hidden lg:block [@media(max-height:760px)]:!hidden">
        <Latency />
      </div>

      {/* mobile + tablet: system codes, then the map under the copy */}
      <div aria-hidden="true" className="gutter mt-9 flex items-center justify-between font-mono text-[0.7rem] tracking-[0.12em] text-ink-2 lg:hidden">
        <span>SYS.CORE.INIT</span>
        <Latency />
      </div>
      <div className="hero-map map-mobile pointer-events-none relative mt-4 min-h-[42svh] flex-1 lg:hidden">
        {BACKGROUND !== "map" && <div className="map-grid absolute inset-0" />}
        {BACKGROUND === "streams" && <StreamField viewBox={[880, 20, 740, 860]} />}
        {BACKGROUND === "tubes" && <TubeField viewBox={[880, 20, 740, 860]} />}
        {BACKGROUND === "map" && <MapField viewBox={[880, 20, 740, 860]} />}
        {BACKGROUND !== "map" && <NetworkSvg className="absolute inset-0 h-full w-full" viewBox="880 20 740 860" mode={BACKGROUND} />}
      </div>
    </section>
  );
}
