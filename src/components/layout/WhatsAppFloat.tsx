import { siteConfig } from "@/config/site";
import { bookingHref } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/Decor";

/** Floating WhatsApp shortcut, visible on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={bookingHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.shortName} on WhatsApp to book an appointment`}
      className="group fixed bottom-4 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-charcoal-900 px-4 py-2 text-sm font-bold text-white opacity-0 shadow-pop transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        Chat &amp; book on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-8px_rgb(37_211_102/0.8)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95 sm:h-[3.75rem] sm:w-[3.75rem]">
        <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" />
        <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </span>
    </a>
  );
}
