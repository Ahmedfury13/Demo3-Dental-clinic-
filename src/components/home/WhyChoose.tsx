import Image from "next/image";
import { BadgeCheck, Clock, Heart, ScanLine, ShieldCheck, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/ui/ActionButtons";
import { Blob, Sparkle } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  { icon: Heart, title: "Gentle, pain-free approach", text: "Numbing gels, calm explanations and a stop-signal you control. Nervous patients are our speciality.", tone: "bg-coral-400" },
  { icon: ScanLine, title: "Modern digital technology", text: "3D scans, instant digital X-rays and smile previews – faster visits and clearer answers.", tone: "bg-mint-300" },
  { icon: BadgeCheck, title: "Honest, upfront pricing", text: "You'll always see a clear written plan and cost before any treatment starts. No surprises.", tone: "bg-mint-300" },
  { icon: Users, title: "Families welcome", text: "From toddlers to grandparents, book back-to-back appointments and visit together.", tone: "bg-coral-400" },
  { icon: ShieldCheck, title: "Hospital-grade hygiene", text: "Instruments are sterilised and sealed in front of you, with medical-grade air purification.", tone: "bg-coral-400" },
  { icon: Clock, title: "Flexible & same-day care", text: "Late evenings, Saturdays and same-day emergency appointments to fit real life.", tone: "bg-mint-300" },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="px-3 py-10 sm:px-5 lg:py-16">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2.5rem] bg-charcoal-900 text-white sm:rounded-[3.5rem]">
        <Blob className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 text-mint-800/40" />
        <Blob className="pointer-events-none absolute -bottom-40 right-0 h-[26rem] w-[26rem] rotate-45 text-coral-500/10" />
        <Sparkle className="pointer-events-none absolute right-[8%] top-12 h-8 w-8 animate-wiggle text-coral-400" />

        <div className="relative grid gap-12 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14 lg:py-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                tone="dark"
                eyebrow="Why choose SmileCraft"
                title={
                  <span id="why-title">
                    Dentistry that feels as good as the <span className="text-coral-400">results look.</span>
                  </span>
                }
                description="We designed every detail of SmileCraft – from the lighting to the language we use – around one idea: you should look forward to your dental visits."
              />
            </Reveal>

            <Reveal delay={120} className="mt-10">
              <div className="relative">
                <div className="relative aspect-[4/3] -rotate-2 overflow-hidden rounded-[2.5rem_2.5rem_5rem_2.5rem] shadow-pop transition-transform duration-500 hover:rotate-0">
                  <Image
                    src="/images/clinic-bear-chair.jpg"
                    alt="Bright, modern treatment room at SmileCraft with large windows"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 right-3 rotate-3 rounded-3xl bg-mint-300 px-5 py-3 text-charcoal-900 shadow-pop">
                  <span className="block font-display text-3xl font-extrabold leading-none">{siteConfig.stats.rating}/5</span>
                  <span className="text-sm font-bold">{siteConfig.stats.reviews} reviews</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="mt-12">
              <BookButton size="lg" arrow />
            </Reveal>
          </div>

          <ul className="grid gap-4 self-start sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <li key={reason.title} className={cn(i % 2 === 1 && "sm:translate-y-8")}>
                  <Reveal delay={(i % 2) * 100} className="h-full">
                    <div className="group h-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12] sm:p-7">
                      <span
                        className={cn(
                          "grid h-14 w-14 place-items-center rounded-2xl text-charcoal-900 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
                          reason.tone,
                        )}
                      >
                        <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-extrabold">{reason.title}</h3>
                      <p className="mt-2 leading-relaxed text-charcoal-200">{reason.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
