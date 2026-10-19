"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) ?? "light");
  }, []);

  const apply = (next: Theme) => {
    const html = document.documentElement;
    html.dataset.theme = next;
    try {
      localStorage.setItem("coda-theme", next);
    } catch {}
    setTheme(next);
  };

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduce) {
      apply(next);
      return;
    }

    // circular reveal from the toggle. The 3D hero pauses for the reveal so every frame goes to the circle.
    const r = btn.current!.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const html = document.documentElement;
    const settle = (on: boolean) => window.dispatchEvent(new CustomEvent("coda:theme-switch", { detail: on }));
    settle(true);
    const vt = doc.startViewTransition(() => apply(next));
    vt.ready.then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 820, easing: "cubic-bezier(0.62, 0, 0.18, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    vt.finished.finally(() => settle(false));
  };

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      ref={btn}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative inline-flex size-11 items-center justify-center overflow-hidden rounded-full border border-rule-strong text-ink transition-colors hover:border-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme ?? "none"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
          className="inline-flex"
        >
          {theme === "dark" ? <Sun className="size-[18px]" strokeWidth={2} /> : <Moon className="size-[18px]" strokeWidth={2} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
