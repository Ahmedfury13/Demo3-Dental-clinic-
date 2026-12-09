import type { Metadata } from "next";
import { Banknote, CalendarHeart, MessageCircleHeart } from "lucide-react";
import { services } from "@/data/services";
import { BookButton, CallButton } from "@/components/ui/ActionButtons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";

export const metadata: Metadata = {
  title: "Dental Services & Treatments",
  description:
    "General dentistry, preventive care, teeth whitening, smile makeovers, dental implants, root canal treatment, orthodontics, pediatric and cosmetic dentistry, plus same-day emergency dental care.",
  alternates: { canonical: "/services" },
};

const reassurance = [
  { icon: MessageCircleHeart, title: "Free chat before you commit", text: "Ask us anything – there's never any pressure to start treatment." },
  { icon: Banknote, title: "Clear written costs", text: "A transparent plan and price in writing before any work begins." },
  { icon: CalendarHeart, title: "Appointments to fit your life", text: "Late evenings, Saturdays and same-day emergency slots." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        crumb="Services"
        title={
          <>
            Every treatment, <span className="text-coral-600">one friendly team.</span>
          </>
        }
        description={`From a quick check-up to a complete smile makeover – explore all ${services.length} of our treatments, tap Learn More for the details, or book straight to your phone.`}
        image={{
          src: "/images/patient-consult.jpg",
          alt: "A dentist chatting with a smiling patient before treatment",
          position: "50% 40%",
        }}
        shape="arch"
        accent="coral"
        actions={
          <>
            <BookButton size="lg" arrow />
            <CallButton size="lg" variant="outline" />
          </>
        }
      />

      <section aria-label="All treatments" className="pb-16 pt-4 lg:pb-24">
        <div className="container-x">
          <ServicesExplorer />
        </div>
      </section>

      <section aria-label="What to expect" className="pb-6 lg:pb-10">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-3">
            {reassurance.map((item, i) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="flex h-full gap-4 rounded-[2rem] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint-200 text-mint-800">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-extrabold leading-tight">{item.title}</h3>
                        <p className="mt-1 leading-relaxed text-charcoal-600">{item.text}</p>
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
            Not sure what
            <br className="hidden sm:block" /> you need?
          </>
        }
        description="Book a friendly consultation. We'll take a look, explain your options in plain English and let you decide at your own pace."
      />
    </>
  );
}
