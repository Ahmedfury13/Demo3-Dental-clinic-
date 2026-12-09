import type { Metadata } from "next";
import { GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { doctors } from "@/data/doctors";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DoctorCard } from "@/components/sections/DoctorCard";

export const metadata: Metadata = {
  title: "Our Doctors – Meet the Dentists",
  description:
    "Meet the SmileCraft dentists: experienced, friendly specialists in cosmetic dentistry, implants, orthodontics, pediatric care and root canal treatment. Book with your preferred dentist today.",
  alternates: { canonical: "/doctors" },
};

const promises = [
  { icon: ShieldCheck, title: "Registered & insured", text: "Every dentist is fully registered, insured and regularly audited." },
  { icon: GraduationCap, title: "Always learning", text: "Ongoing training in the latest techniques, well beyond the minimum." },
  { icon: HeartHandshake, title: "Team-based care", text: "Your dentists collaborate, so you benefit from every specialism." },
];

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our doctors"
        crumb="Doctors"
        title={
          <>
            Meet the people who&apos;ll <span className="text-coral-600">make you smile.</span>
          </>
        }
        description="Six experienced dentists, one shared promise: to treat you the way we'd want our own families treated – gently, honestly and without ever rushing."
        image={{
          src: "/images/team-pair.jpg",
          alt: "Two SmileCraft team members standing together in the clinic",
          position: "50% 24%",
        }}
        shape="arch"
        actions={
          <>
            <BookButton size="lg" arrow />
            <ButtonLink href="#team" variant="outline" size="lg">
              See all dentists
            </ButtonLink>
          </>
        }
      />

      <section id="team" aria-label="Our dentists" className="scroll-mt-28 pb-16 pt-4 lg:pb-24">
        <div className="container-x">
          <ul className="grid gap-6 pb-10 md:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor, i) => (
              <li key={doctor.slug} className={cn(i % 3 === 1 && "xl:translate-y-10")}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <DoctorCard doctor={doctor} priority={i < 3} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Our promises" className="pb-6 lg:pb-10">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-3">
            {promises.map((item, i) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="flex h-full gap-4 rounded-[2rem] bg-mint-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-mint-800 shadow-soft">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-extrabold leading-tight">{item.title}</h3>
                        <p className="mt-1 leading-relaxed text-charcoal-700">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBanner
        title={
          <>
            Find the dentist
            <br className="hidden sm:block" /> who&apos;s right for you.
          </>
        }
        description="Not sure who to book with? Message us and we'll happily match you with the dentist best suited to what you need."
      />
    </>
  );
}
