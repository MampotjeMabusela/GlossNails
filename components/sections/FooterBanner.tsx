import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_IMAGES, type FooterBannerVariant } from "@/lib/constants/images";

interface FooterBannerProps {
  variant: FooterBannerVariant;
  title?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function FooterBanner({
  variant,
  title = "Ready for nails you will love?",
  ctaHref = "/booking",
  ctaLabel = "Book Now",
}: FooterBannerProps) {
  const image = SITE_IMAGES.footerBanners[variant];

  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[220px] sm:min-h-[280px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-brown/85 via-mocha-brown/75 to-deep-brown/60" />
        <div className="relative flex min-h-[220px] items-center sm:min-h-[280px]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs uppercase tracking-wordmark text-blush-pink">
                  Gloss Nails Liandi
                </p>
                <h2 className="mt-2 font-serif text-2xl text-cream sm:text-3xl">{title}</h2>
              </div>
              <Button href={ctaHref} size="lg">
                {ctaLabel}
              </Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
