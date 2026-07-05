import { HOME_GALLERY_TEASER } from "@/lib/constants/images";
import { ArchImage } from "@/components/ui/ArchImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export function GalleryTeaser() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">Portfolio</p>
          <h2 className="mt-3 font-serif text-3xl text-mocha-brown sm:text-4xl">
            Our Work
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-deep-brown/70">
            A glimpse of the artistry and elegance waiting for you.
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
          {HOME_GALLERY_TEASER.map((img, i) => (
            <FadeIn key={img.id} delay={i * 0.08}>
              <ArchImage src={img.src} alt={img.alt} />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href="/gallery" variant="outline">
            View Full Gallery
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
