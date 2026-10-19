"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search } from "lucide-react";

export type Country = { code: string; name: string; dial: string; min: number; max: number };

/** Common client countries first; digit counts are the national number without the leading 0. */
export const countries: Country[] = [
  { code: "in", name: "India", dial: "+91", min: 10, max: 10 },
  { code: "us", name: "United States", dial: "+1", min: 10, max: 10 },
  { code: "gb", name: "United Kingdom", dial: "+44", min: 10, max: 10 },
  { code: "ae", name: "United Arab Emirates", dial: "+971", min: 9, max: 9 },
  { code: "ca", name: "Canada", dial: "+1", min: 10, max: 10 },
  { code: "au", name: "Australia", dial: "+61", min: 9, max: 9 },
  { code: "sg", name: "Singapore", dial: "+65", min: 8, max: 8 },
  { code: "sa", name: "Saudi Arabia", dial: "+966", min: 9, max: 9 },
  { code: "qa", name: "Qatar", dial: "+974", min: 8, max: 8 },
  { code: "de", name: "Germany", dial: "+49", min: 10, max: 11 },
  { code: "fr", name: "France", dial: "+33", min: 9, max: 9 },
  { code: "nl", name: "Netherlands", dial: "+31", min: 9, max: 9 },
  { code: "ie", name: "Ireland", dial: "+353", min: 9, max: 9 },
  { code: "nz", name: "New Zealand", dial: "+64", min: 8, max: 10 },
  { code: "za", name: "South Africa", dial: "+27", min: 9, max: 9 },
  { code: "jp", name: "Japan", dial: "+81", min: 10, max: 10 },
  { code: "my", name: "Malaysia", dial: "+60", min: 9, max: 10 },
  { code: "lk", name: "Sri Lanka", dial: "+94", min: 9, max: 9 },
  { code: "np", name: "Nepal", dial: "+977", min: 10, max: 10 },
  { code: "bd", name: "Bangladesh", dial: "+880", min: 10, max: 10 },
];

export const projectTypes = [
  { name: "Web Platform", note: "Sites & apps" },
  { name: "AI Integration", note: "LLM & automation" },
  { name: "Design System", note: "Brand & UI kit" },
  { name: "Full System", note: "End-to-end" },
  { name: "Ecommerce", note: "Store & growth" },
  { name: "Performance Marketing", note: "Ads & funnels" },
  { name: "Other", note: "Tell us more" },
];

/** Shared field skin without a size; `fieldCls` is the standard full-width, single-line field. */
export const fieldBase =
  "rounded-2xl border border-rule-strong bg-transparent px-4 text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-3/80 hover:border-ink-3 focus:border-ink focus:shadow-[0_0_0_4px_var(--rule)] aria-[invalid=true]:border-danger";
export const fieldCls = `${fieldBase} h-14 w-full`;

export function FieldLabel({ htmlFor, id, required, children, aside }: { htmlFor?: string; id?: string; required?: boolean; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-baseline justify-between gap-3 px-1">
      <label htmlFor={htmlFor} id={id} className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-2">
        {children}
        {required && (
          <span className="ml-1.5 text-l2" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {aside}
    </div>
  );
}

const Flag = ({ code }: { code: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`https://flagcdn.com/${code}.svg`} alt="" width={22} height={16} loading="lazy" className="h-4 w-[22px] shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_var(--rule)]" />
);

/** Closes a popover when a press lands outside it. */
function useOutside(ref: React.RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close();
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [ref, open, close]);
}

// lists open in place: they slide down under their field and push the rest of the form along,
// so nothing above moves and nothing overlaps the sheet's edges
const expand = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const },
};
const panelCls = "mt-2 overflow-hidden rounded-2xl border border-rule-strong bg-card shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)]";

/** Phone: a searchable country/dial-code picker beside a digits-only number with a live count. */
export function PhoneField({
  country,
  onCountry,
  value,
  onValue,
  invalid,
  describedBy,
  onBlur,
}: {
  country: Country;
  onCountry: (c: Country) => void;
  value: string;
  onValue: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
  onBlur?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hi, setHi] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const number = useRef<HTMLInputElement>(null);
  const listId = useId();
  useOutside(wrap, open, () => setOpen(false));

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? countries.filter((c) => c.name.toLowerCase().includes(q) || c.dial.includes(q) || c.code === q) : countries;
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setHi(Math.max(0, countries.indexOf(country)));
      requestAnimationFrame(() => search.current?.focus({ preventScroll: true }));
    }
  }, [open, country]);

  const choose = (c: Country) => {
    onCountry(c);
    onValue(value.slice(0, c.max));
    setOpen(false);
    requestAnimationFrame(() => number.current?.focus());
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHi((h) => Math.min(list.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (list[hi]) choose(list[hi]);
    } else if (e.key === "Escape") {
      // close the list, not the whole sheet
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div ref={wrap}>
      <div className="flex gap-2.5">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${country.name} ${country.dial}`}
          onClick={() => setOpen((v) => !v)}
          className={`${fieldBase} flex h-14 shrink-0 items-center gap-2.5 font-mono text-[0.95rem]`}
        >
          <Flag code={country.code} />
          {country.dial}
          <ChevronDown className={`size-4 text-ink-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
        <div className="relative min-w-0 flex-1">
          <input
            ref={number}
            id="f-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder={country.code === "in" ? "98765 43210" : "Phone number"}
            value={value}
            onChange={(e) => onValue(e.target.value.replace(/\D/g, "").slice(0, country.max))}
            onFocus={() => setOpen(false)}
            onBlur={onBlur}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            className={`${fieldCls} pr-16 font-mono tracking-[0.04em]`}
          />
          <span aria-hidden="true" className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs tabular transition-colors ${value.length >= country.min ? "text-l6" : "text-ink-3"}`}>
            {value.length}/{country.max}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div {...expand} className="overflow-hidden">
            <div className={panelCls}>
              <div className="flex items-center gap-2 border-b border-rule px-3">
                <Search className="size-4 shrink-0 text-ink-3" aria-hidden="true" />
                <input
                  ref={search}
                  value={query}
                  onChange={(e) => (setQuery(e.target.value), setHi(0))}
                  onKeyDown={onListKey}
                  placeholder="Search country or code"
                  aria-label="Search countries"
                  aria-controls={listId}
                  aria-activedescendant={list[hi] ? `${listId}-${list[hi].code}` : undefined}
                  className="h-12 w-full bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink-3 focus-quiet"
                />
              </div>
              <ul id={listId} role="listbox" aria-label="Countries" className="max-h-60 overflow-y-auto overscroll-contain p-1.5">
                {list.map((c, i) => {
                  const on = c === country;
                  return (
                    <li
                      key={c.code}
                      id={`${listId}-${c.code}`}
                      role="option"
                      aria-selected={on}
                      onPointerEnter={() => setHi(i)}
                      onClick={() => choose(c)}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-[0.95rem] ${i === hi ? "bg-ground-2" : ""}`}
                    >
                      <Flag code={c.code} />
                      <span className="flex-1 truncate text-ink">{c.name}</span>
                      <span className="font-mono text-sm text-ink-3">{c.dial}</span>
                      {on && <Check className="size-4 text-l6" strokeWidth={2.6} />}
                    </li>
                  );
                })}
                {!list.length && <li className="px-3 py-3 text-sm text-ink-3">No country matches “{query}”.</li>}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Project types: a multi-select listbox; picks show as chips in the trigger. */
export function TypeSelect({ value, onChange, labelledBy }: { value: string[]; onChange: (v: string[]) => void; labelledBy: string }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  useOutside(wrap, open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => list.current?.focus({ preventScroll: true }));
  }, [open]);

  const toggle = (name: string) => onChange(value.includes(name) ? value.filter((x) => x !== name) : [...value, name]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHi((h) => Math.min(projectTypes.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(projectTypes[hi].name);
    } else if (e.key === "Escape") {
      // close the list, not the whole sheet
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelledBy}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={`${fieldBase} flex min-h-14 w-full items-center gap-3 py-2.5 text-left ${open ? "border-ink shadow-[0_0_0_4px_var(--rule)]" : ""}`}
      >
        <span className="flex flex-1 flex-wrap gap-1.5">
          {value.length ? (
            value.map((v) => (
              <span key={v} className="inline-flex items-center rounded-full bg-ink px-3 py-1 text-sm font-medium text-ground">
                {v}
              </span>
            ))
          ) : (
            <span className="text-ink-3/80">Select project types…</span>
          )}
        </span>
        <ChevronDown className={`size-5 shrink-0 text-ink-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div {...expand} className="overflow-hidden">
            <ul
              ref={list}
              id={listId}
              role="listbox"
              aria-multiselectable="true"
              aria-labelledby={labelledBy}
              aria-activedescendant={`${listId}-${hi}`}
              tabIndex={-1}
              onKeyDown={onKey}
              className={`${panelCls} p-1.5 outline-none focus-quiet`}
            >
              {projectTypes.map((t, i) => {
                const on = value.includes(t.name);
                return (
                  <li
                    key={t.name}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={on}
                    onPointerEnter={() => setHi(i)}
                    onClick={() => toggle(t.name)}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl px-3.5 py-2.5 ${i === hi ? "bg-ground-2" : ""}`}
                  >
                    <span className="flex-1">
                      <span className="block text-[0.98rem] text-ink">{t.name}</span>
                      <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ink-3">{t.note}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-5 items-center justify-center rounded-md border transition-colors ${on ? "border-ink bg-ink text-ground" : "border-rule-strong"}`}
                    >
                      {on && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
