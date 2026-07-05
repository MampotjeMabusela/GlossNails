import { ContactForm } from "@/components/sections/ContactForm";
import { BUSINESS, BUSINESS_HOURS } from "@/lib/constants/business";
import { SITE_IMAGES } from "@/lib/constants/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Gloss Nails Liandi — phone, WhatsApp, Instagram, or send us a message.",
  path: "contact",
});

export default function ContactPage() {
  const header = SITE_IMAGES.headers.contact;

  return (
    <div className="bg-cream">
      <PageHeader
        imageSrc={header.src}
        imageAlt={header.alt}
        eyebrow="Get in Touch"
        title="Contact Us"
        description="We'd love to hear from you. Reach out anytime — we're here to help."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <Card hover={false}>
                <h2 className="font-serif text-2xl text-mocha-brown mb-6">Send a Message</h2>
                <ContactForm />
              </Card>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl text-mocha-brown">Contact Details</h2>
                  <div className="mt-6 space-y-4 text-deep-brown/80">
                    <p>
                      <span className="block text-xs uppercase tracking-wider text-mocha-brown/70 mb-1">
                        Address
                      </span>
                      {BUSINESS.address.line1}
                      <br />
                      {BUSINESS.address.line2}
                    </p>
                    <p>
                      <span className="block text-xs uppercase tracking-wider text-mocha-brown/70 mb-1">
                        Phone
                      </span>
                      <a
                        href={`tel:${BUSINESS.phone.tel}`}
                        className="hover:text-mocha-brown transition-colors"
                      >
                        {BUSINESS.phone.formatted}
                      </a>
                    </p>
                    <p>
                      <span className="block text-xs uppercase tracking-wider text-mocha-brown/70 mb-1">
                        Instagram
                      </span>
                      <a
                        href={BUSINESS.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-mocha-brown transition-colors"
                      >
                        {BUSINESS.instagram.handle}
                      </a>
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <WhatsAppButton />
                    <Button href={BUSINESS.instagram.url} external variant="outline" size="md">
                      Instagram
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-mocha-brown">Business Hours</h3>
                  <p className="mt-1 text-xs text-deep-brown/50 italic">
                    [Placeholder — update with actual hours]
                  </p>
                  <table className="mt-4 w-full text-sm">
                    <tbody>
                      {BUSINESS_HOURS.map((row) => (
                        <tr key={row.day} className="border-b border-blush-pink/30">
                          <td className="py-2 text-deep-brown/80">{row.day}</td>
                          <td className="py-2 text-right text-mocha-brown">{row.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="overflow-hidden rounded-2xl bg-blush-pink/30 shadow-soft">
                  <div className="flex aspect-video items-center justify-center p-8 text-center">
                    <div>
                      <svg
                        className="mx-auto h-10 w-10 text-mocha-brown/40"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <p className="mt-3 text-sm font-medium text-mocha-brown">
                        {BUSINESS.address.line1}
                      </p>
                      <p className="text-sm text-deep-brown/70">{BUSINESS.address.line2}</p>
                      <p className="mt-2 text-xs text-deep-brown/50">
                        Embed a Google Maps iframe here when ready
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
