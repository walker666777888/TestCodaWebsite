"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Props = {
  href?: string;
  type?: "button" | "submit";
  variant?: "signal" | "ink" | "outline";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** opens the project form instead of following the link */
  dataOpenContact?: boolean;
};

const styles = {
  signal: "bg-signal text-signal-ink",
  ink: "bg-ink text-ground",
  outline: "border border-rule-strong text-ink hover:border-ink",
};

/** Pill that leans toward the pointer (fine pointers only), with a fill that wipes up on hover. */
export function MagneticButton({ href, type = "button", variant = "signal", className = "", children, onClick, disabled, dataOpenContact }: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const inner = el.querySelector<HTMLElement>("[data-inner]");
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const ixTo = inner ? gsap.quickTo(inner, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }) : null;
    const iyTo = inner ? gsap.quickTo(inner, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" }) : null;

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * 0.25);
      yTo(dy * 0.35);
      ixTo?.(dx * 0.1);
      iyTo?.(dy * 0.12);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      ixTo?.(0);
      iyTo?.(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const cls = `group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-6 text-[0.95rem] font-semibold tracking-[-0.01em] transition-[transform,opacity] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${styles[variant]} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-[101%] rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 data-[v=ink]:bg-l1"
        data-v={variant}
      />
      <span
        data-inner
        className={`relative inline-flex items-center gap-2 transition-colors duration-300 ${variant === "signal" ? "group-hover:text-signal" : variant === "outline" ? "group-hover:text-ground" : "group-hover:text-white"}`}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a ref={ref} href={href} className={cls} onClick={onClick} data-open-contact={dataOpenContact ? "" : undefined}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} className={cls} onClick={onClick} disabled={disabled} data-open-contact={dataOpenContact ? "" : undefined}>
      {content}
    </button>
  );
}
