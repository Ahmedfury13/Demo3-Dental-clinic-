import { Sparkle } from "@/components/ui/Decor";

const items = [
  "Gentle check-ups",
  "Teeth whitening",
  "Clear aligners",
  "Kids welcome",
  "Same-day emergencies",
  "Dental implants",
  "Smile makeovers",
  "Open Saturdays",
];

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {item}
          </span>
          <Sparkle className="h-5 w-5 shrink-0 text-coral-400" />
        </li>
      ))}
    </ul>
  );
}

/** Playful scrolling ribbon between hero and services. */
export function Marquee() {
  return (
    <div className="relative overflow-hidden py-4 sm:py-6" aria-label="What we offer">
      <div className="-rotate-1 scale-[1.02] bg-charcoal-900 py-4 sm:py-5">
        <div className="marquee-track flex w-max animate-marquee">
          <Track />
          <Track hidden />
        </div>
      </div>
    </div>
  );
}
