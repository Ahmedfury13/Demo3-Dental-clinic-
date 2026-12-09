import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/ui/ActionButtons";
import type { ButtonVariant } from "@/components/ui/Button";

type Theme = {
  card: string;
  icon: string;
  text: string;
  muted: string;
  num: string;
  blob: string;
  book: ButtonVariant;
  link: string;
};

const themes: Theme[] = [
  { card: "bg-mint-200", icon: "bg-white text-mint-700", text: "text-charcoal-900", muted: "text-charcoal-700", num: "text-mint-700/30", blob: "bg-mint-300/70", book: "charcoal", link: "text-charcoal-900" },
  { card: "bg-coral-100", icon: "bg-coral-500 text-charcoal-900", text: "text-charcoal-900", muted: "text-charcoal-700", num: "text-coral-600/30", blob: "bg-coral-200/80", book: "charcoal", link: "text-charcoal-900" },
  { card: "bg-charcoal-900", icon: "bg-mint-300 text-charcoal-900", text: "text-white", muted: "text-charcoal-200", num: "text-white/15", blob: "bg-charcoal-700/70", book: "coral", link: "text-white" },
  { card: "bg-sand", icon: "bg-white text-coral-600", text: "text-charcoal-900", muted: "text-charcoal-700", num: "text-charcoal-900/15", blob: "bg-sand-200", book: "charcoal", link: "text-charcoal-900" },
  { card: "bg-mint-400", icon: "bg-white text-mint-700", text: "text-charcoal-900", muted: "text-charcoal-800", num: "text-charcoal-900/15", blob: "bg-mint-300/80", book: "charcoal", link: "text-charcoal-900" },
  { card: "bg-coral-300", icon: "bg-white text-coral-600", text: "text-charcoal-900", muted: "text-charcoal-800", num: "text-charcoal-900/15", blob: "bg-coral-200/80", book: "charcoal", link: "text-charcoal-900" },
];

const radii = [
  "rounded-[2.25rem_2.25rem_2.25rem_5rem]",
  "rounded-[2.25rem_5rem_2.25rem_2.25rem]",
];

type Props = {
  service: Service;
  index: number;
  /** When provided, "Learn More" opens a detail panel; otherwise it links to the Services page. */
  onLearnMore?: (service: Service) => void;
  className?: string;
};

/** Colourful service card shared by the Home and Services pages. */
export function ServiceCard({ service, index, onLearnMore, className }: Props) {
  const theme = themes[index % themes.length];
  const Icon = service.icon;

  const learnClasses = cn(
    "group/learn inline-flex items-center gap-1.5 rounded-full py-2 text-[0.95rem] font-bold underline decoration-2 underline-offset-[6px] decoration-current/30 transition-colors hover:decoration-current",
    theme.link,
  );
  const learnInner = (
    <>
      Learn More
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover/learn:translate-x-1"
      />
    </>
  );

  return (
    <article
      id={service.slug}
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop sm:p-7",
        radii[index % 2],
        theme.card,
        theme.text,
        className,
      )}
    >
      {/* decorative blob that swells on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full transition-transform duration-700 group-hover:scale-150",
          theme.blob,
        )}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={cn(
            "grid h-14 w-14 place-items-center rounded-2xl shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
            theme.icon,
          )}
        >
          <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
        </span>
        <span aria-hidden="true" className={cn("font-display text-5xl font-extrabold leading-none", theme.num)}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-6 font-display text-[1.65rem] font-extrabold leading-tight">{service.title}</h3>
      <p className={cn("relative mt-3 flex-1 text-[1rem] leading-relaxed", theme.muted)}>{service.short}</p>

      <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        {onLearnMore ? (
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className={learnClasses}
            aria-haspopup="dialog"
            aria-label={`Learn more about ${service.title}`}
          >
            {learnInner}
          </button>
        ) : (
          <Link href={`/services#${service.slug}`} className={learnClasses} aria-label={`Learn more about ${service.title}`}>
            {learnInner}
          </Link>
        )}
        <BookButton
          size="sm"
          variant={theme.book}
          context={`I'm interested in ${service.title}.`}
          label="Book Appointment"
        />
      </div>
    </article>
  );
}
