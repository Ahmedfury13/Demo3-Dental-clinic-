export type Testimonial = {
  name: string;
  treatment: string;
  quote: string;
  rating: 5;
  tone: "mint" | "coral" | "sand" | "charcoal";
};

/** Sample patient reviews – replace with real, permission-approved testimonials. */
export const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    treatment: "Teeth whitening",
    quote:
      "I've avoided dentists for years because of anxiety. The team here made me feel completely at ease – I even booked my whitening before I left. Three shades brighter and zero stress!",
    rating: 5,
    tone: "mint",
  },
  {
    name: "James & Olivia T.",
    treatment: "Family check-ups",
    quote:
      "Both of our kids now ask when they can go back to 'the smile place'. Dr. Moreno is a magician with children. We've never had such calm family appointments.",
    rating: 5,
    tone: "coral",
  },
  {
    name: "Priya K.",
    treatment: "Clear aligners",
    quote:
      "Dr. Chen showed me a 3D preview of my finished smile on day one. Eight months later it looks exactly like the preview. Friendly, clear about costs, and so professional.",
    rating: 5,
    tone: "sand",
  },
  {
    name: "Marcus B.",
    treatment: "Emergency care",
    quote:
      "Cracked a tooth on a Saturday morning and messaged on WhatsApp. They saw me within the hour, fixed it and I was back at my daughter's football match by lunchtime. Heroes.",
    rating: 5,
    tone: "charcoal",
  },
  {
    name: "Elena R.",
    treatment: "Dental implant",
    quote:
      "I was nervous about implants, but Dr. Okafor explained every step and the whole process was far easier than I imagined. Nobody can tell which tooth is the implant – not even me!",
    rating: 5,
    tone: "mint",
  },
  {
    name: "Tom H.",
    treatment: "Smile makeover",
    quote:
      "Dr. Hart listened to what I wanted and didn't oversell anything. My smile looks natural, just better. Best money I've ever spent, and the clinic feels like a modern cafe.",
    rating: 5,
    tone: "coral",
  },
];
