/** Site-wide image registry — each image used exactly once across the site. */

export const SITE_IMAGES = {
  hero: {
    src: "/images/hero.png",
    alt: "Elegant baby boomer ombré manicure at Gloss Nails Liandi",
  },
  about: {
    src: "/images/about.png",
    alt: "Delicate rosebud nail art — Gloss Nails Liandi portfolio",
  },
  headers: {
    services: {
      src: "/images/header-services.png",
      alt: "Gradient heart French tip nail art",
    },
    gallery: {
      src: "/images/header-gallery.png",
      alt: "Floral nail art on charcoal background",
    },
    about: {
      src: "/images/header-about.png",
      alt: "Cherry blossom nail art design",
    },
    booking: {
      src: "/images/header-booking.png",
      alt: "Bridal 3D floral gel nail extensions",
    },
    contact: {
      src: "/images/header-contact.png",
      alt: "Classic milky nude gel manicure",
    },
  },
  /** Pre-footer promo banners — unique per page */
  footerBanners: {
    home: {
      src: "/images/gallery-03.png",
      alt: "Dusty rose daisy floral nail art",
    },
    services: {
      src: "/images/gallery-04.png",
      alt: "Hand-painted wildflower nail art",
    },
  },
  instagram: {
    src: "/images/instagram-feature.png",
    alt: "Sheer nude-pink glossy gel manicure",
  },
} as const;

export type GalleryCategory = "gel" | "art" | "toes";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: GalleryCategory;
}

/** Gallery page — 2 unique images */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    src: "/images/gallery-01.png",
    alt: "Peach motif nail art on a milky base",
    category: "art",
  },
  {
    id: 2,
    src: "/images/gallery-02.png",
    alt: "Minimalist wavy white swirl nail design",
    category: "art",
  },
];

/** Home page gallery teaser — 3 unique preview images */
export const HOME_GALLERY_TEASER: GalleryImage[] = [
  {
    id: 101,
    src: "/images/teaser-01.png",
    alt: "Leopard print French tips with 3D star accents",
    category: "art",
  },
  {
    id: 102,
    src: "/images/teaser-02.png",
    alt: "Autumn terracotta floral nail art",
    category: "gel",
  },
  {
    id: 103,
    src: "/images/teaser-03.png",
    alt: "Vibrant hand-painted floral nail art",
    category: "art",
  },
];

export type FooterBannerVariant = keyof typeof SITE_IMAGES.footerBanners;
