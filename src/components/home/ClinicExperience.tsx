import Image from "next/image";
import { Accessibility, Baby, Coffee, Headphones, Tv, Wind } from "lucide-react";
import { Blob, Sparkle } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { title: "Say hello", text: "Book on WhatsApp, by phone or online. We reply fast and find a time that suits your day." },
  { title: "Meet & chat", text: "A relaxed consultation – we listen first, then explain everything using screens and models." },
  { title: "Comfortable treatment", text: "Headphones, blankets, gentle numbing and a simple stop signal – you're always in control." },
  { title: "Leave smiling", text: "A clear plan, friendly aftercare tips and fair, upfront costs agreed before we begin." },
];

const perks = [
  { icon: Headphones, label: "Noise-cancelling headphones" },
  { icon: Tv, label: "Ceiling-mounted TV" },
  { icon: Coffee, label: "Fresh tea & coffee" },
  { icon: Baby, label: "Kids' reward corner" },
  { icon: Accessibility, label: "Step-free access" },
  { icon: Wind, label: "Purified, fresh air" },
];

export function ClinicExperience() {
  return (
    <section aria-labelledby="experience-title" className="px-3 py-10 sm:px-5 lg:py-16">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2.5rem] bg-mint-100 sm:rounded-[3.5rem]">
        <Blob className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 text-mint-200" />
        <div className="relative grid gap-14 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-20">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="The SmileCraft experience"
                title={
                  <span id="experience-title">
                    A visit that&apos;s <span className="text-coral-600">comfortable</span> from hello to goodbye.
                  </span>
                }
                description="Dentist nerves are real, and we take them seriously. Here's how we make every appointment feel easy."
              />
            </Reveal>

            <ol className="mt-10 space-y-4">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 80}>
                    <div className="group flex gap-5 rounded-[2rem] bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-pop sm:p-6">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-coral-400 font-display text-xl font-extrabold text-charcoal-900 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-extrabold">{step.title}</h3>
                        <p className="mt-1 leading-relaxed text-charcoal-600">{step.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative mx-auto max-w-xl pb-14 lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[3rem_3rem_3rem_8rem] shadow-pop">
                  <Image
                    src="/images/patient-laugh.jpg"
                    alt="A patient laughing in the dental chair while chatting with his dentist"
                    fill
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-0 right-2 h-36 w-28 -rotate-6 overflow-hidden rounded-[2rem] border-[6px] border-mint-100 shadow-pop sm:right-6 sm:h-48 sm:w-36">
                  <Image
                    src="/images/kid-chair.jpg"
                    alt="A young girl smiling in a blue dental chair"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -left-1 bottom-4 max-w-[13rem] -rotate-3 rounded-3xl bg-white p-4 shadow-pop sm:left-4 sm:max-w-[15rem]">
                  <Sparkle className="h-5 w-5 text-coral-500" />
                  <p className="mt-1 font-display text-lg font-extrabold leading-snug">
                    Feeling anxious? Tell us – we&apos;ll go at your pace.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <h3 className="mt-6 font-display text-2xl font-extrabold">Little comforts, big difference</h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {perks.map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <li
                      key={perk.label}
                      className="flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-bold shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03]"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-mint-200 text-mint-800">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      {perk.label}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
