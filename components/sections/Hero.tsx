import Link from "next/link";
import { BUSINESS } from "@/lib/constants/business";
import { SITE_IMAGES } from "@/lib/constants/images";
import { ArchImage } from "@/components/ui/ArchImage";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24 lg:px-8">
        <FadeIn direction="right">
          <p className="mb-2 text-xs uppercase tracking-wordmark text-mocha-brown/70">
            {BUSINESS.wordmark}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-mocha-brown sm:text-5xl lg:text-6xl">
            Flawless nails,<br />
            <span className="text-deep-brown">endless confidence</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-deep-brown/80">
            {BUSINESS.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/booking" size="lg">
              Book Now
            </Button>
            <WhatsAppButton size="lg" />
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.15}>
          <div className="mx-auto max-w-md lg:max-w-none">
            <ArchImage
              src={SITE_IMAGES.hero.src}
              alt={SITE_IMAGES.hero.alt}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="shadow-soft-lg"
            />
          </div>
        </FadeIn>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blush-pink to-transparent" />
    </section>
  );
}
