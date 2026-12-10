import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Blob, DotGrid, Ring, Sparkle, Squiggle } from "./Decor";
import { Eyebrow } from "./SectionHeading";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Name shown in the breadcrumb */
  crumb: string;
  image: { src: string; alt: string; position?: string };
  actions?: ReactNode;
  /** Shape of the framed photo */
  shape?: "arch" | "leaf" | "blobby";
  accent?: "mint" | "coral";
};

const shapes = {
  arch: "rounded-t-[999px] rounded-b-[2.5rem]",
  leaf: "rounded-tl-[6rem] rounded-br-[6rem] rounded-tr-[2rem] rounded-bl-[2rem]",
  blobby: "rounded-[3rem_8rem_3rem_8rem]",
};

/** Shared header band used by the inner pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
  image,
  actions,
  shape = "leaf",
  accent = "mint",
}: Props) {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
      {/* decorative background */}
      <Blob
        className={cn(
          "pointer-events-none absolute -left-24 top-24 h-72 w-72 opacity-70",
          accent === "mint" ? "text-mint-200" : "text-coral-100",
        )}
      />
      <DotGrid className="pointer-events-none absolute right-6 top-28 hidden h-28 w-28 text-coral-300/70 lg:block" />
      <Ring className="pointer-events-none absolute -bottom-10 left-1/2 hidden h-28 w-28 text-mint-200 lg:block" />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="animate-rise lg:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-charcoal-500">
            <Link href="/" className="rounded px-1 transition-colors hover:text-charcoal-900">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span aria-current="page" className="text-charcoal-900">
              {crumb}
            </span>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="h-display mt-5 text-[clamp(2.5rem,6.2vw,5rem)] font-extrabold text-charcoal-900">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-charcoal-600 sm:text-lg">
            {description}
          </p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>

        <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms] lg:col-span-5 lg:max-w-none">
          <div
            className={cn(
              "absolute -inset-3 -rotate-3 sm:-inset-4",
              shapes[shape],
              accent === "mint" ? "bg-mint-300" : "bg-coral-300",
            )}
            aria-hidden="true"
          />
          <div
            className={cn(
              "relative aspect-[5/4] overflow-hidden bg-mint-100 shadow-pop sm:aspect-[4/3] lg:aspect-[4/4.2]",
              shapes[shape],
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 448px, 90vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "center" }}
            />
          </div>
          <Sparkle className="absolute -right-2 -top-6 h-10 w-10 animate-wiggle text-coral-500" />
          <Squiggle className="absolute -bottom-6 -left-4 h-4 w-28 text-coral-500" />
        </div>
      </div>
    </section>
  );
}
