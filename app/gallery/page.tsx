import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_IMAGES } from "@/lib/constants/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Browse our nail art gallery — gel sets, custom designs, and pedicures from Gloss Nails Liandi.",
  path: "gallery",
});

export default function GalleryPage() {
  const header = SITE_IMAGES.headers.gallery;

  return (
    <div className="bg-cream">
      <PageHeader
        imageSrc={header.src}
        imageAlt={header.alt}
        eyebrow="Portfolio"
        title="Gallery"
        description="A collection of our favourite sets — click any image to view larger."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
}
