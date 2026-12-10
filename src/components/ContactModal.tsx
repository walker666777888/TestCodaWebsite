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

/** what was sent, kept to print the ticket */
type Ticket = { no: string; name: string; email: string; lines: string[] };

/** each project type rides one of the six lines; "Other" has no colour of its own */
const typeLine: Record<string, string> = {
  "Web Platform": "l1",
  "AI Integration": "l2",
  "Full System": "l6",
  "Design System": "l3",
  "Performance Marketing": "l4",
  Ecommerce: "l5",
};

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
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [wide, setWide] = useState(true);
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);
  // a sent message is final: opening the form again starts a fresh, empty one
  const sentRef = useRef(false);
  sentRef.current = sent;
  const openForm = useCallback(() => {
    if (sentRef.current) {
      setSent(false);
      setPhone("");
      setMessage("");
      setErrors({});
    }
    setOpen(true);
  }, []);

  // open from any [data-open-contact] element or the coda:contact event
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-open-contact]");
      if (!trigger) return;
      e.preventDefault();
      returnFocus.current = trigger;
      openForm();
    };
    const onEvent = () => {
      returnFocus.current = document.activeElement as HTMLElement;
      openForm();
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
  }, [openForm]);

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
    const no = `CODA-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New build — ${data.name} (${no})`)}&body=${encodeURIComponent(body)}`;
    setTicket({ no, name: data.name.trim(), email: data.email.trim(), lines: picked });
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
                {!sent && <p className="mt-3 max-w-[38ch] text-ink-2">Tell us where you want to go. We&apos;ll map the route and the lines you need.</p>}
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
                <TicketIssued ticket={ticket} reduce={!!reduce} onDone={close} />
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

/**
 * The sent state, as the ticket the form promised: a pass from the visitor to CODA along the lines they picked,
 * with its number (also in the email's subject) and a tear-off stub. One authored moment: the pass rises, then its
 * route draws from the visitor to CODA. Transform and opacity only, played once.
 */
function TicketIssued({ ticket, reduce, onDone }: { ticket: Ticket | null; reduce: boolean; onDone: () => void }) {
  const ease = [0.16, 1, 0.3, 1] as const;
  const first = ticket?.name.split(/\s+/)[0] || "You";
  const route = (ticket?.lines ?? []).map((t) => typeLine[t]).filter(Boolean);
  const colors = (route.length ? route : lines.map((l) => l.id)).map((id) => `var(--${id})`);
  const t = (delay: number) => (reduce ? { duration: 0 } : { duration: 0.7, ease, delay });

  return (
    <div role="status" className="pt-2">
      <p className="font-display text-[clamp(1.9rem,4.4vw,2.5rem)] font-extrabold leading-[1] tracking-[-0.025em] [font-stretch:88%] [text-wrap:balance]">
        Your ticket is ready.
      </p>
      <p className="mt-3 max-w-[44ch] leading-relaxed text-ink-2">
        Your mail app should have opened with everything filled in. Hit send there and your ticket reaches us.
      </p>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.05)}
        className="relative mt-8 rounded-[1.6rem] bg-card text-ink shadow-[0_24px_48px_-28px_rgb(9_12_23/0.55),0_2px_6px_-2px_rgb(9_12_23/0.12)] ring-1 ring-rule"
      >
        {/* the pass */}
        <div className="px-6 pb-6 pt-5 sm:px-7">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[0.72rem] font-semibold tracking-[0.12em] text-ink-2">{ticket?.no}</span>
            <motion.span
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 18, delay: 0.95 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-l6 py-1 pl-1.5 pr-3 text-[0.78rem] font-bold text-[#0c1120]"
            >
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#0c1120] text-l6">
                <Check className="size-3" strokeWidth={3.5} aria-hidden="true" />
              </span>
              Issued
            </motion.span>
          </div>

          {/* the route: from the visitor to CODA, along their lines */}
          <div className="mt-7 grid grid-cols-[auto_minmax(4.5rem,1fr)_auto] items-end gap-3 sm:gap-4">
            <div className="min-w-0">
              <span className="block text-[0.78rem] font-medium text-ink-3">From</span>
              <span className="block max-w-[8.5ch] truncate font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:88%] sm:max-w-[10ch] sm:text-[1.7rem]">
                {first}
              </span>
            </div>
            <div className="relative mb-[0.45rem] h-[5px] sm:mb-[0.6rem]" aria-hidden="true">
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={reduce ? { duration: 0 } : { duration: 0.9, ease, delay: 0.3 }}
                className="absolute inset-0 flex origin-left overflow-hidden rounded-full"
              >
                {colors.map((c, i) => (
                  <span key={i} className="flex-1" style={{ background: c }} />
                ))}
              </motion.div>
              <span className="absolute -left-1 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-ink bg-card" />
              <motion.span
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 20, delay: 1.1 }}
                className="absolute -right-1 top-1/2 -mt-[7px] size-3.5 rounded-full border-[3px] border-ink bg-card"
              />
            </div>
            <div className="text-right">
              <span className="block text-[0.78rem] font-medium text-ink-3">To</span>
              <span className="block font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:88%] sm:text-[1.7rem]">
                CODA<span className="text-l2">.</span>
              </span>
            </div>
          </div>
        </div>

        {/* the tear line: two punched notches and a dashed perforation */}
        <div className="relative h-0" aria-hidden="true">
          <span className="absolute -left-3 top-0 size-6 -translate-y-1/2 rounded-full bg-ground ring-1 ring-inset ring-rule [clip-path:inset(0_0_0_50%)]" />
          <span className="absolute -right-3 top-0 size-6 -translate-y-1/2 rounded-full bg-ground ring-1 ring-inset ring-rule [clip-path:inset(0_50%_0_0)]" />
          <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-rule-strong" />
        </div>

        {/* the stub */}
        <dl className="grid gap-x-6 gap-y-4 px-6 pb-6 pt-6 sm:grid-cols-2 sm:px-7">
          <div className="min-w-0">
            <dt className="text-[0.78rem] font-medium text-ink-3">Passenger</dt>
            <dd className="mt-0.5 truncate font-semibold">{ticket?.name}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[0.78rem] font-medium text-ink-3">We reply to</dt>
            <dd className="mt-0.5 truncate font-semibold">{ticket?.email}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[0.78rem] font-medium text-ink-3">Lines</dt>
            <dd className="mt-1.5 flex flex-wrap gap-1.5">
              {ticket?.lines.length ? (
                ticket.lines.map((l) => (
                  <span key={l} className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong py-1 pl-2 pr-3 text-sm font-medium">
                    <span className="size-2 rounded-full" style={{ background: typeLine[l] ? `var(--${typeLine[l]})` : "var(--ink-3)" }} />
                    {l}
                  </span>
                ))
              ) : (
                <span className="font-semibold">We&apos;ll map them with you</span>
              )}
            </dd>
          </div>
        </dl>
      </motion.div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={onDone}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-ground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0"
        >
          Done
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
