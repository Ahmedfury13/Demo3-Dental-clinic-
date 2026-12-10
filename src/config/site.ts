/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SmileCraft Dental Care – SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────
 *  Everything a clinic owner usually needs to change lives in this file:
 *  contact details, WhatsApp number, Google Maps links, opening hours and
 *  booking behaviour.  Content for services, doctors, testimonials and the
 *  gallery lives in /src/data.
 *
 *  All the details below are SAMPLE data (UK reserved "drama" phone ranges
 *  are used on purpose so nobody gets called by accident). Replace them with
 *  the real clinic details before going live.
 *
 *  Any value can also be overridden with an environment variable
 *  (NEXT_PUBLIC_*) without touching the code.
 * ─────────────────────────────────────────────────────────────────────────
 */

const env = process.env;

export type DayHours = {
  day: string;
  short: string;
  /** 0 = Sunday … 6 = Saturday (matches Date#getDay) */
  dow: number;
  /** 24h "HH:MM" – set both to null when the clinic is closed */
  open: string | null;
  close: string | null;
};

/** Where the clinic is. Used for the map embed, directions and SEO. */
const mapQuery =
  env.NEXT_PUBLIC_MAP_QUERY ?? "28 Marylebone High Street, London W1U 4PT, United Kingdom";

export const siteConfig = {
  name: "SmileCraft Dental Care",
  shortName: "SmileCraft",
  tagline: "Making Every Smile Count.",
  description:
    "SmileCraft Dental Care is a friendly, modern dental clinic for families and young professionals – gentle check-ups, whitening, implants, braces and same-day emergency care.",
  url: env.NEXT_PUBLIC_SITE_URL ?? "https://www.smilecraft-dental.example",

  contact: {
    /** Shown to patients */
    phoneDisplay: env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+44 20 7946 0321",
    /** Used in tel: links – international format, no spaces */
    phoneE164: env.NEXT_PUBLIC_PHONE_E164 ?? "+442079460321",
    /** WhatsApp number: digits only, international format, no "+" */
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "447700900123",
    whatsappDisplay: env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "+44 7700 900123",
    email: env.NEXT_PUBLIC_CLINIC_EMAIL ?? "hello@smilecraft-dental.example",
  },

  address: {
    line1: "28 Marylebone High Street",
    line2: "Marylebone",
    city: "London",
    postcode: "W1U 4PT",
    country: "United Kingdom",
    countryCode: "GB",
    get full() {
      return `${this.line1}, ${this.line2}, ${this.city} ${this.postcode}`;
    },
  },

  maps: {
    query: mapQuery,
    /** URL placed inside the <iframe>. Paste a "Share → Embed a map" URL here to override. */
    embedUrl:
      env.NEXT_PUBLIC_MAP_EMBED_URL ??
      `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
    /** URL opened by every "Get Directions" button. */
    directionsUrl:
      env.NEXT_PUBLIC_DIRECTIONS_URL ??
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
    /** Used for the structured data only */
    latitude: 51.5203,
    longitude: -0.1527,
  },

  /** IANA timezone of the clinic – used for the live "Open now" badge. */
  timezone: env.NEXT_PUBLIC_CLINIC_TIMEZONE ?? "Europe/London",

  /** Opening hours – Monday first. Leave open/close as null for closed days. */
  hours: [
    { day: "Monday", short: "Mon", dow: 1, open: "08:30", close: "18:00" },
    { day: "Tuesday", short: "Tue", dow: 2, open: "08:30", close: "18:00" },
    { day: "Wednesday", short: "Wed", dow: 3, open: "08:30", close: "18:00" },
    { day: "Thursday", short: "Thu", dow: 4, open: "08:30", close: "20:00" },
    { day: "Friday", short: "Fri", dow: 5, open: "08:30", close: "17:30" },
    { day: "Saturday", short: "Sat", dow: 6, open: "09:00", close: "15:00" },
    { day: "Sunday", short: "Sun", dow: 0, open: null, close: null },
  ] satisfies DayHours[],

  emergencyNote:
    "Dental emergency outside opening hours? Call us – our on-call dentist will get back to you quickly.",

  /**
   * Booking behaviour
   *  • "whatsapp" (default) – the form is validated and then opens WhatsApp with the
   *    patient's details pre-filled. No server needed.
   *  • "api" – the form POSTs to `apiEndpoint`, which saves the request in the
   *    PostgreSQL `appointments` table (see src/app/api/appointments/route.ts) and
   *    shows an on-page confirmation. Set NEXT_PUBLIC_BOOKING_MODE=api to enable.
   */
  booking: {
    mode: (env.NEXT_PUBLIC_BOOKING_MODE === "api" ? "api" : "whatsapp") as "whatsapp" | "api",
    apiEndpoint: "/api/appointments",
    whatsappMessage:
      "Hello SmileCraft Dental Care, I am interested in booking a dental appointment. Could you please share the available appointment slots?",
  },

  /** Headline numbers shown around the site (sample figures – edit freely) */
  stats: {
    rating: "4.9",
    reviews: "1,200+",
    patients: "12,000+",
    years: "15+",
  },

  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/doctors", label: "Doctors" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];

/** "08:30" → "8:30 am" */
export function formatTime(value: string) {
  const [h, m] = value.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatHours(day: DayHours) {
  return day.open && day.close ? `${formatTime(day.open)} – ${formatTime(day.close)}` : "Closed";
}

/** Groups consecutive days with identical hours: "Mon–Wed", "Thu", … */
export function groupedHours(): { label: string; hours: string }[] {
  const groups: { first: DayHours; last: DayHours; hours: string }[] = [];
  for (const day of siteConfig.hours) {
    const hours = formatHours(day);
    const current = groups[groups.length - 1];
    if (current && current.hours === hours) current.last = day;
    else groups.push({ first: day, last: day, hours });
  }
  return groups.map(({ first, last, hours }) => ({
    label: first === last ? first.short : `${first.short}–${last.short}`,
    hours,
  }));
}
