import Image from "next/image";
import { Award, Languages } from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/ui/ActionButtons";

const tones: Record<
  Doctor["tone"],
  { card: string; photo: string; chip: string; text: string; muted: string; sticker: string; book: "charcoal" | "coral" }
> = {
  mint: { card: "bg-mint-200", photo: "bg-mint-400", chip: "bg-white/80 text-charcoal-800", text: "text-charcoal-900", muted: "text-charcoal-700", sticker: "bg-coral-500 text-charcoal-900", book: "charcoal" },
  coral: { card: "bg-coral-100", photo: "bg-coral-300", chip: "bg-white/80 text-charcoal-800", text: "text-charcoal-900", muted: "text-charcoal-700", sticker: "bg-mint-300 text-charcoal-900", book: "charcoal" },
  sand: { card: "bg-sand", photo: "bg-mint-300", chip: "bg-white text-charcoal-800", text: "text-charcoal-900", muted: "text-charcoal-700", sticker: "bg-coral-500 text-charcoal-900", book: "charcoal" },
  charcoal: { card: "bg-charcoal-900", photo: "bg-coral-400", chip: "bg-white/10 text-white", text: "text-white", muted: "text-charcoal-200", sticker: "bg-mint-300 text-charcoal-900", book: "coral" },
};

/** Profile card for a single dentist. */
export function DoctorCard({
  doctor,
  className,
  priority = false,
}: {
  doctor: Doctor;
  className?: string;
  priority?: boolean;
}) {
  const t = tones[doctor.tone];
  return (
    <article
      id={doctor.slug}
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col rounded-[2.5rem] p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-pop",
        t.card,
        t.text,
        className,
      )}
    >
      <div className={cn("relative aspect-[4/4.4] overflow-hidden rounded-[2rem] rounded-b-[4rem]", t.photo)}>
        <Image
          src={doctor.image}
          alt={`Portrait of ${doctor.name}, ${doctor.role}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 90vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <span
        className={cn(
          "absolute right-2 top-2 grid h-20 w-20 rotate-12 place-items-center rounded-full text-center leading-none shadow-soft transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110 sm:right-1",
          t.sticker,
        )}
      >
        <span>
          <span className="block font-display text-2xl font-extrabold">{doctor.years}+</span>
          <span className="block text-[0.65rem] font-bold uppercase tracking-wide">years</span>
        </span>
      </span>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4">
        <h3 className="font-display text-[1.75rem] font-extrabold leading-tight">{doctor.name}</h3>
        <p className={cn("mt-1 font-bold", t.muted)}>{doctor.role}</p>

        <p className={cn("mt-3 flex items-start gap-2 text-sm font-semibold", t.muted)}>
          <Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-coral-600" />
          {doctor.qualifications.join(" · ")}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${doctor.shortName}'s specialties`}>
          {doctor.specialties.map((s) => (
            <li key={s} className={cn("rounded-full px-3 py-1 text-[0.8rem] font-bold", t.chip)}>
              {s}
            </li>
          ))}
        </ul>

        <p className={cn("mt-4 flex-1 leading-relaxed", t.muted)}>{doctor.bio}</p>

        <p className={cn("mt-4 flex items-center gap-2 text-sm font-semibold", t.muted)}>
          <Languages aria-hidden="true" className="h-4 w-4 shrink-0" />
          Speaks {doctor.languages.join(", ")}
        </p>

        <BookButton
          variant={t.book}
          className="mt-5 w-full"
          label={`Book with ${doctor.shortName}`}
          context={`I would like to book with ${doctor.name}.`}
        />
      </div>
    </article>
  );
}
