import Image from "next/image";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { BookButton, CallButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { Blob, Ring, Sparkle } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  title?: ReactNode;
  description?: ReactNode;
  /** Hide the "booking form" link on the page that already contains the form */
  showFormLink?: boolean;
};

/** Final appointment call-to-action, reused at the end of every page. */
export function CtaBanner({
  title = (
    <>
      Ready for a smile
      <br className="hidden sm:block" /> you&apos;ll love?
    </>
  ),
  description = "Message us on WhatsApp, call the clinic or send a booking request. We usually reply within the hour while we're open – and emergencies are seen the same day.",
  showFormLink = true,
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-10 sm:px-5 lg:py-16">
      <Reveal>
        <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2.5rem] bg-coral-400 sm:rounded-[3.5rem]">
          <Blob className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 text-coral-300" />
          <Blob className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rotate-90 text-coral-500/60" />
          <Ring className="pointer-events-none absolute right-6 top-6 hidden h-20 w-20 text-mint-200 sm:block" />
          <Sparkle className="pointer-events-none absolute bottom-10 left-[44%] hidden h-10 w-10 animate-wiggle text-white lg:block" />

          <div className="relative grid items-center gap-10 px-6 py-14 sm:px-12 lg:grid-cols-12 lg:px-16 lg:py-20">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-charcoal-800">
                {siteConfig.tagline}
              </p>
              <h2
                id="cta-title"
                className="h-display mt-4 text-[clamp(2.4rem,5.4vw,4.5rem)] font-extrabold text-charcoal-900"
              >
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal-800">{description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BookButton size="lg" variant="charcoal" arrow />
                <CallButton size="lg" variant="white" />
                {showFormLink && (
                  <ButtonLink href="/contact#book" size="lg" variant="outline">
                    Use the booking form
                  </ButtonLink>
                )}
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-sm lg:col-span-5 lg:block lg:max-w-none">
              <div className="relative ml-auto aspect-[4/4.4] w-full max-w-md rotate-3 overflow-hidden rounded-[7rem_2rem_7rem_2rem] border-[6px] border-white shadow-pop transition-transform duration-500 hover:rotate-0">
                <Image
                  src="/images/patient-smile.jpg"
                  alt="A happy patient admiring her new smile"
                  fill
                  sizes="(min-width: 1024px) 30vw, 0px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
