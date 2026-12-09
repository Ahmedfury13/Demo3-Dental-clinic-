import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { directionsHref, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { BookingForm } from "@/components/contact/BookingForm";
import { BookButton, CallButton, DirectionsButton } from "@/components/ui/ActionButtons";
import { Blob, WhatsAppIcon } from "@/components/ui/Decor";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HoursCard } from "@/components/sections/HoursCard";
import { MapCard } from "@/components/sections/MapCard";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: `Book a dental appointment with ${siteConfig.name}: call ${siteConfig.contact.phoneDisplay}, message us on WhatsApp, email us or visit us at ${siteConfig.address.line1}, ${siteConfig.address.city}. Opening hours and directions inside.`,
  alternates: { canonical: "/contact" },
};

type Card = {
  icon: LucideIcon | typeof WhatsAppIcon;
  title: string;
  value: string;
  hint: string;
  href: string;
  bg: string;
  chip: string;
  external?: boolean;
  label: string;
};

const cards: Card[] = [
  {
    icon: Phone,
    title: "Call us",
    value: siteConfig.contact.phoneDisplay,
    hint: "Best for urgent problems",
    href: telHref,
    bg: "bg-mint-200",
    chip: "bg-white text-mint-700",
    label: `Call ${siteConfig.contact.phoneDisplay}`,
  },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp",
    value: siteConfig.contact.whatsappDisplay,
    hint: "Chat & book – we reply fast",
    href: whatsappHref(),
    bg: "bg-coral-100",
    chip: "bg-[#25d366] text-charcoal-900",
    external: true,
    label: "Chat with us on WhatsApp",
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.contact.email,
    hint: "For non-urgent questions",
    href: mailHref,
    bg: "bg-sand",
    chip: "bg-white text-coral-600",
    label: `Email ${siteConfig.contact.email}`,
  },
  {
    icon: MapPin,
    title: "Visit us",
    value: `${siteConfig.address.line1}, ${siteConfig.address.city} ${siteConfig.address.postcode}`,
    hint: "Tap for directions",
    href: directionsHref,
    bg: "bg-charcoal-900 text-white",
    chip: "bg-mint-300 text-charcoal-900",
    external: true,
    label: "Get directions to the clinic in Google Maps",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        crumb="Contact"
        title={
          <>
            Let&apos;s book your <span className="text-coral-600">happy visit.</span>
          </>
        }
        description="Call, message or fill in the form – whichever feels easiest. A real person from our front desk will get back to you quickly to confirm your slot."
        image={{
          src: "/images/reception-lobby.jpg",
          alt: "The warm, welcoming SmileCraft reception",
          position: "50% 50%",
        }}
        shape="leaf"
        actions={
          <>
            <BookButton size="lg" arrow />
            <CallButton size="lg" variant="outline" />
          </>
        }
      />

      <section aria-label="Contact details and booking form" className="pb-16 pt-4 lg:pb-24">
        <div className="container-x grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {cards.map((card, i) => {
              const Icon = card.icon;
              const dark = card.bg.includes("text-white");
              return (
                <li key={card.title}>
                  <Reveal delay={i * 70}>
                    <a
                      href={card.href}
                      aria-label={card.label}
                      {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={cn(
                        "group flex items-center gap-4 rounded-[2rem] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-pop sm:p-6",
                        i % 2 === 0 ? "rounded-bl-[3.5rem]" : "rounded-tr-[3.5rem]",
                        card.bg,
                      )}
                    >
                      <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", card.chip)}>
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-xs font-bold uppercase tracking-[0.14em]", dark ? "text-mint-300" : "text-charcoal-500")}>
                          {card.title}
                        </span>
                        <span className="block break-words font-display text-lg font-extrabold leading-snug sm:text-xl">{card.value}</span>
                        <span className={cn("block text-sm font-semibold", dark ? "text-charcoal-200" : "text-charcoal-600")}>{card.hint}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 opacity-50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                    </a>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal delay={100} className="lg:col-span-7">
            <div id="book" className="relative scroll-mt-28 overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-pop sm:p-10 lg:rounded-tr-[6rem]">
              <Blob className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 text-mint-100" />
              <div className="relative">
                <h2 className="h-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold">
                  Book your <span className="text-coral-600">appointment</span>
                </h2>
                <p className="mb-8 mt-3 max-w-lg text-lg leading-relaxed text-charcoal-600">
                  Tell us a little about what you need and when suits you – we&apos;ll confirm the exact time.
                </p>
                <BookingForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="find-us-title" className="px-3 pb-6 sm:px-5 lg:pb-10">
        <div className="mx-auto max-w-[1360px] rounded-[2.5rem] bg-mint-100 px-5 py-12 sm:rounded-[3.5rem] sm:px-10 lg:px-14 lg:py-16">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title={
                <span id="find-us-title">
                  Right on <span className="text-coral-600">Marylebone High Street.</span>
                </span>
              }
              description={`${siteConfig.address.full}, ${siteConfig.address.country}. A short walk from the station, with step-free access.`}
            />
          </Reveal>
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
            <Reveal className="h-full min-w-0">
              <MapCard className="h-full min-h-[26rem]" />
            </Reveal>
            <Reveal delay={100} className="h-full min-w-0">
              <HoursCard className="h-full" />
            </Reveal>
          </div>
          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-3">
              <DirectionsButton size="lg" variant="charcoal" />
              <BookButton size="lg" />
              <CallButton size="lg" variant="outline" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner showFormLink={false} />
    </>
  );
}
