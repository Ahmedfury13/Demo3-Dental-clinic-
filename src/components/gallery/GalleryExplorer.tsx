"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryCategories, galleryImages, type GalleryCategory, type GalleryImage } from "@/data/gallery";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/components/ui/useScrollLock";

function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const open = index !== null;
  const current = index !== null ? items[index] : null;
  useScrollLock(open);

  const go = useCallback(
    (delta: number) => {
      if (index === null || items.length === 0) return;
      onChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const navButton =
    "absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-charcoal-900 shadow-pop backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 sm:h-14 sm:w-14";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Photo viewer"
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-white"
    >
      {current && index !== null && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-4 px-4 pb-6 pt-20 sm:px-20"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (start === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? start) - start;
            if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
          }}
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
            <p className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="grid h-12 w-12 place-items-center rounded-full bg-coral-500 text-charcoal-900 shadow-pop transition-transform duration-300 hover:rotate-90 hover:scale-105"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(navButton, "left-3 sm:left-5")}>
            <ChevronLeft aria-hidden="true" className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(navButton, "right-3 sm:right-5")}>
            <ChevronRight aria-hidden="true" className="h-6 w-6" />
          </button>

          <figure className="flex max-h-full max-w-full flex-col items-center gap-4">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(min-width: 1024px) 80vw, 100vw"
              quality={85}
              priority
              className="h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full animate-lightbox rounded-[1.5rem] object-contain shadow-pop sm:rounded-[2rem]"
            />
            <figcaption className="max-w-xl text-balance text-center font-display text-lg font-bold sm:text-xl">
              {current.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </dialog>
  );
}

const radii = [
  "rounded-[1.75rem]",
  "rounded-[1.75rem_4rem_1.75rem_1.75rem]",
  "rounded-[1.75rem_1.75rem_4rem_1.75rem]",
  "rounded-[4rem_1.75rem_1.75rem_1.75rem]",
];

/** Masonry gallery with category filter and click-to-expand lightbox. */
export function GalleryExplorer() {
  const [category, setCategory] = useState<"all" | GalleryCategory>("all");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () => (category === "all" ? galleryImages : galleryImages.filter((img) => img.category === category)),
    [category],
  );

  return (
    <div>
      <div role="group" aria-label="Filter photos by category" className="flex flex-wrap gap-2.5">
        {galleryCategories.map((c) => {
          const isActive = category === c.id;
          const count = c.id === "all" ? galleryImages.length : galleryImages.filter((i) => i.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(c.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-5 text-[0.95rem] font-bold transition-all duration-300",
                isActive
                  ? "border-charcoal-900 bg-charcoal-900 text-white shadow-soft"
                  : "border-charcoal-200 bg-white text-charcoal-700 hover:-translate-y-0.5 hover:border-charcoal-900",
              )}
            >
              {c.label}
              <span
                className={cn(
                  "grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs",
                  isActive ? "bg-coral-500 text-charcoal-900" : "bg-mint-200 text-mint-900",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {items.length} photos
      </p>

      <ul key={category} className="mt-10 animate-fade columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {items.map((img, i) => (
          <li key={img.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Expand photo: ${img.caption}`}
              aria-haspopup="dialog"
              className={cn(
                "group relative block w-full overflow-hidden bg-mint-100 text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-pop",
                radii[i % radii.length],
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                priority={i < 3}
              />
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal-900/75 via-charcoal-900/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="font-display text-lg font-bold leading-snug text-white">{img.caption}</span>
              </span>
              <span className="absolute right-3 top-3 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white/90 text-charcoal-900 opacity-0 shadow-soft transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                <Expand aria-hidden="true" className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={items} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </div>
  );
}
