export type Doctor = {
  slug: string;
  name: string;
  /** Used in buttons, e.g. "Book with Dr. Hart" */
  shortName: string;
  role: string;
  qualifications: string[];
  specialties: string[];
  years: number;
  languages: string[];
  bio: string;
  quote: string;
  image: string;
  /** Card colour theme (see DoctorCard) */
  tone: "mint" | "coral" | "sand" | "charcoal";
};

/**
 * Sample doctor profiles. Replace names, qualifications, photos and bios with
 * the real team. Photos live in /public/images/doctors (portrait, 2:3).
 */
export const doctors: Doctor[] = [
  {
    slug: "amelia-hart",
    name: "Dr. Amelia Hart",
    shortName: "Dr. Hart",
    role: "Founder & Lead Dentist",
    qualifications: ["BDS", "MJDF RCS (Eng)", "MSc Restorative Dentistry"],
    specialties: ["Smile makeovers", "Cosmetic dentistry", "Teeth whitening"],
    years: 16,
    languages: ["English", "French"],
    bio: "Amelia founded SmileCraft after a decade in busy hospital dentistry, determined to build a practice where nobody feels rushed or judged. She loves turning nervous first-timers into patients who can't stop smiling.",
    quote: "A great smile starts with feeling completely at ease.",
    image: "/images/doctors/amelia-hart.jpg",
    tone: "mint",
  },
  {
    slug: "daniel-okafor",
    name: "Dr. Daniel Okafor",
    shortName: "Dr. Okafor",
    role: "Implant & Oral Surgery Lead",
    qualifications: ["BDS", "MFDS RCS (Eng)", "PgCert Implant Dentistry"],
    specialties: ["Dental implants", "Bone grafting", "Wisdom teeth"],
    years: 14,
    languages: ["English", "Igbo"],
    bio: "Daniel combines surgical precision with a calm, reassuring chairside manner. Using 3D-guided planning, he restores missing teeth so naturally that friends never notice the difference.",
    quote: "My favourite moment is when a patient sees their new smile for the first time.",
    image: "/images/doctors/daniel-okafor.jpg",
    tone: "coral",
  },
  {
    slug: "mei-lin-chen",
    name: "Dr. Mei Lin Chen",
    shortName: "Dr. Chen",
    role: "Orthodontist",
    qualifications: ["BDS", "DOrth RCS (Eng)", "MOrth RCS (Eng)"],
    specialties: ["Clear aligners", "Ceramic braces", "Teen & adult orthodontics"],
    years: 11,
    languages: ["English", "Mandarin", "Cantonese"],
    bio: "Mei Lin designs straighter smiles with clear aligners and modern braces. She shows every patient a digital preview of their journey so the destination is exciting from day one.",
    quote: "Straight teeth are great – a confident you is even better.",
    image: "/images/doctors/mei-lin-chen.jpg",
    tone: "sand",
  },
  {
    slug: "rafael-moreno",
    name: "Dr. Rafael Moreno",
    shortName: "Dr. Moreno",
    role: "Pediatric & Family Dentist",
    qualifications: ["BDS", "MSc Pediatric Dentistry"],
    specialties: ["Children's dentistry", "Anxious patients", "Preventive care"],
    years: 9,
    languages: ["English", "Spanish", "Portuguese"],
    bio: "Rafael is the clinic's resident kid-whisperer. With puppets, stories and a whole lot of patience, he makes sure little patients leave smiling – and ask to come back.",
    quote: "If a child leaves smiling, I've done my job.",
    image: "/images/doctors/rafael-moreno.jpg",
    tone: "charcoal",
  },
  {
    slug: "sofia-alvarez",
    name: "Dr. Sofia Alvarez",
    shortName: "Dr. Alvarez",
    role: "Endodontist (Root Canal Specialist)",
    qualifications: ["BDS", "MSc Endodontics", "MFDS RCS (Eng)"],
    specialties: ["Root canal treatment", "Microscope dentistry", "Emergency care"],
    years: 12,
    languages: ["English", "Spanish"],
    bio: "Sofia saves teeth other clinics might give up on. Working with a surgical microscope, she makes root canal treatment comfortable and – truly – far less scary than its reputation.",
    quote: "Saving a natural tooth is always worth the extra care.",
    image: "/images/doctors/sofia-alvarez.jpg",
    tone: "mint",
  },
  {
    slug: "nadia-rahman",
    name: "Dr. Nadia Rahman",
    shortName: "Dr. Rahman",
    role: "Preventive & Aesthetic Dentist",
    qualifications: ["BDS", "PgDip Aesthetic Dentistry"],
    specialties: ["Composite bonding", "Whitening", "Preventive care"],
    years: 8,
    languages: ["English", "Urdu", "Hindi"],
    bio: "Nadia has a gift for subtle, natural-looking enhancements. From bonding to gum care, she focuses on healthy foundations and small changes that make a big visual difference.",
    quote: "The best cosmetic work is the kind nobody can spot.",
    image: "/images/doctors/nadia-rahman.jpg",
    tone: "coral",
  },
];

export const leadDoctor = doctors[0];
