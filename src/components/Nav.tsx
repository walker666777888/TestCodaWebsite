"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { lines, nav, site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
// each section owns a line colour (the same mapping the route rail uses)
const navColors = ["var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)", "var(--l5)", "var(--l6)"];
const WASH = `linear-gradient(90deg, ${lines.map((l) => `var(--${l.id})`).join(", ")})`;
const PROGRESS = `linear-gradient(90deg, ${lines.map((l, i) => `var(--${l.id}) ${(i / lines.length) * 100}% ${((i + 1) / lines.length) * 100}%`).join(", ")})`;

/**
 * Navbar: open and airy over the hero; once the page moves it gathers into a floating capsule.
 * A coloured pill glides to whatever you hover and rests on the section you're in;
 * a six-line progress bar runs along the capsule's base.
 */
export function Nav({ base = "" }: { base?: string } = {}) {
  const [scrolled, setScrolled] = useState(false);
  // the ride is complete: the progress line has reached the end of the page
  const [arrived, setArrived] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const navEl = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const shine = useRef<HTMLSpanElement>(null);

  // scroll state + progress, once per frame at most
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, y / max) : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        // a little hysteresis so it doesn't flicker at the very bottom
        setArrived((was) => (was ? p > 0.985 : p > 0.997));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // which section is in view
  useEffect(() => {
    const els = nav.map((n) => document.querySelector<HTMLElement>(n.href)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(nav.findIndex((n) => n.href === `#${e.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.6 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  // full-screen menu on phones
  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      window.__lenis?.stop();
      html.style.overflow = "hidden";
    } else {
      if (html.dataset.ready === "true") window.__lenis?.start();
      html.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const lit = hover ?? active;
  const capsule = scrolled && !open;
  const lit6 = capsule && arrived;

  // arrival: a sheen sweeps the capsule, a colour wave runs through the links (each in its own line
  // colour), and the CODA full stop hops through all six colours before landing back on orange
  useEffect(() => {
    if (!lit6 || prefersReducedMotion() || !navEl.current) return;
    const css = getComputedStyle(document.documentElement);
    const palette = lines.map((l) => css.getPropertyValue(`--${l.id}`).trim());
    const links = navEl.current.querySelectorAll<HTMLElement>("ul a");
    const hop = dot.current;
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(shine.current, { xPercent: -120, opacity: 1 }, { xPercent: 420, duration: 1.1, ease: "power2.inOut" }, 0)
      .to(links, { color: (i: number) => css.getPropertyValue(navColors[i].slice(4, -1)).trim(), duration: 0.22, stagger: 0.08, ease: "power1.out" }, 0.15)
      .to(links, { color: "", duration: 0.5, stagger: 0.08, ease: "power1.inOut", clearProps: "color" }, 0.55);
    palette.forEach((c, i) => {
      tl.to(hop, { y: "-0.4em", backgroundColor: c, duration: 0.14, ease: "power2.out" }, 0.2 + i * 0.26).to(
        hop,
        { y: 0, duration: 0.12, ease: "power2.in" },
        0.34 + i * 0.26,
      );
    });
    tl.set(hop, { clearProps: "backgroundColor,transform" });
    return () => {
      tl.kill();
      gsap.set([hop, ...links], { clearProps: "all" });
    };
  }, [lit6]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
        <nav
          ref={navEl}
          aria-label="Primary"
          className={`pointer-events-auto relative isolate mx-auto flex h-16 items-center justify-between gap-4 overflow-hidden rounded-full border transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-[var(--ease-out)] ${
            capsule
              ? `max-w-[68rem] ${lit6 ? "border-transparent" : "border-rule"} bg-ground/45 pl-5 pr-2 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.45)] backdrop-blur-[48px] backdrop-saturate-[1.9]`
              : "max-w-[100rem] border-transparent bg-transparent px-[clamp(0.25rem,2.5vw,2.5rem)]"
          }`}
        >
          {/* logo: the full stop hops on hover */}
          <a href={`${base}#top`} className="group flex items-baseline font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:85%]" aria-label={`${site.name}, back to top`}>
            CODA
            <span ref={dot} className="ml-[0.04em] inline-block size-[0.24em] rounded-full bg-l2 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-[0.35em]" aria-hidden="true" />
          </a>

          {/* links with a gliding, colour-coded highlight */}
          <LayoutGroup>
            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex" onMouseLeave={() => setHover(null)}>
              {nav.map((item, i) => (
                <li key={item.href} className="relative">
                  {lit === i && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{ background: `color-mix(in oklab, ${navColors[i]} 16%, transparent)` }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <a
                    href={`${base}${item.href}`}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    aria-current={active === i ? "location" : undefined}
                    className={`relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.92rem] font-medium transition-colors duration-200 ${
                      lit === i ? "text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full transition-transform duration-300 ease-[var(--ease-spring)] ${lit === i ? "scale-100" : "scale-0"}`}
                      style={{ background: navColors[i] }}
                    />
                    <span className={`transition-transform duration-300 ease-[var(--ease-out)] ${lit === i ? "translate-x-0" : "-translate-x-[0.4rem]"}`}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              data-open-contact
              className="group hidden min-h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-[0.92rem] font-semibold text-ground transition-transform duration-300 active:scale-[0.97] sm:inline-flex"
            >
              Start a build
              <span className="relative inline-flex size-8 items-center justify-center rounded-full bg-signal text-signal-ink transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-[-45deg]">
                {/* end of the line: a beacon pings around the arrow, pointing at the one thing left to do */}
                {lit6 && <span aria-hidden="true" className="nav-beacon pointer-events-none absolute inset-0 rounded-full" />}
                <ArrowRight className="size-4" strokeWidth={2.4} />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative inline-flex size-11 items-center justify-center rounded-full bg-ink text-ground md:hidden"
            >
              <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>

          {/* end of the line: the whole capsule lights up in the six line colours. A slowly turning
              ring traces its edge, and a faint wash of the same colours tints the glass behind the links. */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 rounded-full transition-opacity duration-700 ease-[var(--ease-out)] ${lit6 ? "opacity-100" : "opacity-0"}`}
          >
            <span className="absolute inset-0 rounded-full opacity-[0.14] dark:opacity-[0.15]" style={{ background: WASH }} />
            <span className="nav-ring absolute inset-0 rounded-full" />
            {/* a bright little train lapping the ring */}
            <span className="nav-ring nav-ring-train absolute inset-0 rounded-full" />
            {/* the arrival sheen */}
            <span
              ref={shine}
              className="absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 dark:via-white/20"
            />
          </span>

          {/* six-line scroll progress along the capsule's base */}
          <span
            aria-hidden="true"
            className={`absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full transition-opacity duration-500 ${capsule && !lit6 ? "opacity-100" : "opacity-0"}`}
          >
            <span ref={bar} className="block h-full w-full origin-left will-change-transform" style={{ background: PROGRESS, transform: "scaleX(0)" }} />
          </span>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ground px-4 pb-8 pt-24 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-rule"
                >
                  <a
                    href={`${base}${item.href}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 py-4 font-display text-[2.6rem] font-bold leading-none tracking-[-0.02em]"
                  >
                    <span className="size-3.5 rounded-full" style={{ background: navColors[i] }} aria-hidden="true" />
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="mt-auto flex flex-col gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35 }}
            >
              <a
                href="#contact"
                data-open-contact
                onClick={() => setOpen(false)}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-signal text-base font-semibold text-signal-ink"
              >
                Start a build <ArrowRight className="size-4" strokeWidth={2.4} />
              </a>
              <a href={`mailto:${site.email}`} className="text-center text-sm text-ink-2 underline">
                {site.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
