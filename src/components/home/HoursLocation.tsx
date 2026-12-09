import { HoursCard } from "@/components/sections/HoursCard";
import { MapCard } from "@/components/sections/MapCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HoursLocation() {
  return (
    <section aria-labelledby="visit-title" className="py-16 lg:py-24">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Visit us"
            title={
              <span id="visit-title">
                Come say <span className="text-coral-600">hello.</span>
              </span>
            }
            description="We're right on Marylebone High Street, a short walk from the station, with late evenings and Saturday appointments."
          />
        </Reveal>
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className="h-full min-w-0">
            <HoursCard className="h-full" />
          </Reveal>
          <Reveal delay={120} className="h-full min-w-0">
            <MapCard className="h-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
