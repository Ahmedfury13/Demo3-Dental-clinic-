import {
  Anchor,
  Baby,
  Brackets,
  Gem,
  HeartPulse,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory = "family" | "cosmetic" | "restorative" | "urgent";

export const serviceCategories: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All treatments" },
  { id: "family", label: "Family & everyday" },
  { id: "cosmetic", label: "Smile & cosmetic" },
  { id: "restorative", label: "Restore & align" },
  { id: "urgent", label: "Urgent care" },
];

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  category: ServiceCategory;
  /** One-liner shown on the card */
  short: string;
  /** Longer text shown in the "Learn More" panel */
  long: string;
  includes: string[];
  idealFor: string;
  visit: string;
};

/** Sample treatments – edit freely. Order here = order on the Services page. */
export const services: Service[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    icon: Stethoscope,
    category: "family",
    short: "Check-ups, fillings and everyday care – thorough, gentle and explained in plain English.",
    long: "Your foundation for a healthy mouth. We look after the whole picture – teeth, gums and bite – so small problems are caught early and never turn into big, expensive ones.",
    includes: [
      "Comprehensive exam with digital X-rays",
      "Tooth-coloured (composite) fillings",
      "Gum health assessment and care plan",
      "Honest, no-pressure treatment options",
    ],
    idealFor: "Anyone due a check-up, with a sore tooth, or new to the area.",
    visit: "30–45 minutes",
  },
  {
    slug: "preventive-dental-care",
    title: "Preventive Dental Care",
    icon: ShieldCheck,
    category: "family",
    short: "Scale & polish, fluoride and personalised home-care coaching to keep problems away.",
    long: "Prevention is the kindest dentistry there is. Our hygienists remove build-up, protect enamel and teach simple routines that make a real difference between visits.",
    includes: [
      "Professional scale & polish (air-flow available)",
      "Fluoride and fissure sealants",
      "Oral cancer screening",
      "Personalised brushing & flossing coaching",
    ],
    idealFor: "Everyone – ideally every 6 months.",
    visit: "30–40 minutes",
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    icon: Sparkles,
    category: "cosmetic",
    short: "Safe, dentist-led whitening for a brighter smile in one visit or from the comfort of home.",
    long: "Choose in-clinic whitening for dramatic results in about an hour, or custom-fitted take-home trays for gradual, gentle brightening. Both are supervised by your dentist.",
    includes: [
      "Shade check and enamel health review",
      "In-clinic or take-home whitening options",
      "Sensitivity-friendly gels",
      "Top-up kits to keep your shade",
    ],
    idealFor: "Healthy teeth that have dulled from coffee, tea, wine or age.",
    visit: "60–75 minutes (in-clinic)",
  },
  {
    slug: "smile-makeovers",
    title: "Smile Makeovers",
    icon: Smile,
    category: "cosmetic",
    short: "A personalised plan that combines treatments to design the smile you've always wanted.",
    long: "We start with a relaxed chat about what you'd love to change, then preview the result digitally before any treatment begins. Natural, balanced and uniquely yours.",
    includes: [
      "Digital smile design preview",
      "Veneers, bonding and whitening combined",
      "Gum contouring where needed",
      "Phased plans to suit your budget",
    ],
    idealFor: "Weddings, milestones or simply feeling confident to smile.",
    visit: "Consultation: 45 minutes",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    icon: Anchor,
    category: "restorative",
    short: "Permanent, natural-looking replacements for missing teeth that feel just like your own.",
    long: "Titanium implants act as new tooth roots, topped with beautifully crafted crowns or bridges. Planned with 3D scans for accuracy, and placed with comfort-first sedation options.",
    includes: [
      "3D scan and guided implant planning",
      "Single, multiple or full-arch solutions",
      "Sedation options for anxious patients",
      "Lifetime aftercare programme",
    ],
    idealFor: "Replacing one or more missing teeth or loose dentures.",
    visit: "Consultation: 45 minutes",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    icon: HeartPulse,
    category: "restorative",
    short: "Pain-relieving treatment that saves a damaged tooth – far more comfortable than you'd expect.",
    long: "Modern root canal care is no scarier than a filling. Using a microscope and gentle rotary files, we remove infection, relieve the pain and keep your natural tooth.",
    includes: [
      "Microscope-assisted precision",
      "Thorough numbing for a pain-free visit",
      "Same-day temporary relief when needed",
      "Protective crown to finish",
    ],
    idealFor: "Severe toothache, sensitivity to hot or cold, or a darkened tooth.",
    visit: "60–90 minutes",
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    icon: Brackets,
    category: "restorative",
    short: "Clear aligners and modern braces for teens and adults – straighter teeth, your way.",
    long: "From almost-invisible aligners to discreet ceramic braces, we'll find the option that suits your smile and lifestyle, and show you the expected result before you start.",
    includes: [
      "3D scan and digital treatment preview",
      "Clear aligners & ceramic or metal braces",
      "Retainers to protect your results",
      "Flexible monthly payment plans",
    ],
    idealFor: "Crowding, gaps, bite problems – for teens and adults alike.",
    visit: "Consultation: 40 minutes",
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    icon: Baby,
    category: "family",
    short: "Playful, patient care that helps children build a lifelong, fear-free relationship with dentists.",
    long: "Our family dentists speak 'kid' fluently. We use show-and-tell, storytelling and plenty of high-fives so first visits become the start of a lifetime of happy dental trips.",
    includes: [
      "Gentle 'happy first visit' check-ups",
      "Fluoride varnish and sealants",
      "Habit and thumb-sucking advice",
      "Calm care for anxious or special-needs children",
    ],
    idealFor: "Babies from their first tooth through to teens.",
    visit: "20–30 minutes",
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    icon: Gem,
    category: "cosmetic",
    short: "Veneers, bonding and tooth-coloured restorations that look beautifully natural.",
    long: "Chipped, stained or uneven teeth? Cosmetic treatments reshape and refresh your smile with minimal preparation – often in a single visit.",
    includes: [
      "Porcelain veneers",
      "Composite bonding in one visit",
      "Tooth-coloured crowns and inlays",
      "Replacement of old silver fillings",
    ],
    idealFor: "Chips, gaps, discolouration or uneven edges.",
    visit: "45–90 minutes",
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency Dental Care",
    icon: Siren,
    category: "urgent",
    short: "Same-day appointments for toothache, broken teeth and dental accidents – we'll see you fast.",
    long: "Pain doesn't wait, so neither do we. Call or WhatsApp us and we'll find a same-day slot, relieve the pain first and then talk through the next steps.",
    includes: [
      "Same-day appointments, whenever possible",
      "Pain relief and infection control",
      "Broken, chipped or knocked-out teeth",
      "Lost fillings, crowns and bridges",
    ],
    idealFor: "Toothache, swelling, dental trauma or a broken restoration.",
    visit: "30–60 minutes",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
