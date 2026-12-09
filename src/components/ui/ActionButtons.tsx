import { CalendarCheck, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingHref, directionsHref, telHref, whatsappHref } from "@/lib/contact";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./Decor";

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  label?: string;
};

/** Opens WhatsApp with the standard booking message (plus optional context). */
export function BookButton({
  context,
  label = "Book Appointment",
  variant = "coral",
  size,
  className,
  arrow,
}: Common & { context?: string; arrow?: boolean }) {
  return (
    <ButtonLink
      href={bookingHref(context)}
      variant={variant}
      size={size}
      className={className}
      arrow={arrow}
      icon={<CalendarCheck aria-hidden="true" className="h-[1.1em] w-[1.1em]" />}
      aria-label={`${label} on WhatsApp`}
    >
      {label}
    </ButtonLink>
  );
}

/** Plain WhatsApp chat button. */
export function WhatsAppButton({
  label = "WhatsApp",
  variant = "whatsapp",
  size,
  className,
  message,
}: Common & { message?: string }) {
  return (
    <ButtonLink
      href={whatsappHref(message)}
      variant={variant}
      size={size}
      className={className}
      icon={<WhatsAppIcon aria-hidden="true" className="h-[1.15em] w-[1.15em]" />}
      aria-label={`Chat with ${siteConfig.shortName} on WhatsApp`}
    >
      {label}
    </ButtonLink>
  );
}

/** tel: link. */
export function CallButton({ label = "Call Now", variant = "charcoal", size, className }: Common) {
  return (
    <ButtonLink
      href={telHref}
      variant={variant}
      size={size}
      className={className}
      icon={<Phone aria-hidden="true" className="h-[1.05em] w-[1.05em]" />}
      aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
    >
      {label}
    </ButtonLink>
  );
}

/** Opens the configured Google Maps directions URL. */
export function DirectionsButton({
  label = "Get Directions",
  variant = "mint",
  size,
  className,
}: Common) {
  return (
    <ButtonLink
      href={directionsHref}
      variant={variant}
      size={size}
      className={className}
      icon={<Navigation aria-hidden="true" className="h-[1.05em] w-[1.05em]" />}
      aria-label={`${label} to ${siteConfig.name} in Google Maps`}
    >
      {label}
    </ButtonLink>
  );
}
