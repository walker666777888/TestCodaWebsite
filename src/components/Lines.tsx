"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lines, type Line } from "@/lib/site";

function Panel({ line, index }: { line: Line; index: number }) {
  const fg = line.onColor === "light" ? "#ffffff" : "#0c1120";
  const c = `var(--${line.id})`;
  return (
    <article
      className="line-panel sticky flex transform-gpu will-change-transform min-h-[78svh] w-full shrink-0 flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-9 lg:static lg:h-[min(78svh,760px)] lg:min-h-0 lg:w-[min(74vw,1080px)] lg:rounded-[2.25rem] lg:p-12"
      style={{ background: `var(--${line.id})`, color: fg, top: `calc(5rem + ${index * 0.9}rem)` }}
      aria-labelledby={`line-${line.id}`}
    >
      {/* full-bleed photograph, toned to the line colour (duotone): darks stay deep, lights take the line's hue */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://images.unsplash.com/photo-${line.photo}?auto=format&fit=crop&w=1400&q=75`}
          srcSet={[800, 1400, 2000].map((w) => `https://images.unsplash.com/photo-${line.photo}?auto=format&fit=crop&w=${w}&q=75 ${w}w`).join(", ")}
          sizes="(min-width: 1024px) 74vw, 100vw"
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="low"
          className="line-photo absolute inset-0 h-full w-full scale-110 transform-gpu object-cover grayscale contrast-[1.15] mix-blend-multiply will-change-transform"
        />
        {/* scrims in the line colour keep every word readable: solid under the copy, open where the photo leads */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background: `linear-gradient(180deg, ${c} 0%, color-mix(in srgb, ${c} 82%, transparent) 38%, color-mix(in srgb, ${c} 35%, transparent) 62%, ${c} 92%)`,
          }}
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background: `linear-gradient(90deg, ${c} 0%, ${c} 24%, color-mix(in srgb, ${c} 55%, transparent) 50%, transparent 78%), linear-gradient(0deg, ${c} 0%, ${c} 16%, transparent 44%)`,
          }}
        />
      </div>

      <div className="relative flex items-center gap-3">
        <span
          className="inline-flex h-9 min-w-14 items-center justify-center rounded-full px-3 font-mono text-sm font-semibold"
          style={{ background: fg, color: `var(--${line.id})` }}
        >
          {line.code}
        </span>
      </div>

      <h3
        id={`line-${line.id}`}
        className="relative mt-6 max-w-[12ch] font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:85%]"
      >
        {line.name}
      </h3>
      <p className="relative mt-5 max-w-[34ch] text-[1.05rem] leading-relaxed opacity-90 lg:text-lg">{line.pitch}</p>
      <a
        href={`/services/${line.slug}`}
        className="relative mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border-2 px-5 text-[0.95rem] font-bold transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5"
        style={{ borderColor: fg }}
      >
        Explore {line.name}
        <span aria-hidden="true">&rarr;</span>
      </a>

      {/* the route: stops along the line */}
      <div className="relative mt-auto pt-10">
        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-4 sm:gap-2">
          {line.stops.map((s, i) => (
            <li key={s} className="line-stop relative flex items-start gap-4 sm:flex-col sm:gap-4">
              {i < line.stops.length - 1 && (
                // dot centre (12px) to the next dot centre, across the 1rem / 0.5rem gap
                <span
                  aria-hidden="true"
                  className="line-seg absolute left-[9px] top-3 h-[calc(100%+1rem)] w-1.5 origin-top sm:left-3 sm:top-[9px] sm:h-1.5 sm:w-[calc(100%+0.5rem)] sm:origin-left"
                  style={{ background: fg }}
                />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 size-6 shrink-0 rounded-full border-[5px]"
                style={{ borderColor: fg, background: `var(--${line.id})` }}
              />
              <span className="pt-0.5 text-[0.98rem] font-medium leading-snug sm:pt-0">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function Lines() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const reduce = prefersReducedMotion();

      mm.add("(min-width: 1024px)", () => {
        const track = root.current!.querySelector<HTMLElement>(".lines-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current!.querySelector(".lines-pin"),
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            // Lenis already smooths the scroll; a second lag on top makes the ride overshoot and the release snap
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        if (reduce) return;

        gsap.utils.toArray<HTMLElement>(".line-panel").forEach((panel) => {
          const segs = panel.querySelectorAll(".line-seg");
          const photo = panel.querySelector(".line-photo");
          // the route draws itself left to right, stop to stop, as the panel slides in (the stops stay put)
          gsap.fromTo(segs, { scaleX: 0 }, {
            scaleX: 1,
            ease: "none",
            stagger: 1,
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left 85%", end: "left 25%", scrub: true },
          });
          // the photo drifts a little slower than the panel: depth without moving the copy
          gsap.fromTo(photo, { xPercent: 5 }, {
            xPercent: -5,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
          });
          gsap.fromTo(panel, { rotate: 2.5, y: 30 }, {
            rotate: 0,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left right", end: "left 40%", scrub: true },
          });
        });
      });

      mm.add("(max-width: 1023.98px)", () => {
        if (reduce) return;
        gsap.utils.toArray<HTMLElement>(".line-panel").forEach((panel) => {
          const segs = panel.querySelectorAll(".line-seg");
          const isRow = window.matchMedia("(min-width: 640px)").matches;
          gsap.fromTo(segs, isRow ? { scaleX: 0 } : { scaleY: 0 }, {
            ...(isRow ? { scaleX: 1 } : { scaleY: 1 }),
            ease: "none",
            stagger: 1,
            scrollTrigger: { trigger: panel, start: "top 80%", end: "top 30%", scrub: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  // refresh after fonts load so pin distances are right
  useGSAP(() => {
    // pin distances depend on fonts and photos: measure once they have all landed, so nothing shifts mid-scroll
    let dead = false;
    const refresh = () => !dead && ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    const imgs = Array.from(root.current?.querySelectorAll<HTMLImageElement>(".line-photo") ?? []);
    Promise.all(imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()))).then(refresh);
    if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
    return () => {
      dead = true;
      window.removeEventListener("load", refresh);
    };
  });

  return (
    <section ref={root} id="lines" aria-labelledby="lines-title" className="relative">
      <div className="lines-pin relative lg:flex lg:h-[100svh] lg:items-center lg:overflow-hidden">
        <div className="lines-track gutter flex will-change-transform flex-col gap-5 pb-16 lg:flex-row lg:items-center lg:gap-8 lg:pb-0 lg:pr-[12vw]">
          <div className="flex shrink-0 flex-col justify-center pb-8 pt-4 lg:w-[min(36vw,520px)] lg:pb-0 lg:pr-6 lg:pt-0">
            <h2 id="lines-title" className="font-display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:85%]">
              Six lines.
              <br />
              One network.
            </h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-ink-2">
              Every capability we run is a line on the same map. Ride one, or connect them all. The value lives at the
              interchanges.
            </p>
            <p className="mt-8 hidden items-center gap-2 text-sm font-medium text-ink-3 lg:flex" aria-hidden="true">
              Scroll to ride the lines <ArrowRight className="size-3.5" />
            </p>
          </div>
          {lines.map((l, i) => (
            <Panel key={l.id} line={l} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
