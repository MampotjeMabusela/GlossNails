import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export function AboutTeaser() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">Our Studio</p>
          <h2 className="mt-3 font-serif text-3xl text-mocha-brown sm:text-4xl">
            A boutique nail experience
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-deep-brown/80">
            Welcome to Gloss Nails Liandi — a warm, elegant studio where every set is crafted
            with care and precision. Nestled in Pebble Rock Golf and Bushveld Estate, we offer
            a personalised escape for nails that look as confident as you feel.
          </p>
          <div className="mt-8">
            <Button href="/about" variant="outline">
              Our Story
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
