import Image from "next/image";
import { Award, GraduationCap, Languages } from "lucide-react";
import { leadDoctor as doc } from "@/data/doctors";
import { BookButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { Blob, DotGrid, Sparkle } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DoctorIntro() {
  return (
    <section aria-labelledby="doctor-intro-title" className="relative overflow-hidden py-16 lg:py-24">
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Blob className="absolute -left-14 -top-10 h-[22rem] w-[22rem] text-mint-200" />
            <DotGrid className="absolute -right-6 bottom-10 h-24 w-24 text-coral-300" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[3rem] bg-mint-300 shadow-pop">
              <Image
                src={doc.image}
                alt={`${doc.name}, ${doc.role} at SmileCraft Dental Care`}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -right-2 bottom-8 flex -rotate-3 items-center gap-3 rounded-3xl bg-coral-400 px-5 py-4 shadow-pop sm:-right-6">
              <span className="font-display text-4xl font-extrabold leading-none">{doc.years}+</span>
              <span className="text-sm font-bold leading-tight">
                years of
                <br />
                happy smiles
              </span>
            </div>
            <Sparkle className="absolute -left-2 top-1/3 h-9 w-9 animate-wiggle text-coral-500" />
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7 lg:pl-10">
          <SectionHeading
            eyebrow="Meet your dentist"
            title={
              <span id="doctor-intro-title">
                Hi, I&apos;m <span className="text-coral-600">{doc.name}</span>.
              </span>
            }
          />
          <p className="mt-6 font-display text-2xl font-bold leading-snug text-mint-800 sm:text-[1.7rem]">
            “{doc.quote}”
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal-600">{doc.bio}</p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <GraduationCap aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
              <span className="text-sm font-semibold leading-snug">{doc.qualifications.join(" · ")}</span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <Award aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
              <span className="text-sm font-semibold leading-snug">{doc.specialties.join(" · ")}</span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft sm:col-span-2">
              <Languages aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
              <span className="text-sm font-semibold leading-snug">Speaks {doc.languages.join(", ")}</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton
              size="lg"
              label={`Book with ${doc.shortName}`}
              context={`I would like to book with ${doc.name}.`}
            />
            <ButtonLink href="/doctors" size="lg" variant="outline" arrow>
              Meet the whole team
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
