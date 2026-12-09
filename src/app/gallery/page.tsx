import type { Metadata } from "next";
import { galleryImages } from "@/data/gallery";
import { BookButton } from "@/components/ui/ActionButtons";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";

export const metadata: Metadata = {
  title: "Clinic Gallery – Inside SmileCraft",
  description:
    "Take a look inside SmileCraft Dental Care: bright clinic interiors, a welcoming reception, modern dental equipment, treatment rooms, our friendly team and happy patients.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        crumb="Gallery"
        title={
          <>
            Step inside <span className="text-coral-600">SmileCraft.</span>
          </>
        }
        description={`${galleryImages.length} photos of our rooms, equipment, team and the patients who make our days. Tap any photo to see it full size.`}
        image={{
          src: "/images/clinic-open-room.jpg",
          alt: "A bright, open SmileCraft treatment room",
          position: "50% 50%",
        }}
        shape="blobby"
        accent="coral"
        actions={<BookButton size="lg" arrow label="Book a visit" />}
      />

      <section aria-label="Photo gallery" className="pb-16 pt-4 lg:pb-24">
        <div className="container-x">
          <GalleryExplorer />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
