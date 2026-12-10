import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tiles = [
  { src: "/images/clinic-bear-chair.jpg", alt: "Bright treatment room with panoramic windows", span: "col-span-2 md:row-span-2", pos: "50% 50%" },
  { src: "/images/reception-desk.jpg", alt: "SmileCraft reception desk", span: "", pos: "50% 50%" },
  { src: "/images/equip-tablet.jpg", alt: "Dentist reviewing an X-ray on a tablet", span: "", pos: "50% 50%" },
  { src: "/images/team-treatment.jpg", alt: "The team caring for a patient", span: "", pos: "50% 40%" },
  { src: "/images/kid-checkup.jpg", alt: "A child enjoying a friendly dental check-up", span: "", pos: "50% 50%", cta: true },
];

export function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-preview-title" className="py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Peek inside"
              title={
                <span id="gallery-preview-title">
                  Bright, calm &amp; <span className="text-coral-600">nothing like a clinic.</span>
                </span>
              }
              description="Take a look around our rooms, our tech and the friendly faces you'll meet."
            />
          </Reveal>
          <Reveal delay={120}>
            <ButtonLink href="/gallery" variant="outline" arrow icon={<Images aria-hidden="true" className="h-4 w-4" />}>
              Open the full gallery
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {tiles.map((tile, i) => (
              <Link
                key={tile.src}
                href="/gallery"
                aria-label={tile.cta ? `Open the full gallery (${galleryImages.length} photos)` : `View gallery: ${tile.alt}`}
                className={cn(
                  "group relative block overflow-hidden bg-mint-100",
                  i === 0 ? "aspect-[16/11] rounded-[2.5rem_2.5rem_2.5rem_6rem] md:aspect-auto md:min-h-[26rem]" : "aspect-square rounded-[2rem]",
                  i === 2 && "rounded-tr-[4rem]",
                  i === 3 && "rounded-bl-[4rem]",
                  tile.span,
                )}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ objectPosition: tile.pos }}
                />
                {tile.cta ? (
                  <span className="absolute inset-0 grid place-items-center bg-coral-500/85 p-3 text-center transition-colors group-hover:bg-coral-500/95">
                    <span className="font-display text-xl font-extrabold leading-tight text-charcoal-900 sm:text-2xl">
                      See all {galleryImages.length} photos
                      <ArrowUpRight aria-hidden="true" className="mx-auto mt-2 h-7 w-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  </span>
                ) : (
                  <span className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                )}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
