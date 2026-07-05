import { PriceTable } from "@/components/ui/PriceTable";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { FooterBanner } from "@/components/sections/FooterBanner";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_IMAGES } from "@/lib/constants/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services & Pricing",
  description:
    "View our full menu of nail services and pricing — gel overlays, extensions, gel toes, add-ons and more at Gloss Nails Liandi.",
  path: "services",
});

export default function ServicesPage() {
  const header = SITE_IMAGES.headers.services;

  return (
    <div className="bg-cream">
      <PageHeader
        imageSrc={header.src}
        imageAlt={header.alt}
        eyebrow="Menu"
        title="Services & Pricing"
        description="Transparent pricing for every treatment. All services are performed with premium products in our boutique studio."
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <PriceTable />
          </FadeIn>

          <FadeIn className="mt-16 text-center">
            <p className="text-deep-brown/70 mb-6">
              Ready to treat yourself? Send us a booking request and we&apos;ll confirm your slot.
            </p>
            <Button href="/booking" size="lg">
              Book Now
            </Button>
          </FadeIn>
        </div>
      </section>

      <FooterBanner
        variant="services"
        title="Book your gel overlay, extensions, or nail art today"
      />
    </div>
  );
}
