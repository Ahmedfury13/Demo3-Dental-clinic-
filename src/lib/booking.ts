import { siteConfig } from "@/config/site";

export type BookingValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message: string;
};

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const emptyBooking: BookingValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** YYYY-MM-DD for the user's local "today". */
export function localISODate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Shared by the browser form and the API route so both apply identical rules.
 * `minDate` is the earliest bookable date as YYYY-MM-DD.
 */
export function validateBooking(values: BookingValues, minDate: string): BookingErrors {
  const errors: BookingErrors = {};

  const name = values.name.trim();
  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > 80) errors.name = "That name is a little long – please shorten it.";

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "We need a phone number so we can confirm your slot.";
  else if (!/^\+?[0-9\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15)
    errors.phone = "Please enter a valid phone number (7–15 digits).";

  const email = values.email.trim();
  if (email && !EMAIL_RE.test(email)) errors.email = "That email address doesn't look right.";

  if (!values.service.trim()) errors.service = "Please choose a service.";

  const date = values.date.trim();
  const match = DATE_RE.exec(date);
  if (!date) {
    errors.date = "Please pick your preferred date.";
  } else if (!match) {
    errors.date = "Please choose a valid date.";
  } else {
    const [, y, m, d] = match.map(Number);
    const parsed = new Date(Date.UTC(y, m - 1, d));
    const valid =
      parsed.getUTCFullYear() === y && parsed.getUTCMonth() === m - 1 && parsed.getUTCDate() === d;
    if (!valid) {
      errors.date = "Please choose a valid date.";
    } else if (date < minDate) {
      errors.date = "Please choose today or a future date.";
    } else {
      const day = siteConfig.hours.find((h) => h.dow === parsed.getUTCDay());
      if (day && !day.open) {
        errors.date = `We're closed on ${day.day}s – please pick another day (call us for emergencies).`;
      }
    }
  }

  if (values.message.length > 600) errors.message = "Please keep your message under 600 characters.";

  return errors;
}

/** Human readable date, e.g. "Tue 14 Oct 2025" (timezone safe). */
export function prettyDate(iso: string) {
  const match = DATE_RE.exec(iso);
  if (!match) return iso;
  const [, y, m, d] = match.map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Message sent to WhatsApp when the form is submitted. */
export function buildWhatsAppBookingMessage(v: BookingValues) {
  const lines = [
    `Hello ${siteConfig.name}, I would like to book a dental appointment.`,
    "",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
  ];
  if (v.email.trim()) lines.push(`Email: ${v.email.trim()}`);
  lines.push(`Preferred service: ${v.service}`);
  lines.push(`Preferred date: ${prettyDate(v.date)}`);
  if (v.message.trim()) lines.push("", `Message: ${v.message.trim()}`);
  lines.push("", "Could you please confirm the available time slots? Thank you!");
  return lines.join("\n");
}
