"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { lines } from "@/lib/site";
import { isLite, onLite } from "@/lib/perf";

const CLICKABLE = "a, button, [role='button'], [data-open-contact], label, summary, select";
const TYPING = "input, textarea, [contenteditable='true']";

/**
 * The cursor is a little train: a station-dot engine with six carriages (the six lines) snaking
 * behind it. Over anything clickable the engine swells into a lime dot; elements with
 * `data-cursor="Label"` show that label inside it. Mouse and trackpad only.
 */
export function Cursor() {
  const engine = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const cars = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // lite tier (lib/perf.ts): the system arrow, no train following it every frame
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion() || isLite()) return;
    const html = document.documentElement;
    const head = engine.current!;
    const tag = label.current!;
    const carriages = cars.current.filter(Boolean) as HTMLSpanElement[];
    html.classList.add("has-cursor");

    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    const trail = carriages.map(() => ({ x: -100, y: -100 }));
    let shown = false;
    let state: "idle" | "hover" | "typing" = "idle";
    let clicks = 0;

    const setX = gsap.quickSetter(head, "x", "px");
    const setY = gsap.quickSetter(head, "y", "px");
    const carSet = carriages.map((c) => ({ x: gsap.quickSetter(c, "x", "px"), y: gsap.quickSetter(c, "y", "px") }));

    // the engine eases to the pointer; each carriage follows the one in front, so the train snakes
    const tick = () => {
      // once the train has caught up with a still pointer there is nothing to move: skip the frame's style writes
      const tail = trail[trail.length - 1] ?? pos;
      if (Math.abs(mouse.x - pos.x) + Math.abs(mouse.y - pos.y) + Math.abs(mouse.x - tail.x) + Math.abs(mouse.y - tail.y) < 0.2) return;
      const dt = gsap.ticker.deltaRatio();
      pos.x += (mouse.x - pos.x) * Math.min(1, 0.35 * dt);
      pos.y += (mouse.y - pos.y) * Math.min(1, 0.35 * dt);
      setX(pos.x);
      setY(pos.y);
      let lead = pos;
      trail.forEach((t, i) => {
        t.x += (lead.x - t.x) * Math.min(1, 0.32 * dt);
        t.y += (lead.y - t.y) * Math.min(1, 0.32 * dt);
        carSet[i].x(t.x);
        carSet[i].y(t.y);
        lead = t;
      });
    };
    gsap.ticker.add(tick);

    const show = (on: boolean) => {
      if (on === shown) return;
      shown = on;
      gsap.to([head, ...carriages], { opacity: on ? 1 : 0, duration: 0.25, overwrite: "auto" });
    };

    const setState = (next: typeof state, text = "") => {
      if (next === state && tag.textContent === text) return;
      state = next;
      tag.textContent = text;
      // colours switch in CSS (theme-aware): the dot swells and turns lime over anything clickable,
      // and becomes a lime badge when there is a label; GSAP handles size and motion
      head.dataset.state = next === "hover" && text ? "label" : next;
      const hover = next === "hover";
      gsap.to(head, {
        width: hover ? (text ? 64 : 22) : 14,
        height: hover ? (text ? 64 : 22) : 14,
        opacity: next === "typing" ? 0 : 1,
        duration: 0.35,
        ease: "back.out(2.2)",
        overwrite: "auto",
      });
      gsap.to(tag, { opacity: hover && text ? 1 : 0, scale: hover && text ? 1 : 0.6, duration: 0.25, overwrite: "auto" });
      // the carriages tuck in behind the station while you're about to act
      gsap.to(carriages, { scale: hover || next === "typing" ? 0 : 1, duration: 0.3, stagger: 0.02, overwrite: "auto" });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!shown) {
        // first appearance: start the train where the pointer is, not from the corner
        pos.x = mouse.x;
        pos.y = mouse.y;
        trail.forEach((t) => ((t.x = mouse.x), (t.y = mouse.y)));
      }
      show(true);
      const el = e.target as Element | null;
      if (!el?.closest) return;
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      if (el.closest(TYPING)) setState("typing");
      else if (labelled) setState("hover", labelled.dataset.cursor ?? "");
      else if (el.closest(CLICKABLE)) setState("hover");
      else setState("idle");
    };

    const onDown = () => {
      gsap.fromTo(head, { scale: 0.75 }, { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
      // a ring pings out from the station
      const ring = document.createElement("span");
      ring.className = "cursor-ping";
      // each click pings in the next line's colour
      ring.style.borderColor = `var(--${lines[clicks++ % lines.length].id})`;
      ring.style.left = `${mouse.x}px`;
      ring.style.top = `${mouse.y}px`;
      document.body.appendChild(ring);
      gsap.fromTo(ring, { scale: 0.4, opacity: 1 }, { scale: 2.6, opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => ring.remove() });
    };

    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    document.documentElement.addEventListener("pointerleave", onLeave);
    let off = false;
    const teardown = () => {
      if (off) return;
      off = true;
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-cursor");
      show(false);
    };
    const offLite = onLite(teardown);
    return () => {
      offLite();
      teardown();
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-layer pointer-events-none fixed inset-0 z-[300]">
      {lines.map((l, i) => (
        <span
          key={l.id}
          ref={(el) => {
            cars.current[i] = el;
          }}
          className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full opacity-0"
          style={{ background: `var(--${l.id})`, zIndex: lines.length - i }}
        />
      ))}
      <div
        ref={engine}
        className="cursor-engine absolute left-0 top-0 z-10 flex size-[14px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ground bg-ink opacity-0"
      >
        <span ref={label} className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-signal-ink opacity-0" />
      </div>
    </div>
  );
}
