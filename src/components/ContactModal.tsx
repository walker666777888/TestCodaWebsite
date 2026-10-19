"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { lines, site } from "@/lib/site";
import { countries, FieldLabel, fieldBase, fieldCls, PhoneField, TypeSelect, type Country } from "./FormFields";
import { MagneticButton } from "./MagneticButton";

type Errors = Partial<Record<"name" | "email" | "phone", string>>;
type Data = { name: string; email: string; phone: string };

const MAX_MESSAGE = 600;

function validate(data: Data, country: Country): Errors {
  const e: Errors = {};
  if (!data.name.trim()) e.name = "Add your name so we know who to reply to.";
  if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Enter an email like you@company.com.";
  if (data.phone.length < country.min)
    e.phone = country.min === country.max ? `Enter all ${country.max} digits of your number.` : `Enter ${country.min}–${country.max} digits.`;
  return e;
}

/** Opens the project form from anywhere: any element with `data-open-contact`, or the `coda:contact` event. */
export function openContact() {
  window.dispatchEvent(new Event("coda:contact"));
}

/**
 * The project form, as a sheet: slides in from the right on desktop and up from the bottom on phones.
 * Every "Start a project / Start a build" button on the page opens it.
 */
export function ContactModal() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [country, setCountry] = useState<Country>(countries[0]);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [wide, setWide] = useState(true);
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  // open from any [data-open-contact] element or the coda:contact event
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-open-contact]");
      if (!trigger) return;
      e.preventDefault();
      returnFocus.current = trigger;
      setOpen(true);
    };
    const onEvent = () => {
      returnFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("coda:contact", onEvent);
    const mq = window.matchMedia("(min-width: 768px)");
    const setW = () => setWide(mq.matches);
    setW();
    mq.addEventListener("change", setW);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("coda:contact", onEvent);
      mq.removeEventListener("change", setW);
    };
  }, []);

  // lock the page while open; Escape closes; focus moves in and back out
  useEffect(() => {
    const html = document.documentElement;
    if (!open) return;
    window.__lenis?.stop();
    html.style.overflow = "hidden";
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input, button")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        // keep keyboard focus inside the sheet
        const f = panel.current.querySelectorAll<HTMLElement>("a, button, input, textarea, [tabindex]:not([tabindex='-1'])");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
      if (html.dataset.ready === "true") window.__lenis?.start();
      returnFocus.current?.focus?.();
    };
  }, [open, close]);

  const read = (form: HTMLFormElement): Data => {
    const fd = new FormData(form);
    return { name: String(fd.get("name") ?? ""), email: String(fd.get("email") ?? ""), phone };
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = read(ev.currentTarget);
    const e = validate(data, country);
    setErrors(e);
    if (Object.keys(e).length) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${country.dial} ${phone}`,
      picked.length ? `Building: ${picked.join(", ")}` : null,
      message.trim() ? `\n${message.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New build — ${data.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  // once a field has shown an error, re-check it as the visitor fixes it
  const recheck = (field: keyof Errors, form: HTMLFormElement | null) => {
    if (!errors[field] || !form) return;
    setErrors((prev) => ({ ...prev, [field]: validate(read(form), country)[field] }));
  };
  const blurCheck = (field: keyof Errors) => (e: React.FocusEvent<HTMLInputElement>) => recheck(field, e.currentTarget.form);

  const ease = [0.16, 1, 0.3, 1] as const;
  const from = wide ? { x: "100%" } : { y: "100%" };
  const to = wide ? { x: "0%" } : { y: "0%" };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-labelledby="contact-sheet-title">
          <motion.button
            type="button"
            aria-label="Close the form"
            onClick={close}
            className="absolute inset-0 cursor-default bg-[#090c17]/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
          />
          <motion.div
            ref={panel}
            data-lenis-prevent
            className="absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col overflow-y-auto rounded-t-[1.75rem] bg-ground md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(600px,100%)] md:rounded-l-[2rem] md:rounded-tr-none"
            initial={from}
            animate={to}
            exit={from}
            transition={reduce ? { duration: 0 } : { duration: 0.6, ease }}
          >
            {/* the six lines, as the sheet's top edge */}
            <div className="flex h-1.5 shrink-0" aria-hidden="true">
              {lines.map((l) => (
                <span key={l.id} className="flex-1" style={{ background: `var(--${l.id})` }} />
              ))}
            </div>

            <div className="flex items-start justify-between gap-6 px-5 pb-2 pt-7 sm:px-9 sm:pt-9">
              <div>
                <h2 id="contact-sheet-title" className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold leading-[0.95] tracking-[-0.025em] [font-stretch:85%]">
                  Start a build.
                </h2>
                <p className="mt-3 max-w-[38ch] text-ink-2">Tell us where you want to go. We&apos;ll map the route and the lines you need.</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-rule-strong text-ink transition-[transform,background-color,color] duration-300 hover:rotate-90 hover:bg-ink hover:text-ground"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="px-5 pb-8 pt-5 sm:px-9 sm:pb-10">
              {sent ? (
                <div className="flex min-h-[22rem] flex-col items-start justify-center" role="status">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-l6 text-[#0c1120]">
                    <Check className="size-7" strokeWidth={2.6} />
                  </span>
                  <p className="mt-6 font-display text-3xl font-bold tracking-[-0.02em]">Your ticket is ready.</p>
                  <p className="mt-3 max-w-[36ch] text-ink-2">
                    Your mail app should have opened with everything filled in. If it didn&apos;t, write to{" "}
                    <a className="text-ink underline" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </p>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 text-sm font-medium text-ink underline underline-offset-4">
                    Edit the message
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
                  <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
                    <div>
                      <FieldLabel htmlFor="f-name" required>Your name</FieldLabel>
                      <input id="f-name" name="name" autoComplete="name" placeholder="What do they call you?" className={fieldCls} aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} onBlur={blurCheck("name")} />
                      {errors.name && <p id="e-name" role="alert" className="mt-1.5 px-1 text-sm text-danger">{errors.name}</p>}
                    </div>
                    <div>
                      <FieldLabel htmlFor="f-email" required>Work email</FieldLabel>
                      <input id="f-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={fieldCls} aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} onBlur={blurCheck("email")} />
                      {errors.email && <p id="e-email" role="alert" className="mt-1.5 px-1 text-sm text-danger">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <FieldLabel htmlFor="f-phone" required>Phone</FieldLabel>
                    <PhoneField
                      country={country}
                      onCountry={(c) => {
                        setCountry(c);
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      value={phone}
                      onValue={setPhone}
                      invalid={!!errors.phone}
                      describedBy={errors.phone ? "e-phone" : undefined}
                      onBlur={() => recheck("phone", panel.current?.querySelector("form") ?? null)}
                    />
                    {errors.phone && <p id="e-phone" role="alert" className="mt-1.5 px-1 text-sm text-danger">{errors.phone}</p>}
                  </div>

                  <div>
                    <FieldLabel id="l-types">What are we building?</FieldLabel>
                    <TypeSelect value={picked} onChange={setPicked} labelledBy="l-types" />
                  </div>

                  <div>
                    <FieldLabel
                      htmlFor="f-message"
                      aside={
                        <span className={`font-mono text-xs tabular ${MAX_MESSAGE - message.length < 50 ? "text-l2" : "text-ink-3"}`} aria-live="polite">
                          {MAX_MESSAGE - message.length}
                        </span>
                      }
                    >
                      Tell us about your project
                    </FieldLabel>
                    <textarea
                      id="f-message"
                      name="message"
                      rows={5}
                      maxLength={MAX_MESSAGE}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe what you're building, the problem you're solving, and what success looks like…"
                      className={`${fieldBase} w-full resize-none py-4 leading-relaxed`}
                    />
                  </div>

                  <MagneticButton type="submit" variant="signal" className="mt-2 w-full !min-h-14 text-base">
                    Send to CODA <ArrowRight className="size-[1.1em]" strokeWidth={2.4} />
                  </MagneticButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
