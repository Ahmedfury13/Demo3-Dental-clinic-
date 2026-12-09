"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/cn";
import { Stars } from "@/components/ui/SectionHeading";

const tones: Record<Testimonial["tone"], { card: string; quote: string; text: string; avatar: string; muted: string }> = {
  mint: { card: "bg-mint-200", quote: "text-mint-600/40", text: "text-charcoal-900", avatar: "bg-white text-mint-800", muted: "text-charcoal-700" },
  coral: { card: "bg-coral-100", quote: "text-coral-500/40", text: "text-charcoal-900", avatar: "bg-coral-500 text-charcoal-900", muted: "text-charcoal-700" },
  sand: { card: "bg-sand", quote: "text-coral-500/30", text: "text-charcoal-900", avatar: "bg-white text-coral-700", muted: "text-charcoal-700" },
  charcoal: { card: "bg-charcoal-900", quote: "text-mint-300/40", text: "text-white", avatar: "bg-mint-300 text-charcoal-900", muted: "text-charcoal-200" },
};

/** Swipeable testimonial slider with working previous / next controls. */
export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border-2 border-charcoal-900 text-charcoal-900 transition-all duration-300 hover:bg-charcoal-900 hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex items-center gap-4 rounded-full bg-white py-2 pl-2 pr-6 shadow-soft">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-coral-500 font-display text-xl font-extrabold text-charcoal-900">
            {siteConfig.stats.rating}
          </span>
          <span className="leading-tight">
            <Stars />
            <span className="mt-1 block text-sm font-semibold text-charcoal-600">
              from {siteConfig.stats.reviews} patient reviews
            </span>
          </span>
        </div>
        <div className="flex gap-3" role="group" aria-label="Testimonial controls">
          <button type="button" onClick={() => scrollByCard(-1)} disabled={!canPrev} className={arrow} aria-label="Previous testimonials">
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => scrollByCard(1)} disabled={!canNext} className={arrow} aria-label="Next testimonials">
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Patient testimonials"
        tabIndex={0}
        className="no-scrollbar -mx-5 mt-8 flex scroll-px-5 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-12 pt-3 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10"
      >
        {testimonials.map((t, i) => {
          const tone = tones[t.tone];
          return (
            <figure
              key={t.name}
              data-card
              className={cn(
                "relative flex w-[86%] shrink-0 snap-start flex-col rounded-[2.25rem] p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-pop sm:w-[calc(50%-12px)] sm:p-8 lg:w-[calc(33.333%-16px)]",
                tone.card,
                tone.text,
                i % 2 === 1 && "lg:translate-y-6 lg:hover:translate-y-4",
                i % 2 === 0 ? "rounded-br-[4rem]" : "rounded-tl-[4rem]",
              )}
            >
              <Quote aria-hidden="true" className={cn("h-12 w-12", tone.quote)} fill="currentColor" strokeWidth={0} />
              <blockquote className="mt-3 flex-1 text-[1.05rem] leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold", tone.avatar)}>
                  {t.name.charAt(0)}
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-lg font-bold">{t.name}</span>
                  <span className={cn("block text-sm font-semibold", tone.muted)}>{t.treatment}</span>
                </span>
                <Stars className="ml-auto hidden sm:inline-flex" />
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
