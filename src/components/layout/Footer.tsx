import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { groupedHours, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { directionsHref, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { CallButton, WhatsAppButton } from "@/components/ui/ActionButtons";
import { Blob, Sparkle } from "@/components/ui/Decor";
import { Logo } from "@/components/ui/Logo";

const linkClass =
  "inline-flex rounded py-1 text-charcoal-200 transition-all duration-200 hover:translate-x-1 hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  const hours = groupedHours();

  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[2.5rem] bg-charcoal-900 text-white sm:rounded-t-[3.5rem]">
      <Blob className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-mint-700/30" />
      <Sparkle className="pointer-events-none absolute left-[8%] top-16 h-8 w-8 text-coral-500/60" />

      <div className="container-x relative pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-charcoal-200">
              {siteConfig.tagline} Gentle, modern dentistry for the whole family – right in the heart of Marylebone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton size="md" />
              <CallButton variant="white" size="md" />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="font-display text-lg font-bold text-mint-300">Explore</h2>
              <ul className="mt-4 space-y-1.5">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-mint-300">Treatments</h2>
              <ul className="mt-4 space-y-1.5">
                {services.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services#${service.slug}`} className={linkClass}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-lg font-bold text-mint-300">Visit us</h2>
              <address className="mt-4 space-y-3.5 not-italic text-charcoal-200">
                <p className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-coral-400" />
                  <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.city} {siteConfig.address.postcode}
                  </a>
                </p>
                <p className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-coral-400" />
                  <a href={telHref} className="transition-colors hover:text-white">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex gap-3">
                  <Mail aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-coral-400" />
                  <a href={mailHref} className="break-all transition-colors hover:text-white">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-coral-400" />
                  <span>
                    {hours.map((g) => (
                      <span key={g.label} className="block">
                        {g.label} {g.hours}
                      </span>
                    ))}
                  </span>
                </p>
              </address>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-charcoal-300 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              Book on WhatsApp
            </a>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              Get directions
            </a>
            <Link href="/contact#book" className="transition-colors hover:text-white">
              Booking form
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
