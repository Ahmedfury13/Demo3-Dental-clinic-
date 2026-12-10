import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { DirectionsButton } from "@/components/ui/ActionButtons";

/** Responsive Google Map embed + address card + directions button. */
export function MapCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[2.5rem] bg-mint-100 shadow-soft",
        className,
      )}
    >
      <div className="relative min-h-[320px] flex-1 sm:min-h-[380px]">
        {/* shown while the map loads (or if it is blocked) */}
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-mint-100 text-center text-mint-800">
          <div>
            <MapPin className="mx-auto h-10 w-10 animate-float text-coral-500" />
            <p className="mt-2 text-sm font-bold">Loading map…</p>
          </div>
        </div>
        <iframe
          src={siteConfig.maps.embedUrl}
          title={`Map showing the location of ${siteConfig.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>

      <div className="m-3 rounded-[2rem] bg-white p-5 shadow-pop md:absolute md:bottom-5 md:left-5 md:m-0 md:max-w-xs">
        <p className="flex gap-3 font-semibold leading-snug">
          <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
          <span>
            {siteConfig.name}
            <span className="mt-0.5 block font-medium text-charcoal-600">
              {siteConfig.address.line1}, {siteConfig.address.city} {siteConfig.address.postcode}
            </span>
          </span>
        </p>
        <a
          href={telHref}
          className="mt-3 inline-flex items-center gap-2 rounded font-bold text-charcoal-800 transition-colors hover:text-coral-700"
        >
          <Phone aria-hidden="true" className="h-4 w-4 text-coral-600" />
          {siteConfig.contact.phoneDisplay}
        </a>
        <DirectionsButton size="sm" className="mt-4 w-full" />
      </div>
    </div>
  );
}
