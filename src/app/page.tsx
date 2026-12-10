import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ClinicExperience } from "@/components/home/ClinicExperience";
import { DoctorIntro } from "@/components/home/DoctorIntro";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeServices } from "@/components/home/HomeServices";
import { HoursLocation } from "@/components/home/HoursLocation";
import { Marquee } from "@/components/home/Marquee";
import { WhyChoose } from "@/components/home/WhyChoose";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} – ${siteConfig.tagline}` },
  description:
    "Friendly, modern family dentistry in Marylebone, London. Gentle check-ups, teeth whitening, implants, braces and same-day emergency care. Book on WhatsApp or call today.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <HomeServices />
      <WhyChoose />
      <DoctorIntro />
      <ClinicExperience />

      <section aria-labelledby="testimonials-title" className="overflow-hidden py-16 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Kind words"
              title={
                <span id="testimonials-title">
                  Patients who <span className="text-coral-600">love to smile</span> again.
                </span>
              }
            />
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <Testimonials />
          </Reveal>
        </div>
      </section>

      <GalleryPreview />
      <HoursLocation />
      <CtaBanner />
    </>
  );
}
