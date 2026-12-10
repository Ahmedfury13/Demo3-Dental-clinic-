export type GalleryCategory =
  | "interiors"
  | "equipment"
  | "reception"
  | "treatment"
  | "team"
  | "patients";

export const galleryCategories: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "interiors", label: "Clinic interiors" },
  { id: "reception", label: "Reception" },
  { id: "treatment", label: "Treatment rooms" },
  { id: "equipment", label: "Dental equipment" },
  { id: "team", label: "Our team" },
  { id: "patients", label: "Patient experience" },
];

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

/**
 * Gallery photos – drop new images in /public/images and add a line here.
 * `width` / `height` are the image's real pixel size (used to reserve space).
 * Order matters: the masonry layout flows top-to-bottom, left-to-right.
 */
export const galleryImages: GalleryImage[] = [
  { src: "/images/hero-consult.jpg", alt: "A dentist showing a patient a tooth model during a friendly consultation", caption: "Every visit starts with a relaxed chat", category: "patients", width: 1500, height: 1000 },
  { src: "/images/clinic-corridor.jpg", alt: "A calm clinic corridor with glass doors and indoor plants", caption: "Calm, plant-filled corridors", category: "interiors", width: 1000, height: 1500 },
  { src: "/images/reception-desk.jpg", alt: "Contemporary dental reception desk with warm wood floors", caption: "A warm welcome at reception", category: "reception", width: 1500, height: 1000 },
  { src: "/images/equip-panoramic.jpg", alt: "Modern panoramic dental X-ray machine", caption: "Low-dose digital panoramic X-ray", category: "equipment", width: 1500, height: 1000 },
  { src: "/images/team-pair.jpg", alt: "Two members of the SmileCraft team smiling in the clinic", caption: "Meet the friendly faces behind the masks", category: "team", width: 1000, height: 1500 },
  { src: "/images/clinic-blue-chairs.jpg", alt: "Bright treatment room with a comfortable blue dental chair", caption: "Treatment room 1 – bright and airy", category: "treatment", width: 1500, height: 1000 },
  { src: "/images/patient-laugh.jpg", alt: "A patient laughing in the dental chair with his dentist", caption: "Laughter is part of the treatment", category: "patients", width: 1500, height: 1000 },
  { src: "/images/equip-implant-kit.jpg", alt: "Dental implant surgical kit on a tray", caption: "Precision implant surgical kit", category: "equipment", width: 1125, height: 1500 },
  { src: "/images/clinic-bear-chair.jpg", alt: "Bright operatory with a black dental chair and large windows", caption: "Natural light in every room", category: "interiors", width: 1500, height: 1000 },
  { src: "/images/team-treatment.jpg", alt: "A dentist and assistant treating a patient together", caption: "Four-handed dentistry for faster, gentler visits", category: "team", width: 1500, height: 1000 },
  { src: "/images/kid-chair.jpg", alt: "A young girl smiling in a blue dental chair", caption: "Little patients, big smiles", category: "patients", width: 1000, height: 1500 },
  { src: "/images/reception-lobby.jpg", alt: "Dental clinic reception and lobby area", caption: "Reception and lobby", category: "reception", width: 1500, height: 1000 },
  { src: "/images/equip-monitor.jpg", alt: "Dental X-ray displayed on a desktop monitor", caption: "Instant digital X-rays you can see", category: "equipment", width: 1000, height: 1500 },
  { src: "/images/clinic-bright-room.jpg", alt: "White treatment room with a dental chair and window", caption: "Treatment room 2 – calm and clean", category: "treatment", width: 1000, height: 1500 },
  { src: "/images/team-hygiene.jpg", alt: "Dental hygienists caring for a patient", caption: "Our hygiene team at work", category: "team", width: 1500, height: 1000 },
  { src: "/images/patient-smile.jpg", alt: "A smiling woman checking her teeth in a dental mirror", caption: "That 'wow, is that my smile?' moment", category: "patients", width: 1200, height: 1500 },
  { src: "/images/equip-tablet.jpg", alt: "Dentist reviewing an X-ray on a tablet", caption: "Reviewing your X-rays together on a tablet", category: "equipment", width: 1500, height: 1000 },
  { src: "/images/clinic-engine.jpg", alt: "Dental delivery unit and chair in a bright room", caption: "Light-filled operatory", category: "interiors", width: 1500, height: 1000 },
  { src: "/images/team-xray.jpg", alt: "Dentists reviewing a dental X-ray with a patient", caption: "Talking through your X-ray, step by step", category: "team", width: 1000, height: 1500 },
  { src: "/images/clinic-open-room.jpg", alt: "Open and bright clinic room with a blue dental chair", caption: "Treatment room 3 – open plan comfort", category: "treatment", width: 1500, height: 1000 },
  { src: "/images/kid-checkup.jpg", alt: "A child having a friendly dental check-up", caption: "Gentle first check-ups", category: "patients", width: 1500, height: 1000 },
  { src: "/images/equip-handpieces.jpg", alt: "Close-up of dental handpieces on a delivery unit", caption: "Quiet, modern handpieces", category: "equipment", width: 1500, height: 1000 },
  { src: "/images/team-review.jpg", alt: "Two dentists reviewing patient scans on a monitor", caption: "Treatment planning as a team", category: "team", width: 1000, height: 1500 },
  { src: "/images/clinic-side-chair.jpg", alt: "Side view of a dental chair in a modern clinic", caption: "Treatment room 4 – ergonomic chairs", category: "treatment", width: 1500, height: 1000 },
  { src: "/images/equip-tray.jpg", alt: "Sterile dental instruments laid out on a metal tray", caption: "Every instrument sterilised and sealed", category: "equipment", width: 1500, height: 1000 },
  { src: "/images/patient-consult.jpg", alt: "A dentist chatting with a smiling patient", caption: "Time to talk, never rushed", category: "patients", width: 1500, height: 1077 },
  { src: "/images/equip-sedation.jpg", alt: "Dental room with a sedation unit and equipment", caption: "Relaxation sedation for anxious patients", category: "equipment", width: 1045, height: 1500 },
];
