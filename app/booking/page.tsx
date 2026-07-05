import { BookingForm } from "@/components/sections/BookingForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { SITE_IMAGES } from "@/lib/constants/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Book an Appointment",
  description:
    "Request a nail appointment at Gloss Nails Liandi. We'll confirm your booking via WhatsApp or phone.",
  path: "booking",
});

export default function BookingPage() {
  const header = SITE_IMAGES.headers.booking;

  return (
    <div className="bg-cream">
      <PageHeader
        imageSrc={header.src}
        imageAlt={header.alt}
        eyebrow="Appointments"
        title="Book Your Visit"
        description="Fill in the form below and we'll get back to you to confirm your appointment."
      />

      <section className="py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Card hover={false}>
              <BookingForm />
            </Card>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
