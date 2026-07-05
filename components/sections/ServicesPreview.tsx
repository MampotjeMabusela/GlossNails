import { FEATURED_SERVICES } from "@/lib/constants/business";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export function ServicesPreview() {
  return (
    <section className="bg-blush-pink/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">What We Offer</p>
          <h2 className="mt-3 font-serif text-3xl text-mocha-brown sm:text-4xl">
            Signature Services
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SERVICES.map((service, i) => (
            <FadeIn key={service.id} delay={i * 0.1}>
              <Card>
                <h3 className="font-serif text-xl text-mocha-brown">{service.name}</h3>
                <p className="mt-2 font-serif text-2xl text-deep-brown">{service.price}</p>
                {service.description && (
                  <p className="mt-3 text-sm text-deep-brown/70">{service.description}</p>
                )}
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href="/services" variant="outline">
            View All Services & Pricing
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
