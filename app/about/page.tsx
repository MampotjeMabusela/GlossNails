import { VALUES } from "@/lib/constants/business";
import { SITE_IMAGES } from "@/lib/constants/images";
import { ArchImage } from "@/components/ui/ArchImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Meet Liandi and discover the story behind Gloss Nails Liandi — a boutique nail studio at Pebble Rock Golf and Bushveld Estate.",
  path: "about",
});

const VALUE_ICONS: Record<string, React.ReactNode> = {
  sparkle: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  heart: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  shield: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  star: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
};

export default function AboutPage() {
  const header = SITE_IMAGES.headers.about;

  return (
    <div className="bg-cream">
      <PageHeader
        imageSrc={header.src}
        imageAlt={header.alt}
        eyebrow="Our Story"
        title="About Us"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <ArchImage
                src={SITE_IMAGES.about.src}
                alt={SITE_IMAGES.about.alt}
                className="mx-auto max-w-md shadow-soft-lg"
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <h2 className="font-serif text-3xl text-mocha-brown">Meet Liandi</h2>
              <div className="mt-6 space-y-4 text-deep-brown/80 leading-relaxed">
                <p>
                  Hi, I&apos;m Liandi — the heart and hands behind Gloss Nails Liandi. With a
                  passion for detail and a love for making people feel beautiful, I created this
                  boutique studio as a warm, welcoming space where every client leaves with nails
                  they adore.
                </p>
                <p>
                  From classic gel overlays to intricate nail art, I take pride in delivering
                  flawless results using premium products and meticulous technique. Whether
                  you&apos;re preparing for a special occasion or simply treating yourself, your
                  experience here is personal, relaxed, and always elegant.
                </p>
                <p className="text-sm italic text-deep-brown/60">
                  [Placeholder bio — replace with Liandi&apos;s personal story]
                </p>
              </div>
              <div className="mt-8">
                <Button href="/booking">Book with Liandi</Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">Why Choose Us</p>
            <h2 className="mt-3 font-serif text-3xl text-mocha-brown">The Gloss Difference</h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <FadeIn key={value.id} delay={i * 0.1}>
                <Card className="text-center h-full">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blush-pink/40 text-mocha-brown">
                    {VALUE_ICONS[value.icon]}
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-mocha-brown">{value.title}</h3>
                  <p className="mt-2 text-sm text-deep-brown/70">{value.description}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
