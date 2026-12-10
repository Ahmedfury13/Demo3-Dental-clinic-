import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  Eye,
  Flame,
  HandHeart,
  Lightbulb,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Syringe,
  Target,
  Wind,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { doctors } from "@/data/doctors";
import { BookButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { Blob, DotGrid, Sparkle } from "@/components/ui/Decor";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "About Us – Our Story, Team & Technology",
  description:
    "Meet SmileCraft Dental Care: our story, philosophy, mission and vision, our friendly and experienced dental team, and the technology that keeps every visit comfortable and safe.",
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: "2010", title: "A two-chair practice", text: "Dr. Amelia Hart opens SmileCraft with two chairs, a small team and a big idea: dentistry without the dread." },
  { year: "2015", title: "A bigger, brighter home", text: "Word of mouth fills the diary, so we move to Marylebone High Street with six treatment rooms and a proper children's corner." },
  { year: "2019", title: "Going fully digital", text: "3D scanning, digital X-rays and smile design arrive – making visits quicker, clearer and far more comfortable." },
  { year: "Today", title: `${siteConfig.stats.patients} smiles and counting`, text: "A team of six dentists, hygienists and nurses caring for families across London – and still never rushing a patient." },
];

const principles = [
  { icon: MessagesSquare, title: "Listen first", text: "Your worries, goals and budget shape the plan – never the other way round.", bg: "bg-mint-200", chip: "bg-white text-mint-700" },
  { icon: Lightbulb, title: "Explain everything", text: "Plain-English explanations, screens and models, so you always know the why.", bg: "bg-coral-100", chip: "bg-coral-500 text-charcoal-900" },
  { icon: HandHeart, title: "Always gentle", text: "Slow, careful, comfort-first dentistry. You can pause us any time.", bg: "bg-sand", chip: "bg-white text-coral-600" },
  { icon: ShieldCheck, title: "Prevention over cure", text: "The best treatment is the one you never need, so we invest in keeping you healthy.", bg: "bg-charcoal-900 text-white", chip: "bg-mint-300 text-charcoal-900" },
];

const technology = [
  { image: "/images/equip-panoramic.jpg", title: "Digital panoramic X-ray", text: "Low-dose, high-detail imaging that appears on screen in seconds.", pos: "50% 40%" },
  { image: "/images/equip-monitor.jpg", title: "3D planning & smile design", text: "We map implants and aligners digitally and show you the result before you commit.", pos: "50% 40%" },
  { image: "/images/equip-tablet.jpg", title: "See what we see", text: "Review your X-rays and scans together on a tablet – no jargon, no guessing.", pos: "50% 50%" },
  { image: "/images/equip-tray.jpg", title: "Sterilisation you can see", text: "Autoclaved instruments are opened from sealed pouches right in front of you.", pos: "50% 50%" },
  { image: "/images/equip-implant-kit.jpg", title: "Guided implant surgery", text: "A precision surgical kit and guides for accurate, comfortable implant placement.", pos: "50% 45%" },
  { image: "/images/equip-sedation.jpg", title: "Relaxation sedation", text: "Gentle nitrous-oxide sedation for nervous patients and longer treatments.", pos: "50% 45%" },
];

const safety = [
  { icon: Sparkles, title: "Hospital-grade sterilisation", text: "Class B autoclaves and sealed, single-patient instrument pouches." },
  { icon: Syringe, title: "Single-use where it matters", text: "Needles, tips, bibs and cups are used once, then safely disposed of." },
  { icon: Wind, title: "Purified air", text: "Medical-grade air filtration and high-volume suction in every room." },
  { icon: Flame, title: "Anxiety-friendly care", text: "Sedation options, regular breaks and a simple stop signal you control." },
  { icon: Accessibility, title: "Accessible for everyone", text: "Step-free entrance, wide doors and an accessible restroom." },
  { icon: ShieldCheck, title: "Low-dose digital imaging", text: "Digital X-rays use far less radiation than traditional film." },
];

export default function AboutPage() {
  const combinedYears = doctors.reduce((sum, d) => sum + d.years, 0);
  const languages = new Set(doctors.flatMap((d) => d.languages)).size;

  return (
    <>
      <PageHero
        eyebrow="About SmileCraft"
        crumb="About"
        title={
          <>
            Dentistry with a <span className="text-coral-600">human</span> touch.
          </>
        }
        description="We started SmileCraft because we believed a dental clinic could feel more like a friendly neighbourhood café than a hospital waiting room. Fifteen years on, that idea still guides everything we do."
        image={{
          src: "/images/team-treatment.jpg",
          alt: "A SmileCraft dentist and assistant caring for a patient together",
          position: "40% 50%",
        }}
        shape="blobby"
        actions={
          <>
            <BookButton size="lg" arrow />
            <ButtonLink href="/doctors" variant="outline" size="lg">
              Meet our dentists
            </ButtonLink>
          </>
        }
      />

      {/* OUR STORY */}
      <section aria-labelledby="story-title" className="overflow-x-clip py-16 lg:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md pb-12 lg:max-w-none">
              <Blob className="absolute -left-16 -top-12 h-80 w-80 text-mint-200" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem_8rem_2.5rem_2.5rem] shadow-pop">
                <Image
                  src="/images/clinic-corridor.jpg"
                  alt="The calm, plant-lined corridor at SmileCraft Dental Care"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-0 right-0 aspect-[4/3] w-3/5 rotate-3 overflow-hidden rounded-[2rem] border-[6px] border-cream shadow-pop">
                <Image
                  src="/images/reception-lobby.jpg"
                  alt="SmileCraft's welcoming reception area"
                  fill
                  sizes="(min-width: 1024px) 24vw, 55vw"
                  className="object-cover"
                />
              </div>
              <DotGrid className="absolute -left-4 bottom-16 h-20 w-20 text-coral-300" />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7 lg:pl-8">
            <SectionHeading
              eyebrow="Our story"
              title={
                <span id="story-title">
                  From two chairs to <span className="text-coral-600">thousands of smiles.</span>
                </span>
              }
              description="After a decade in busy hospital dentistry, Dr. Amelia Hart saw how many people were avoiding care simply because they felt rushed, judged or scared. SmileCraft was her answer: unhurried appointments, honest advice and a space people actually like walking into."
            />
            <ol className="mt-10 space-y-5 border-l-4 border-mint-200 pl-6 sm:pl-8">
              {timeline.map((item) => (
                <li key={item.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.2rem] top-1.5 h-4 w-4 rounded-full border-4 border-cream bg-coral-500 sm:-left-[2.7rem]"
                  />
                  <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-coral-700">{item.year}</p>
                  <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-charcoal-600">{item.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section aria-labelledby="philosophy-title" className="py-12 lg:py-20">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our philosophy"
              align="center"
              title={
                <span id="philosophy-title">
                  Four simple ideas behind <span className="text-coral-600">every appointment.</span>
                </span>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 80} className={i % 2 === 1 ? "lg:translate-y-8" : undefined}>
                  <div
                    className={cn(
                      "group h-full rounded-[2.25rem] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop",
                      i % 2 === 0 ? "rounded-bl-[4.5rem]" : "rounded-tr-[4.5rem]",
                      p.bg,
                    )}
                  >
                    <span className={cn("grid h-14 w-14 place-items-center rounded-2xl shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", p.chip)}>
                      <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-extrabold">{p.title}</h3>
                    <p className={cn("mt-2 leading-relaxed", p.bg.includes("text-white") ? "text-charcoal-200" : "text-charcoal-700")}>{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section aria-label="Mission and vision" className="px-3 py-14 sm:px-5 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-[2.5rem] rounded-br-[7rem] bg-mint-300 p-8 sm:p-12">
              <Blob className="absolute -right-16 -top-16 h-64 w-64 text-mint-200" />
              <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white text-mint-700 shadow-soft">
                <Target aria-hidden="true" className="h-8 w-8" />
              </span>
              <h2 className="relative mt-6 font-display text-4xl font-extrabold">Our mission</h2>
              <p className="relative mt-4 max-w-lg text-xl leading-relaxed text-charcoal-800">
                To make high-quality dental care feel welcoming, understandable and stress-free for every
                person who walks through our door – from a toddler&apos;s first check-up to a grandparent&apos;s new smile.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative h-full overflow-hidden rounded-[2.5rem] rounded-tl-[7rem] bg-coral-400 p-8 sm:p-12">
              <Blob className="absolute -bottom-16 -left-16 h-64 w-64 text-coral-300" />
              <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white text-coral-600 shadow-soft">
                <Eye aria-hidden="true" className="h-8 w-8" />
              </span>
              <h2 className="relative mt-6 font-display text-4xl font-extrabold">Our vision</h2>
              <p className="relative mt-4 max-w-lg text-xl leading-relaxed text-charcoal-800">
                A community where nobody delays dental care out of fear or cost, where healthy smiles are
                the norm, and where visiting the dentist is something people genuinely look forward to.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TEAM */}
      <section aria-labelledby="team-title" className="overflow-x-clip py-16 lg:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our team"
              title={
                <span id="team-title">
                  Friendly faces, <span className="text-coral-600">experienced hands.</span>
                </span>
              }
              description="Behind every smooth appointment is a team that genuinely likes looking after people – dentists, hygienists, nurses and front-of-house, all working as one."
            />
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: String(doctors.length), label: "Dentists" },
                { value: `${combinedYears}+`, label: "Years combined" },
                { value: String(languages), label: "Languages spoken" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={cn(
                    "rounded-3xl p-4 text-center",
                    i === 0 ? "bg-mint-200" : i === 1 ? "bg-coral-100" : "bg-sand",
                  )}
                >
                  <dd className="font-display text-3xl font-extrabold sm:text-4xl">{stat.value}</dd>
                  <dt className="mt-1 text-xs font-bold text-charcoal-600 sm:text-sm">{stat.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <ButtonLink href="/doctors" size="lg" arrow>
                Meet the dentists
              </ButtonLink>
            </div>
          </Reveal>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-7">
            {doctors.map((doc, i) => (
              <li key={doc.slug} className={cn(i % 3 === 1 && "sm:translate-y-8")}>
                <Reveal delay={(i % 3) * 80}>
                  <Link
                    href={`/doctors#${doc.slug}`}
                    className="group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-mint-200 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop"
                    aria-label={`${doc.name}, ${doc.role}`}
                  >
                    <Image
                      src={doc.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 45vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-900/85 to-transparent p-4 pt-12 text-white">
                      <span className="block font-display text-base font-extrabold leading-tight sm:text-lg">{doc.name}</span>
                      <span className="block text-xs font-semibold text-mint-200 sm:text-sm">{doc.role}</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section aria-labelledby="tech-title" className="px-3 py-10 sm:px-5 lg:py-16">
        <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2.5rem] bg-mint-100 px-6 py-14 sm:rounded-[3.5rem] sm:px-10 lg:px-14 lg:py-20">
          <Sparkle className="pointer-events-none absolute right-[6%] top-10 h-9 w-9 animate-wiggle text-coral-500" />
          <Reveal>
            <SectionHeading
              eyebrow="Technology & facilities"
              title={
                <span id="tech-title">
                  Smart technology, <span className="text-coral-600">kinder dentistry.</span>
                </span>
              }
              description="We invest in modern equipment for one reason – it makes your treatment faster, more accurate and more comfortable."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technology.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <article className="group h-full overflow-hidden rounded-[2rem] bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ objectPosition: item.pos }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-charcoal-600">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COMFORT & SAFETY */}
      <section aria-labelledby="safety-title" className="overflow-x-clip py-16 lg:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Patient comfort & safety"
              title={
                <span id="safety-title">
                  Safe, clean and <span className="text-coral-600">completely calm.</span>
                </span>
              }
              description="Your safety is non-negotiable and your comfort is our obsession. Here's what's behind the scenes."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {safety.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint-200 text-mint-800">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-extrabold leading-tight">{item.title}</span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-charcoal-600">{item.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rotate-3 rounded-[3rem_7rem_3rem_7rem] bg-coral-200" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem_7rem_3rem_7rem] shadow-pop">
                <Image
                  src="/images/clinic-bright-room.jpg"
                  alt="A bright, spotless SmileCraft treatment room"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -left-2 bottom-8 flex -rotate-3 items-center gap-3 rounded-3xl bg-charcoal-900 p-4 pr-6 text-white shadow-pop sm:-left-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint-300 text-charcoal-900">
                  <ShieldCheck aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="font-display text-lg font-extrabold leading-tight">
                  Sterilised.
                  <br />
                  Sealed. Safe.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PHOTOS */}
      <section aria-labelledby="photos-title" className="pb-10 pt-6 lg:pb-16">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <h2 id="photos-title" className="h-display max-w-xl text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold">
                A look around <span className="text-coral-600">the clinic.</span>
              </h2>
              <ButtonLink href="/gallery" variant="outline" arrow>
                See the full gallery
              </ButtonLink>
            </div>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { src: "/images/clinic-blue-chairs.jpg", alt: "Treatment room with a blue dental chair", r: "rounded-[2rem_2rem_2rem_5rem]" },
              { src: "/images/reception-desk.jpg", alt: "The SmileCraft reception desk", r: "rounded-[2rem_5rem_2rem_2rem]" },
              { src: "/images/clinic-engine.jpg", alt: "A light-filled operatory", r: "rounded-[5rem_2rem_2rem_2rem]" },
              { src: "/images/team-hygiene.jpg", alt: "Our hygiene team caring for a patient", r: "rounded-[2rem_2rem_5rem_2rem]" },
            ].map((p, i) => (
              <li key={p.src} className={cn(i % 2 === 1 && "lg:translate-y-6")}>
                <Reveal delay={i * 70}>
                  <div className={cn("group relative aspect-[4/5] overflow-hidden bg-mint-100 shadow-soft", p.r)}>
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 23vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
