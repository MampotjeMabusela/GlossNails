export const BUSINESS = {
  name: "Gloss Nails Liandi",
  wordmark: "GLOSS_NAILS_LIANDI",
  tagline:
    "Flawless nails, endless confidence and beauty at your fingertips every day!",
  address: {
    line1: "Pebble Rock Golf and Bushveld Estate",
    line2: "310 Aquamarine Drive",
    full: "Pebble Rock Golf and Bushveld Estate, 310 Aquamarine Drive",
  },
  phone: {
    display: "072 180 3547",
    tel: "+27721803547",
    formatted: "+27 72 180 3547",
  },
  whatsapp: {
    number: "27721803547",
    url: "https://wa.me/27721803547",
  },
  instagram: {
    handle: "@glos_nails_liandi",
    url: "https://www.instagram.com/glos_nails_liandi",
  },
  email: "hello@glossnailsliandi.co.za",
} as const;

export const DEVELOPER = {
  name: "Mampotje Mabusela",
  whatsapp: {
    url: "https://wa.me/27723909947",
  },
} as const;

export type ServiceCategory = "hands" | "feet" | "addons";

export interface Service {
  id: string;
  name: string;
  price: string;
  category: ServiceCategory;
  description?: string;
  isAddon?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "gel-overlay",
    name: "Gel Overlay",
    price: "R350",
    category: "hands",
    description: "A durable gel finish over your natural nails for a flawless look.",
  },
  {
    id: "gel-extensions",
    name: "Gel Extensions",
    price: "R450",
    category: "hands",
    description: "Length and shape with lightweight gel extensions.",
  },
  {
    id: "xl-length",
    name: "XL Length Nails",
    price: "+R50",
    category: "addons",
    isAddon: true,
    description: "Extra length add-on for your gel service.",
  },
  {
    id: "art-french",
    name: "Add-on Art / French Tips",
    price: "+R50",
    category: "addons",
    isAddon: true,
    description: "French tips or custom art to elevate your set.",
  },
  {
    id: "gel-toes",
    name: "Gel Toes",
    price: "R250",
    category: "feet",
    description: "Beautiful gel finish for toes that last.",
  },
  {
    id: "soak-off",
    name: "Soak Off",
    price: "+R100",
    category: "addons",
    isAddon: true,
    description: "Gentle removal of existing gel.",
  },
  {
    id: "file-off",
    name: "File Off",
    price: "Price on enquiry",
    category: "addons",
    isAddon: true,
    description: "Professional filing removal — enquire for pricing.",
  },
  {
    id: "nail-art",
    name: "Nail Art",
    price: "Price on enquiry",
    category: "addons",
    description: "Custom designs — pricing varies by complexity.",
  },
];

export const SERVICE_CATEGORIES: {
  id: ServiceCategory;
  title: string;
  description: string;
}[] = [
  {
    id: "hands",
    title: "Hands",
    description:
      "From natural gel overlays to sculpted extensions — flawless finishes tailored to you.",
  },
  {
    id: "feet",
    title: "Feet",
    description:
      "Pamper your toes with long-lasting gel colour and a polished finish.",
  },
  {
    id: "addons",
    title: "Add-ons & Extras",
    description:
      "Enhance your service with art, French tips, length upgrades, or gentle removal.",
  },
];

export const FEATURED_SERVICES = SERVICES.filter(
  (s) => !s.isAddon && s.category !== "addons"
).slice(0, 4);

export const BOOKING_SERVICE_OPTIONS = SERVICES.map((s) => ({
  value: s.id,
  label: `${s.name} (${s.price})`,
}));

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 4:00 PM" },
  { day: "Sunday", hours: "By appointment" },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Placeholder Client A",
    text: "Absolutely stunning nails every time! Liandi is so talented and the studio feels like a little luxury escape.",
    note: "Placeholder testimonial",
  },
  {
    id: 2,
    name: "Placeholder Client B",
    text: "My gel extensions lasted weeks and looked flawless. Highly recommend Gloss Nails Liandi!",
    note: "Placeholder testimonial",
  },
  {
    id: 3,
    name: "Placeholder Client C",
    text: "Warm, welcoming, and professional. The best nail experience I've had in the area.",
    note: "Placeholder testimonial",
  },
] as const;

export const VALUES = [
  {
    id: "quality",
    title: "Premium Quality",
    description:
      "Only the finest products and techniques for nails that look stunning and last.",
    icon: "sparkle",
  },
  {
    id: "care",
    title: "Personalised Care",
    description:
      "Every set is crafted with attention to your style, lifestyle, and nail health.",
    icon: "heart",
  },
  {
    id: "hygiene",
    title: "Impeccable Hygiene",
    description:
      "A clean, safe studio environment you can trust with every visit.",
    icon: "shield",
  },
  {
    id: "experience",
    title: "Boutique Experience",
    description:
      "Relax in an elegant, intimate setting — beauty that feels like a treat.",
    icon: "star",
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsapp.url}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(data: {
  name: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  services: string[];
  notes?: string;
}): string {
  const serviceNames = data.services
    .map((id) => SERVICES.find((s) => s.id === id)?.name ?? id)
    .join(", ");
  return [
    `Hi! I'd like to request a booking at ${BUSINESS.name}.`,
    ``,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Preferred date: ${data.preferredDate}`,
    `Preferred time: ${data.preferredTime}`,
    `Services: ${serviceNames}`,
    data.notes ? `Notes: ${data.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildContactWhatsAppMessage(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): string {
  return [
    `Hi! I have an enquiry for ${BUSINESS.name}.`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : "",
    ``,
    data.message,
  ]
    .filter(Boolean)
    .join("\n");
}
