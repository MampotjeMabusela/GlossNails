"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/lib/constants/business";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = TESTIMONIALS[active];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-xs uppercase tracking-wordmark text-mocha-brown/70">Kind Words</p>
          <h2 className="mt-3 font-serif text-3xl text-mocha-brown sm:text-4xl">
            What Clients Say
          </h2>
        </FadeIn>

        <FadeIn className="mt-12">
          <Card hover={false} className="text-center">
            <svg
              className="mx-auto h-8 w-8 text-blush-pink"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="mt-6 font-serif text-xl leading-relaxed text-deep-brown italic">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>
            <p className="mt-6 font-medium text-mocha-brown">{testimonial.name}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-deep-brown/40">
              {testimonial.note}
            </p>
          </Card>

          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-8 bg-mocha-brown" : "w-2 bg-blush-pink"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
