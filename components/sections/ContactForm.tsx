"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/constants/business";
import { contactSchema, type ContactFormData } from "@/lib/validation/schemas";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerError(json.error || "Something went wrong. Please try again.");
        return;
      }

      const waMessage = buildContactWhatsAppMessage({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
      });
      setWhatsappUrl(buildWhatsAppUrl(waMessage));
      setSubmitted(true);
    } catch {
      setServerError("Unable to submit. Please check your connection and try again.");
    }
  };

  if (submitted) {
    return (
      <Card hover={false} className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush-pink/50">
          <svg className="h-8 w-8 text-mocha-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-6 font-serif text-2xl text-mocha-brown">Message Sent!</h2>
        <p className="mt-3 text-deep-brown/80">
          Thank you for reaching out. We&apos;ll get back to you as soon as possible.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button href={whatsappUrl} external variant="whatsapp">
            Message us on WhatsApp too
          </Button>
          <Button href="/" variant="outline">
            Back to Home
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {serverError && (
        <p className="rounded-lg bg-rose-red/10 px-4 py-3 text-sm text-rose-red">{serverError}</p>
      )}

      <FormInput
        label="Name"
        {...register("name")}
        error={errors.name?.message}
        required
        placeholder="Your name"
      />

      <FormInput
        label="Email"
        type="email"
        {...register("email")}
        error={errors.email?.message}
        required
        placeholder="you@example.com"
      />

      <FormInput
        label="Phone (optional)"
        type="tel"
        {...register("phone")}
        error={errors.phone?.message}
        placeholder="e.g. 072 180 3547"
      />

      <FormTextarea
        label="Message"
        {...register("message")}
        error={errors.message?.message}
        required
        placeholder="How can we help you?"
      />

      <input
        type="text"
        {...register("website")}
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
