import { siteConfig } from "@/config/site";

/** `tel:` link for Call Now buttons. */
export const telHref = `tel:${siteConfig.contact.phoneE164}`;

export const mailHref = `mailto:${siteConfig.contact.email}`;

export const directionsHref = siteConfig.maps.directionsUrl;

/** Build a wa.me link that opens WhatsApp with a pre-filled message. */
export function whatsappHref(message: string = siteConfig.booking.whatsappMessage) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * The standard booking message, optionally followed by a short context line
 * (e.g. the treatment or doctor the patient clicked on).
 */
export function bookingMessage(context?: string) {
  const base = siteConfig.booking.whatsappMessage;
  return context ? `${base} ${context}` : base;
}

export function bookingHref(context?: string) {
  return whatsappHref(bookingMessage(context));
}
