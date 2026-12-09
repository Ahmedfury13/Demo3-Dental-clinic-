import Image from "next/image";
import { CalendarClock, Heart } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CallButton, WhatsAppButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { Blob, DotGrid, Squiggle, ToothIcon } from "@/components/ui/Decor";
import { Stars } from "@/components/ui/SectionHeading";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* background shapes */}
      <Blob className="pointer-events-none absolute -left-40 top-16 h-[28rem] w-[28rem] text-mint-200 opacity-80" />
      <Blob className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rotate-45 text-coral-100" />
      <DotGrid className="pointer-events-none absolute left-[47%] top-32 hidden h-24 w-24 text-mint-400/60 lg:block" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8 xl:gap-14">
        {/* copy */}
        <div className="lg:col-span-6">
          <p className="animate-rise inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-bold shadow-soft">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint-600" />
            </span>
            Now welcoming new patients &amp; families
          </p>

          <h1
            id="hero-title"
            className="h-display mt-6 animate-rise text-[clamp(2.75rem,7.2vw,5.9rem)] font-extrabold [animation-delay:80ms]"
          >
            Your Smile Deserves the{" "}
            <span className="relative inline-block whitespace-nowrap text-coral-600">
              Best Care.
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-mint-400 sm:-bottom-3 sm:h-4" />
            </span>
          </h1>

          <p className="mt-7 max-w-xl animate-rise text-[1.1rem] leading-relaxed text-charcoal-600 [animation-delay:160ms] sm:text-xl">
            {siteConfig.name} is a friendly, modern clinic where gentle care meets beautiful results. From
            first check-ups to full smile makeovers, we make every visit calm, clear and genuinely enjoyable.
          </p>

          <div className="mt-9 grid animate-rise grid-cols-2 gap-3 [animation-delay:240ms] sm:flex sm:flex-wrap">
            <ButtonLink href="/contact#book" size="lg" arrow className="col-span-2">
              Book Your Visit
            </ButtonLink>
            <WhatsAppButton size="md" className="sm:min-h-14 sm:px-7 sm:text-base" />
            <CallButton size="md" variant="outline" className="sm:min-h-14 sm:px-7 sm:text-base" />
          </div>

          <dl className="mt-10 grid animate-rise grid-cols-2 items-center gap-x-6 gap-y-5 [animation-delay:320ms] sm:flex sm:flex-wrap sm:gap-x-8">
            <div className="col-span-2 sm:col-span-1">
              <dt className="sr-only">Average rating</dt>
              <dd className="flex items-center gap-3">
                <span className="font-display text-4xl font-extrabold">{siteConfig.stats.rating}</span>
                <span className="leading-tight">
                  <Stars />
                  <span className="mt-0.5 block text-sm font-semibold text-charcoal-600">
                    {siteConfig.stats.reviews} reviews
                  </span>
                </span>
              </dd>
            </div>
            <div className="hidden h-10 w-px bg-charcoal-200 sm:block" aria-hidden="true" />
            <div>
              <dt className="text-sm font-semibold text-charcoal-600">Happy patients</dt>
              <dd className="font-display text-3xl font-extrabold">{siteConfig.stats.patients}</dd>
            </div>
            <div className="hidden h-10 w-px bg-charcoal-200 sm:block" aria-hidden="true" />
            <div>
              <dt className="text-sm font-semibold text-charcoal-600">Years of care</dt>
              <dd className="font-display text-3xl font-extrabold">{siteConfig.stats.years}</dd>
            </div>
          </dl>
        </div>

        {/* visual */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl pb-12 pl-2 pr-2 pt-6 sm:px-8 lg:max-w-none lg:pl-8 lg:pr-0">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-8 top-10 -rotate-3 rounded-[3rem_8rem_3rem_8rem] bg-mint-300 sm:inset-x-10"
            />
            <div className="relative aspect-[5/5.4] animate-rise overflow-hidden rounded-[3rem_8rem_3rem_8rem] bg-mint-100 shadow-pop [animation-delay:120ms] sm:aspect-[5/4.6]">
              <Image
                src="/images/hero-consult.jpg"
                alt="A smiling SmileCraft dentist explaining a treatment model to a relaxed patient"
                fill
                priority
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 48vw, (min-width: 640px) 576px, 94vw"
                className="object-cover"
                style={{ objectPosition: "42% 50%" }}
              />
            </div>

            {/* rotating badge */}
            <div className="absolute -top-1 right-0 h-28 w-28 sm:right-3 sm:top-0 sm:h-32 sm:w-32 lg:-right-2">
              <div className="relative grid h-full w-full place-items-center rounded-full bg-coral-400 shadow-soft">
                <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full animate-spin-slow">
                  <defs>
                    <path id="hero-badge-circle" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                  </defs>
                  <text fontSize="10.5" fontWeight="800" className="fill-charcoal-900">
                    <textPath href="#hero-badge-circle" textLength="262" lengthAdjust="spacing">
                      GENTLE • FRIENDLY • MODERN •
                    </textPath>
                  </text>
                </svg>
                <ToothIcon className="h-11 w-11 text-white" />
              </div>
            </div>

            {/* next slot chip */}
            <div className="absolute left-0 top-16 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-pop sm:-left-2 sm:top-20 lg:-left-2">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint-200 text-mint-800">
                <CalendarClock aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-bold uppercase tracking-wider text-charcoal-500">Next free slot</span>
                <span className="block font-display text-lg font-extrabold">Today, 4:30 pm</span>
              </span>
            </div>

            {/* kids photo bubble */}
            <div className="absolute bottom-0 right-0 sm:right-10 lg:right-6">
              <div className="relative h-28 w-28 animate-float-rev overflow-hidden rounded-full border-[6px] border-cream shadow-pop sm:h-36 sm:w-36">
                <Image
                  src="/images/kid-chair.jpg"
                  alt="A happy child smiling in the dentist's chair"
                  fill
                  sizes="150px"
                  className="object-cover"
                  style={{ objectPosition: "50% 30%" }}
                />
              </div>
            </div>

            {/* love note */}
            <div className="absolute bottom-3 left-2 flex animate-float-slow items-center gap-3 rounded-full bg-charcoal-900 py-2.5 pl-3 pr-5 text-white shadow-pop sm:left-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-coral-500 text-charcoal-900">
                <Heart aria-hidden="true" className="h-4 w-4" fill="currentColor" />
              </span>
              <span className="text-sm font-bold leading-tight">
                Loved by
                <br />
                <span className="text-mint-300">{siteConfig.stats.patients} patients</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
