"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Clock, Target, X } from "lucide-react";
import { serviceCategories, services, type Service, type ServiceCategory } from "@/data/services";
import { cn } from "@/lib/cn";
import { BookButton, CallButton } from "@/components/ui/ActionButtons";
import { Reveal } from "@/components/ui/Reveal";
import { useScrollLock } from "@/components/ui/useScrollLock";
import { ServiceCard } from "@/components/sections/ServiceCard";

function ServiceDialog({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useScrollLock(Boolean(service));

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (service && !dialog.open) dialog.showModal();
    if (!service && dialog.open) dialog.close();
  }, [service]);

  const Icon = service?.icon;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        // click on the dimmed backdrop (the dialog element itself) closes it
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="service-dialog-title"
      className="m-auto w-[min(94vw,680px)] max-w-none overflow-visible bg-transparent p-0 text-charcoal-900"
    >
      {service && Icon && (
        <div className="max-h-[90dvh] overflow-y-auto overscroll-contain rounded-[2rem] bg-white shadow-pop sm:rounded-[2.5rem]">
          <div className="relative flex items-start gap-4 bg-mint-200 p-6 pr-16 sm:p-8 sm:pr-20">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-mint-700 shadow-soft sm:h-16 sm:w-16">
              <Icon aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint-800">
                {serviceCategories.find((c) => c.id === service.category)?.label}
              </p>
              <h2 id="service-dialog-title" className="mt-1 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                {service.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close treatment details"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-charcoal-900 text-white transition-transform hover:scale-105 active:scale-95"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-lg leading-relaxed text-charcoal-600">{service.long}</p>

            <h3 className="mt-7 font-display text-lg font-extrabold">What&apos;s included</h3>
            <ul className="mt-3 grid gap-2.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-300 text-charcoal-900">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <p className="flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm font-semibold leading-snug">
                <Target aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-charcoal-500">Ideal for</span>
                  {service.idealFor}
                </span>
              </p>
              <p className="flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm font-semibold leading-snug">
                <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-charcoal-500">Typical visit</span>
                  {service.visit}
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton size="lg" context={`I'm interested in ${service.title}.`} />
              <CallButton size="lg" variant="outline" />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** Filterable grid of treatments with a "Learn More" detail dialog. */
export function ServicesExplorer() {
  const [category, setCategory] = useState<"all" | ServiceCategory>("all");
  const [selected, setSelected] = useState<Service | null>(null);

  const visible = useMemo(
    () => (category === "all" ? services : services.filter((s) => s.category === category)),
    [category],
  );

  return (
    <div>
      <div role="group" aria-label="Filter treatments" className="flex flex-wrap gap-2.5">
        {serviceCategories.map((c) => {
          const active = category === c.id;
          const count = c.id === "all" ? services.length : services.filter((s) => s.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-5 text-[0.95rem] font-bold transition-all duration-300",
                active
                  ? "border-charcoal-900 bg-charcoal-900 text-white shadow-soft"
                  : "border-charcoal-200 bg-white text-charcoal-700 hover:-translate-y-0.5 hover:border-charcoal-900",
              )}
            >
              {c.label}
              <span
                className={cn(
                  "grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs",
                  active ? "bg-coral-500 text-charcoal-900" : "bg-mint-200 text-mint-900",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} treatments
      </p>

      <div key={category} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((service, i) => (
          <Reveal key={service.slug} delay={(i % 3) * 80}>
            <ServiceCard
              service={service}
              index={services.indexOf(service)}
              onLearnMore={setSelected}
              className="h-full"
            />
          </Reveal>
        ))}
      </div>

      <ServiceDialog service={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
