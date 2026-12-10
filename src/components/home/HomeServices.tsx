import { getService, services } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Blob } from "@/components/ui/Decor";

const featured = [
  "teeth-whitening",
  "smile-makeovers",
  "orthodontics",
  "pediatric-dentistry",
  "dental-implants",
  "emergency-dental-care",
]
  .map((slug) => getService(slug))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

export function HomeServices() {
  return (
    <section aria-labelledby="home-services-title" className="relative overflow-x-clip py-16 lg:py-24">
      <Blob className="pointer-events-none absolute -right-40 top-10 h-96 w-96 text-mint-100" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Our treatments"
              title={
                <span id="home-services-title">
                  Care for every <span className="text-coral-600">smile</span>, at every age.
                </span>
              }
              description="From first teeth to forever smiles – pick a treatment to learn more or book straight away."
            />
          </Reveal>
          <Reveal delay={120}>
            <ButtonLink href="/services" variant="outline" arrow>
              Explore all {services.length} treatments
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 pb-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={(i % 3) * 90}
              className={i % 3 === 1 ? "lg:translate-y-8" : undefined}
            >
              <ServiceCard service={service} index={i} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
