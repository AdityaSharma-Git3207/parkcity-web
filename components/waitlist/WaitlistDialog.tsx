"use client";

import { useCallback, useEffect, useId, useRef, useState, type SubmitEvent, type ReactNode } from "react";
import Image from "next/image";
import { Car, Check, CircleAlert, LoaderCircle, Printer, RotateCcw, SquareParking, X } from "lucide-react";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { waitlistMailto } from "@/lib/config";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/lib/smooth-scroll";
import {
  DEFAULT_CITY,
  LIMITS,
  validateSignup,
  type FieldError,
  type FieldErrors,
  type FieldName,
  type Role,
} from "@/lib/waitlist-rules";
import { TicketGate } from "@/components/scenes/TicketGate";

/**
 * "Take a ticket": the waitlist form as a parking-ticket machine. Loaded
 * lazily by WaitlistRoot. Native <dialog> (showModal): the browser traps
 * focus, Esc closes, the page behind is inert. Backdrop click closes too.
 *
 * Motion (globals.css, "Waitlist"): the machine appears, the ticket prints
 * out of the slot; on success the stamp lands, the stub tears off and the
 * barrier lifts. Transform and opacity only; none of it runs with reduced
 * motion.
 *
 * Honesty: success is shown only after the server confirms the save
 * (200 { ok: true }). On any error the form keeps what was typed.
 */

export type WaitlistDialogProps = { open: boolean; onClose: () => void };

type Values = {
  role: Role;
  email: string;
  name: string;
  city: "bengaluru" | "other";
  otherCity: string;
  consent: boolean;
  hp: string; // honeypot
};
type Status = "idle" | "sending" | "error" | "done";
type GeneralError = "unavailable" | "offline" | "tooFast";
type Messages = Partial<Record<FieldName, string>>;

const INITIAL: Values = {
  role: "driver",
  email: "",
  name: "",
  city: "bengaluru",
  otherCity: "",
  consent: false,
  hp: "",
};

const t = content.waitlist;

function messageFor(field: FieldName, error: FieldError): string | undefined {
  const e = t.errors;
  switch (field) {
    case "email":
      return error === "required" ? e.emailRequired : e.emailInvalid;
    case "name":
      return e.nameTooLong;
    case "city":
      return error === "too_long" ? e.cityTooLong : e.cityRequired;
    case "consent":
      return e.consentRequired;
    default:
      return undefined; // role can't be wrong from this UI
  }
}

function toMessages(errors: FieldErrors): Messages {
  const out: Messages = {};
  for (const [field, error] of Object.entries(errors) as [FieldName, FieldError][]) {
    const message = messageFor(field, error);
    if (message) out[field] = message;
  }
  return out;
}

const ROLE_ICONS: Record<Role, ReactNode> = {
  driver: <Car aria-hidden="true" size={22} />,
  owner: <SquareParking aria-hidden="true" size={22} />,
  both: (
    <span className="flex items-center gap-0.5">
      <Car aria-hidden="true" size={18} />
      <SquareParking aria-hidden="true" size={18} />
    </span>
  ),
};

const label = "block font-display text-[1.0625rem] leading-none tracking-[0.12em] text-ink-muted uppercase";
const input =
  "mt-2 block h-12 w-full rounded-none border-0 border-b-2 border-dashed border-line-strong bg-transparent px-0 text-[1.25rem] text-ink placeholder:text-ink-muted focus:border-solid focus:border-green-deep aria-invalid:border-solid aria-invalid:border-error-strong";

function FieldMessage({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-small text-ink">
      <CircleAlert aria-hidden="true" size={18} className="mt-px shrink-0 text-error-strong" />
      {children}
    </p>
  );
}

export function WaitlistDialog({ open, onClose }: WaitlistDialogProps) {
  const id = useId();
  const ids = {
    title: `${id}-title`,
    email: `${id}-email`,
    emailMsg: `${id}-email-msg`,
    name: `${id}-name`,
    nameMsg: `${id}-name-msg`,
    cityNote: `${id}-city-note`,
    otherCity: `${id}-other-city`,
    cityMsg: `${id}-city-msg`,
    consent: `${id}-consent`,
    consentMsg: `${id}-consent-msg`,
  };

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const backdropDown = useRef(false);
  const paused = useRef(false);
  const openedAt = useRef(0);

  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Messages>({});
  const [status, setStatus] = useState<Status>("idle");
  const [generalError, setGeneralError] = useState<GeneralError | null>(null);
  const [admitted, setAdmitted] = useState<{ role: Role; city: string } | null>(null);
  const [torn, setTorn] = useState(false);
  // False until the first submit of this opening: the display plays its
  // "printing → fill in" intro (CSS-timed) only once per opening.
  const [submitted, setSubmitted] = useState(false);

  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  // Editing a field clears its own error (the rest stay until resubmitted).
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    const field = (key === "otherCity" ? "city" : key) as FieldName;
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  // Open / close the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      // Scrollbar width, read before the page's scrollbar goes away.
      const root = document.documentElement;
      root.style.setProperty("--wl-sbw", `${Math.max(0, window.innerWidth - root.clientWidth)}px`);
      dialog.showModal();
      if (!paused.current) {
        pauseSmoothScroll();
        paused.current = true;
      }
      openedAt.current = performance.now();
      scrollerRef.current?.scrollTo(0, 0);
      // First field: the selected bay (no keyboard pops up on phones).
      dialog.querySelector<HTMLInputElement>('input[name="role"]:checked')?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Never leave Lenis stopped if this unmounts while open.
  useEffect(
    () => () => {
      if (paused.current) resumeSmoothScroll();
    },
    [],
  );

  // Fires for every way of closing: Esc, backdrop, ×, Done.
  const handleClose = useCallback(() => {
    if (paused.current) {
      resumeSmoothScroll();
      paused.current = false;
    }
    if (statusRef.current === "done") {
      // A finished ticket starts fresh next time. Errors keep their input.
      setValues(INITIAL);
      setErrors({});
      setStatus("idle");
      setGeneralError(null);
      setAdmitted(null);
      setTorn(false);
    }
    setSubmitted(false);
    onClose();
  }, [onClose]);

  // Phones: keep the focused text field above the on-screen keyboard. The
  // sheet is anchored to the layout viewport, so the keyboard covers its
  // lower part: pad the paper by the covered height and scroll the field up.
  useEffect(() => {
    if (!open) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const vv = window.visualViewport;
    const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    const reveal = () => {
      const el = document.activeElement;
      if (!(el instanceof HTMLInputElement) || !scroller.contains(el)) return;
      if (el.type === "radio" || el.type === "checkbox") return;
      const box = scroller.getBoundingClientRect();
      const visibleBottom = Math.min(box.bottom, vv ? vv.offsetTop + vv.height : window.innerHeight) - 24;
      const visibleTop = box.top + 24;
      const rect = el.getBoundingClientRect();
      const behavior = smooth ? "smooth" : "auto";
      if (rect.bottom > visibleBottom) scroller.scrollBy({ top: rect.bottom - visibleBottom, behavior });
      else if (rect.top < visibleTop) scroller.scrollBy({ top: rect.top - visibleTop, behavior });
    };
    const update = () => {
      if (vv) {
        const covered = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        scroller.style.setProperty("--wl-kb", `${Math.round(covered)}px`);
      }
      reveal();
    };
    let timer = 0;
    const handleFocus = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(reveal, 80);
    };

    vv?.addEventListener("resize", update);
    vv?.addEventListener("scroll", update);
    scroller.addEventListener("focusin", handleFocus);
    return () => {
      window.clearTimeout(timer);
      vv?.removeEventListener("resize", update);
      vv?.removeEventListener("scroll", update);
      scroller.removeEventListener("focusin", handleFocus);
      scroller.style.removeProperty("--wl-kb");
    };
  }, [open]);

  // Success: show the top of the ticket (stamp, barrier) and focus Done.
  useEffect(() => {
    if (status !== "done") return;
    scrollerRef.current?.scrollTo(0, 0);
    doneRef.current?.focus({ preventScroll: true });
  }, [status]);

  const focusFirstInvalid = (messages: Messages) => {
    const order: [FieldName, string][] = [
      ["email", ids.email],
      ["name", ids.name],
      ["city", ids.otherCity],
      ["consent", ids.consent],
    ];
    const first = order.find(([field]) => messages[field]);
    if (first) document.getElementById(first[1])?.focus();
  };

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (statusRef.current === "sending") return;
    setSubmitted(true);

    const payload = {
      role: values.role,
      email: values.email,
      name: values.name,
      city: values.city === "bengaluru" ? DEFAULT_CITY : values.otherCity,
      consent: values.consent,
      hp: values.hp,
      elapsedMs: Math.round(performance.now() - openedAt.current),
    };

    // Inline checks first (the server checks everything again).
    const check = validateSignup(payload);
    if (!check.ok) {
      const messages = toMessages(check.errors);
      setErrors(messages);
      setGeneralError(null);
      setStatus("idle");
      focusFirstInvalid(messages);
      return;
    }

    setErrors({});
    setGeneralError(null);
    setStatus("sending");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fields?: FieldErrors;
      } | null;

      // The only path to success: the server confirmed the save.
      if (response.ok && data?.ok === true) {
        setAdmitted({ role: check.data.role, city: check.data.city });
        setStatus("done");
        return;
      }

      if (response.status === 400 && data?.error === "invalid" && data.fields) {
        const messages = toMessages(data.fields);
        if (Object.keys(messages).length > 0) {
          setErrors(messages);
          setStatus("idle");
          focusFirstInvalid(messages);
          return;
        }
      }

      setGeneralError(data?.error === "too_fast" ? "tooFast" : "unavailable");
      setStatus("error");
    } catch {
      setGeneralError("offline");
      setStatus("error");
    }
  };

  const sending = status === "sending";
  const done = status === "done" && admitted !== null;
  const displayState = done
    ? "done"
    : sending
      ? "sending"
      : status === "error"
        ? "error"
        : submitted
          ? "ready"
          : "intro";

  const generalMessage =
    generalError === "offline"
      ? t.errors.offline
      : generalError === "tooFast"
        ? t.errors.tooFast
        : t.errors.unavailable;

  return (
    <dialog
      ref={dialogRef}
      className="waitlist"
      aria-labelledby={ids.title}
      data-lenis-prevent=""
      onClose={handleClose}
      onPointerDown={(event) => {
        backdropDown.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // The dialog box fills the viewport; only the dimmed area around the
        // sheet is the dialog element itself.
        if (backdropDown.current && event.target === event.currentTarget) event.currentTarget.close();
        backdropDown.current = false;
      }}
    >
      <div
        data-sheet=""
        className="wl-sheet flex max-h-[94dvh] w-full flex-col rounded-t-[28px] bg-night-surface text-night-text shadow-[0_-12px_48px_rgb(0_0_0/0.4)] sm:max-h-[calc(100dvh-4rem)] sm:w-[34rem] sm:rounded-[28px] sm:shadow-[0_24px_64px_rgb(0_0_0/0.45)]"
      >
        {/* The machine head: brand plate, display, lamp, hazard band and the
            slot (metal bezel, screws, heat line). All decorative except the
            close button; the live region below speaks for the display. */}
        <div className="wl-machine relative shrink-0 px-3 pt-3 sm:px-6 sm:pt-5">
          <div className="flex items-center justify-between gap-3 pl-3 sm:pl-0">
            <div className="flex items-center gap-2.5">
              <Image src="/brand/parkcity-mark.png" alt="" width={22} height={22} />
              <span className="caps text-night-muted">{t.machine}</span>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.close}
              className="flex size-11 items-center justify-center rounded-full text-night-text transition-colors hover:bg-night-muted-surface"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <div aria-hidden="true" className="mt-3 flex items-center gap-3 px-1 sm:px-0">
            <div data-display="" data-state={displayState} className="wl-display relative flex h-12 min-w-0 flex-1 items-center rounded-md bg-night px-4">
              {displayState === "intro" ? (
                <>
                  <span className="wl-display-text wl-show-first absolute inset-x-4 truncate">{t.display.printing}</span>
                  <span className="wl-display-text wl-show-second truncate">{t.display.ready}</span>
                </>
              ) : displayState === "done" ? (
                <>
                  <span className="wl-display-text wl-show-first absolute inset-x-4 truncate">{t.display.saved}</span>
                  <span className="wl-display-text wl-show-second truncate">{t.display.done}</span>
                </>
              ) : (
                <span key={displayState} className="wl-display-text truncate">
                  {t.display[displayState]}
                </span>
              )}
              <span className="wl-led ml-auto size-2 shrink-0 rounded-full bg-green-bright" />
            </div>
            <span className="wl-lamp relative flex size-12 shrink-0 items-center justify-center rounded-full bg-night">
              <Image src="/brand/parkcity-mark.png" alt="" width={22} height={22} className="relative" />
            </span>
          </div>

          <div aria-hidden="true" className="wl-hazard mt-3 h-1.5 rounded-full" />

          <div aria-hidden="true" className="mt-3 flex items-center gap-2">
            <span className="wl-screw hidden sm:block" />
            <div className="wl-bezel h-5 flex-1 rounded-full p-1">
              <div data-slot="" className="wl-slot relative h-3 rounded-full bg-night">
                <span className="wl-heat absolute inset-x-4 top-1/2 h-px -translate-y-1/2 rounded-full bg-champagne" />
              </div>
            </div>
            <span className="wl-screw hidden sm:block" />
          </div>
        </div>

        {/* The paper path. Its top edge is the slot's centre line (bezel
            20px, pulled up 10px), so the ticket comes out of the slot. The
            ticket is 16px narrower than the slot mouth. */}
        <div
          ref={scrollerRef}
          data-paper=""
          className="wl-paper relative -mt-2.5 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom)+var(--wl-kb,0px))] sm:px-[3.25rem] sm:pb-8"
        >
          {/* The slot's shadow falling on the paper as it comes out. */}
          <div aria-hidden="true" className="wl-paper-shade pointer-events-none sticky top-0 z-10 -mb-5 h-5" />
          <div data-ticket="" className="wl-print">
            <div
              className={`wl-cut-bottom relative bg-cream px-5 pt-6 pb-8 text-ink sm:px-8 sm:pt-8 ${done ? "wl-done" : ""}`}
            >
              <h2 id={ids.title} className="font-display text-[2.5rem] leading-none font-semibold uppercase sm:text-[2.875rem]">
                {t.title}
              </h2>
              {!done && <p className="mt-3 text-small text-ink-muted">{t.intro}</p>}

              {done && admitted ? (
                <div className="mt-6">
                  <div className="relative">
                    <div data-wl-gate="" className="aspect-[400/160] w-full">
                      <TicketGate />
                    </div>
                    <div
                      aria-hidden="true"
                      data-stamp=""
                      className="wl-stamp absolute top-[46%] left-[66%] rounded-md border-[3px] border-green-deep bg-cream/85 px-3 py-1.5 font-display text-[1.625rem] leading-none tracking-[0.1em] whitespace-nowrap text-green-deep uppercase shadow-[inset_0_0_0_2px_var(--color-cream),inset_0_0_0_3.5px_var(--color-green-deep)]"
                    >
                      {t.success.stamp}
                    </div>
                  </div>

                  <p data-admit="" className="mt-6 font-display text-[1.375rem] leading-tight tracking-[0.08em] text-ink uppercase">
                    {t.success.admit} · {t.success.roles[admitted.role]} · {admitted.city}
                  </p>
                  <h3 className="mt-4 text-headline font-semibold">{t.success.title}</h3>
                  <p className="mt-1 text-body text-ink-muted">{t.success.body}</p>
                  <button
                    ref={doneRef}
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    className="mt-7 inline-flex h-14 w-full items-center justify-center rounded-full bg-green text-body font-semibold text-white shadow-md transition-colors hover:bg-green-deep"
                  >
                    {t.success.done}
                  </button>
                </div>
              ) : (
                <form ref={formRef} noValidate onSubmit={submit} className="relative mt-6 flex flex-col gap-7">
                  {/* 1. Which bay are you? */}
                  <fieldset>
                    <legend className={label}>{t.role.legend}</legend>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {t.role.options.map((option) => (
                        <label key={option.value} className="wl-bay min-h-[6.5rem]">
                          <input
                            type="radio"
                            name="role"
                            value={option.value}
                            checked={values.role === option.value}
                            onChange={() => set("role", option.value)}
                            className="sr-only"
                          />
                          <span aria-hidden="true" className="wl-bay-check">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {ROLE_ICONS[option.value]}
                          <span className="font-display text-[1.0625rem] leading-tight tracking-[0.06em] uppercase">
                            {option.label}
                          </span>
                          <span className="text-caption text-ink-muted">{option.hint}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* 2. Email */}
                  <div>
                    <label htmlFor={ids.email} className={label}>
                      {t.email.label}
                    </label>
                    <input
                      id={ids.email}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-required="true"
                      maxLength={LIMITS.email}
                      placeholder={t.email.placeholder}
                      value={values.email}
                      onChange={(event) => set("email", event.target.value)}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? ids.emailMsg : undefined}
                      className={input}
                    />
                    {errors.email && <FieldMessage id={ids.emailMsg}>{errors.email}</FieldMessage>}
                  </div>

                  {/* 3. Name (optional) */}
                  <div>
                    <label htmlFor={ids.name} className={label}>
                      {t.name.label}
                      <span className="caps ml-2 tracking-[0.16em]">{t.name.optional}</span>
                    </label>
                    <input
                      id={ids.name}
                      type="text"
                      autoComplete="given-name"
                      maxLength={LIMITS.name}
                      value={values.name}
                      onChange={(event) => set("name", event.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? `${ids.nameMsg}-hint ${ids.nameMsg}` : `${ids.nameMsg}-hint`}
                      className={input}
                    />
                    <p id={`${ids.nameMsg}-hint`} className="mt-2 text-small text-ink-muted">
                      {t.name.hint}
                    </p>
                    {errors.name && <FieldMessage id={ids.nameMsg}>{errors.name}</FieldMessage>}
                  </div>

                  {/* 4. City: a demand signal, and we say so. */}
                  <fieldset aria-describedby={ids.cityNote}>
                    <legend className={label}>{t.city.legend}</legend>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {(["bengaluru", "other"] as const).map((choice) => (
                        <label key={choice} className="wl-bay min-h-12 flex-row">
                          <input
                            type="radio"
                            name="city"
                            value={choice}
                            checked={values.city === choice}
                            onChange={() => set("city", choice)}
                            className="sr-only"
                          />
                          <span aria-hidden="true" className="wl-bay-check">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span className="font-display text-[1.0625rem] leading-tight tracking-[0.06em] uppercase">
                            {choice === "bengaluru" ? t.city.bengaluru : t.city.other}
                          </span>
                        </label>
                      ))}
                    </div>
                    <p id={ids.cityNote} className="mt-3 text-small text-ink-muted">
                      {t.city.note}
                    </p>
                    {values.city === "other" && (
                      <div className="mt-4">
                        <label htmlFor={ids.otherCity} className={label}>
                          {t.city.otherLabel}
                        </label>
                        <input
                          id={ids.otherCity}
                          type="text"
                          autoComplete="address-level2"
                          aria-required="true"
                          maxLength={LIMITS.city}
                          value={values.otherCity}
                          onChange={(event) => set("otherCity", event.target.value)}
                          aria-invalid={errors.city ? true : undefined}
                          aria-describedby={errors.city ? ids.cityMsg : undefined}
                          className={input}
                        />
                        {errors.city && <FieldMessage id={ids.cityMsg}>{errors.city}</FieldMessage>}
                      </div>
                    )}
                  </fieldset>

                  {/* 5. Consent (required) */}
                  <div>
                    <div className="flex items-start gap-3">
                      <span className="-m-2.5 flex size-11 shrink-0 items-center justify-center">
                        <input
                          id={ids.consent}
                          type="checkbox"
                          checked={values.consent}
                          onChange={(event) => set("consent", event.target.checked)}
                          aria-required="true"
                          aria-invalid={errors.consent ? true : undefined}
                          aria-describedby={errors.consent ? ids.consentMsg : undefined}
                          className="size-6 cursor-pointer accent-green"
                        />
                      </span>
                      <p className="text-small leading-6 text-ink">
                        <label htmlFor={ids.consent} className="cursor-pointer">
                          {t.consent.text}
                        </label>
                        {site.privacyUrl && (
                          <>
                            {" "}
                            {t.consent.privacyBefore}{" "}
                            <a
                              href={site.privacyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-green-deep underline underline-offset-2"
                            >
                              {t.consent.privacyLink}
                              <span className="sr-only"> {t.consent.newTab}</span>
                            </a>
                            .
                          </>
                        )}
                      </p>
                    </div>
                    {errors.consent && <FieldMessage id={ids.consentMsg}>{errors.consent}</FieldMessage>}
                  </div>

                  {/* Honeypot: hidden from people and assistive tech. */}
                  <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
                    <label>
                      {t.honeypot}
                      <input
                        type="text"
                        name="hp_check"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.hp}
                        onChange={(event) => set("hp", event.target.value)}
                      />
                    </label>
                  </div>

                  {status === "error" && generalError && (
                    <div role="alert" data-general-error="" className="rounded-md border-2 border-error-strong bg-error-soft p-4">
                      <p className="flex items-start gap-2 text-small text-ink">
                        <CircleAlert aria-hidden="true" size={18} className="mt-px shrink-0 text-error-strong" />
                        {generalMessage}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <button
                          type="submit"
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-small font-semibold text-cream"
                        >
                          <RotateCcw aria-hidden="true" size={16} />
                          {t.errors.retry}
                        </button>
                        <p className="text-small text-ink">
                          {t.errors.mailtoBefore}{" "}
                          <a href={waitlistMailto} className="font-semibold text-green-deep underline underline-offset-2">
                            {t.errors.mailto}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    aria-disabled={sending ? true : undefined}
                    className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-green text-body font-semibold text-white shadow-md transition-colors hover:bg-green-deep aria-disabled:cursor-progress"
                  >
                    {sending ? (
                      <LoaderCircle aria-hidden="true" size={18} className="wl-spin" />
                    ) : (
                      <Printer aria-hidden="true" size={18} />
                    )}
                    {sending ? t.sending : t.submit}
                  </button>
                </form>
              )}
            </div>

            {/* The stub. Perforation = its 2px dashed top border; the bites
                on both pieces are centred on that line (globals.css). */}
            <div
              data-stub=""
              // Torn: invisible but still holding its space, so the centred
              // machine doesn't jump when the stub is gone.
              data-torn={torn ? "" : undefined}
              onAnimationEnd={(event) => {
                if (event.animationName === "wl-tear") setTorn(true);
              }}
              className={`wl-cut-top flex h-16 items-center justify-between gap-3 border-t-2 border-dashed border-line-strong bg-cream px-6 text-ink-muted ${done ? "wl-torn" : ""}`}
            >
              <span className="caps">{t.stub}</span>
              <Image src="/brand/parkcity-mark.png" alt="" width={20} height={20} />
            </div>
          </div>
        </div>

        {/* Announcements for screen readers (errors use role="alert"). */}
        <p role="status" className="sr-only">
          {sending ? t.sending : done ? `${t.success.title} ${t.success.body}` : ""}
        </p>
      </div>
    </dialog>
  );
}
