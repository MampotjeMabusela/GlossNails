import { Hero } from "@/components/sections/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { GalleryTeaser } from "@/components/sections/GalleryTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { InstagramTeaser } from "@/components/sections/InstagramTeaser";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { FooterBanner } from "@/components/sections/FooterBanner";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Home",
  description:
    "Gloss Nails Liandi — boutique nail salon at Pebble Rock Golf and Bushveld Estate. Gel overlays, extensions, nail art & more.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <ServicesPreview />
      <GalleryTeaser />
      <Testimonials />
      <InstagramTeaser />
      <ContactStrip />
      <FooterBanner variant="home" title="Your next flawless set starts here" />
    </>
  );
}
