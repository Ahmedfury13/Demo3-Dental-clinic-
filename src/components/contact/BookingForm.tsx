"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CalendarDays, CheckCircle2, ChevronDown, CircleAlert, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import {
  buildWhatsAppBookingMessage,
  emptyBooking,
  localISODate,
  prettyDate,
  validateBooking,
  type BookingErrors,
  type BookingValues,
} from "@/lib/booking";
import { telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Decor";

const SERVICE_OPTIONS = [...services.map((s) => s.title), "Not sure yet – please advise"];

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = keyof BookingValues;

const inputBase =
  "w-full rounded-2xl border-2 bg-cream/70 px-4 py-3.5 text-base text-charcoal-900 placeholder:text-charcoal-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4";
const inputOk = "border-charcoal-100 focus:border-mint-500 focus:ring-mint-200";
const inputBad = "border-coral-600 focus:border-coral-600 focus:ring-coral-200";

function Field({
  id,
  label,
  required,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label}
        {required ? (
          <span className="text-coral-600" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-semibold text-charcoal-400"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-charcoal-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-coral-700">
          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Appointment form. Validates on the client, then either
 *  • opens WhatsApp with the entered details (default), or
 *  • POSTs to the booking API (siteConfig.booking.mode === "api").
 */
export function BookingForm() {
  const uid = useId();
  const id = (name: FieldName) => `${uid}-${name}`;

  const [values, setValues] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const [minDate, setMinDate] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  const apiMode = siteConfig.booking.mode === "api";

  useEffect(() => {
    setMinDate(localISODate());
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const fieldErrors = (next: BookingValues) => validateBooking(next, localISODate());

  const update =
    (name: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...values, [name]: event.target.value };
      setValues(next);
      if (touched[name]) setErrors((prev) => ({ ...prev, [name]: fieldErrors(next)[name] }));
    };

  const blur = (name: FieldName) => () => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: fieldErrors(values)[name] }));
  };

  const aria = (name: FieldName) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
    onBlur: blur(name),
  });

  const reset = () => {
    setValues(emptyBooking);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setServerError("");
    setWaUrl("");
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const found = fieldErrors(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, service: true, date: true, message: true });

    const firstBad = (Object.keys(found) as FieldName[])[0];
    if (firstBad) {
      document.getElementById(id(firstBad))?.focus();
      return;
    }

    const url = whatsappHref(buildWhatsAppBookingMessage(values));
    setServerError("");

    if (!apiMode) {
      setWaUrl(url);
      setStatus("success");
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(siteConfig.booking.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: BookingErrors;
        error?: string;
      };

      if (response.ok && data.ok) {
        setWaUrl(url);
        setStatus("success");
      } else if (response.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
      } else {
        setServerError(data.error ?? "Something went wrong. Please try WhatsApp or call us.");
        setStatus("error");
      }
    } catch {
      setServerError("We couldn't reach the server. Please check your connection or use WhatsApp.");
      setStatus("error");
    }
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[2rem] bg-mint-100 p-7 text-center outline-none sm:p-10"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint-400 text-charcoal-900">
          <CheckCircle2 aria-hidden="true" className="h-9 w-9" />
        </span>
        <h3 className="mt-5 font-display text-3xl font-extrabold">
          {apiMode ? "Request received!" : "Almost there!"}
        </h3>
        {apiMode ? (
          <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-charcoal-700">
            Thanks {values.name.trim().split(" ")[0]} – we&apos;ve noted your request for{" "}
            <strong>{values.service}</strong> on <strong>{prettyDate(values.date)}</strong>. We&apos;ll call or
            message you on {values.phone.trim()} to confirm your slot.
          </p>
        ) : (
          <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-charcoal-700">
            We&apos;ve opened WhatsApp with your details filled in. Just press <strong>send</strong> and
            we&apos;ll confirm your slot. Nothing opened? Use the button below.
          </p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("whatsapp", "lg")}
          >
            <WhatsAppIcon aria-hidden="true" className="h-5 w-5" />
            <span>{apiMode ? "Also message us on WhatsApp" : "Open WhatsApp"}</span>
          </a>
          <button type="button" onClick={reset} className={buttonStyles("outline", "lg")}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${uid}-summary`}>
      <div id={`${uid}-summary`} aria-live="assertive">
        {errorCount > 0 && (
          <p className="mb-5 flex items-center gap-2 rounded-2xl bg-coral-100 px-4 py-3 text-sm font-bold text-coral-700">
            <CircleAlert aria-hidden="true" className="h-5 w-5 shrink-0" />
            Please check {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
          </p>
        )}
        {status === "error" && serverError && (
          <p className="mb-5 flex items-center gap-2 rounded-2xl bg-coral-100 px-4 py-3 text-sm font-bold text-coral-700">
            <CircleAlert aria-hidden="true" className="h-5 w-5 shrink-0" />
            {serverError}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Your name" required error={errors.name}>
          <input
            {...aria("name")}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="e.g. Alex Morgan"
            value={values.name}
            onChange={update("name")}
            className={cn(inputBase, errors.name ? inputBad : inputOk)}
          />
        </Field>

        <Field id={id("phone")} label="Phone number" required error={errors.phone}>
          <input
            {...aria("phone")}
            type="tel"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. +44 7700 900123"
            value={values.phone}
            onChange={update("phone")}
            className={cn(inputBase, errors.phone ? inputBad : inputOk)}
          />
        </Field>

        <Field id={id("email")} label="Email" error={errors.email} className="sm:col-span-2">
          <input
            {...aria("email")}
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={update("email")}
            className={cn(inputBase, errors.email ? inputBad : inputOk)}
          />
        </Field>

        <Field id={id("service")} label="Preferred service" required error={errors.service}>
          <div className="relative">
            <select
              {...aria("service")}
              name="service"
              value={values.service}
              onChange={update("service")}
              className={cn(inputBase, "appearance-none pr-12", errors.service ? inputBad : inputOk, !values.service && "text-charcoal-400")}
            >
              <option value="">Choose a treatment…</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option} className="text-charcoal-900">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-500" />
          </div>
        </Field>

        <Field id={id("date")} label="Preferred date" required error={errors.date}>
          <div className="relative">
            <input
              {...aria("date")}
              type="date"
              name="date"
              min={minDate || undefined}
              value={values.date}
              onChange={update("date")}
              className={cn(inputBase, "min-h-[3.4rem] pr-11", errors.date ? inputBad : inputOk, !values.date && "text-charcoal-400")}
            />
            <CalendarDays aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-500" />
          </div>
        </Field>

        <Field
          id={id("message")}
          label="Anything else we should know?"
          error={errors.message}
          hint="E.g. dental anxiety, preferred time of day, or the dentist you'd like to see."
          className="sm:col-span-2"
        >
          <textarea
            {...aria("message")}
            name="message"
            rows={4}
            maxLength={600}
            placeholder="Tell us a little about what you need…"
            value={values.message}
            onChange={update("message")}
            className={cn(inputBase, "resize-y", errors.message ? inputBad : inputOk)}
          />
        </Field>

        {/* Honeypot – hidden from people, tempting for bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(buttonStyles("coral", "lg"), "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
        >
          {status === "submitting" ? (
            <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
          ) : apiMode ? (
            <Send aria-hidden="true" className="h-5 w-5" />
          ) : (
            <WhatsAppIcon aria-hidden="true" className="h-5 w-5" />
          )}
          <span>
            {status === "submitting" ? "Sending…" : apiMode ? "Request Appointment" : "Send via WhatsApp"}
          </span>
        </button>
        <p className="text-sm leading-snug text-charcoal-500">
          {apiMode
            ? "We'll only use your details to arrange your appointment."
            : "This opens WhatsApp with your details filled in – you just press send."}{" "}
          Prefer to talk?{" "}
          <a href={telHref} className="font-bold text-charcoal-800 underline decoration-coral-400 decoration-2 underline-offset-4 hover:text-coral-700">
            Call {siteConfig.contact.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
