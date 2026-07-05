import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

interface PageHeaderProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/70 via-mocha-brown/60 to-cream/95" />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-xs uppercase tracking-wordmark text-blush-pink">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl text-cream sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/90">{description}</p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
