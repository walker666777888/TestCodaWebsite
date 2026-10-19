"use client";

import { useEffect, useState } from "react";

/** A small live readout that drifts between 10–14ms. Decorative, so hidden from assistive tech. */
export function Latency() {
  const [ms, setMs] = useState(12);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setMs((v) => Math.min(14, Math.max(10, v + (Math.random() > 0.5 ? 1 : -1))));
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-hidden="true" className="flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.12em] text-ink-2">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-l6 opacity-60" />
        <span className="relative size-2 rounded-full bg-l6" />
      </span>
      LATENCY <span className="tabular text-ink">{String(ms).padStart(2, "0")}ms</span>
    </div>
  );
}
