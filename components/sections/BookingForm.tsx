"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  BOOKING_SERVICE_OPTIONS,
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/constants/business";
import { bookingSchema, type BookingFormData } from "@/lib/validation/schemas";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const TIME_OPTIONS = [
  { value: "", label: "Select a time" },
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      services: [],
      website: "",
    },
  });

  const selectedServices = watch("services") || [];

  const toggleService = (id: string) => {
    const current = selectedServices;
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id];
    setValue("services", next, { shouldValidate: true });
  };

  const onSubmit = async (data: BookingFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerError(json.error || "Something went wrong. Please try again.");
        return;
      }

      const waMessage = buildBookingWhatsAppMessage(data);
      setWhatsappUrl(buildWhatsAppUrl(waMessage));
      setSubmitted(true);
    } catch {
      setServerError("Unable to submit. Please check your connection and try again.");
    }
  };

  if (submitted) {
    return (
      <Card hover={false} className="text-center max-w-lg mx-auto">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush-pink/50">
          <svg className="h-8 w-8 text-mocha-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-6 font-serif text-2xl text-mocha-brown">Request Received!</h2>
        <p className="mt-3 text-deep-brown/80">
          Thank you — we&apos;ve received your booking request and will confirm your appointment
          via WhatsApp or a call shortly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button href={whatsappUrl} external variant="whatsapp">
            Continue on WhatsApp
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
      <p className="rounded-lg bg-blush-pink/30 px-4 py-3 text-sm text-deep-brown/80">
        This is a booking request — we&apos;ll confirm your appointment via WhatsApp or a call.
      </p>

      {serverError && (
        <p className="rounded-lg bg-rose-red/10 px-4 py-3 text-sm text-rose-red">{serverError}</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormInput
          label="Full Name"
          {...register("name")}
          error={errors.name?.message}
          required
          placeholder="Your full name"
        />
        <FormInput
          label="Phone Number"
          type="tel"
          {...register("phone")}
          error={errors.phone?.message}
          required
          placeholder="e.g. 072 180 3547"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormInput
          label="Preferred Date"
          type="date"
          {...register("preferredDate")}
          error={errors.preferredDate?.message}
          required
          min={new Date().toISOString().split("T")[0]}
        />
        <div className="space-y-1.5">
          <label htmlFor="preferredTime" className="block text-sm font-medium text-mocha-brown">
            Preferred Time <span className="text-rose-red">*</span>
          </label>
          <select
            id="preferredTime"
            {...register("preferredTime")}
            className="w-full rounded-lg border border-mocha-brown/20 bg-white px-4 py-3 text-deep-brown focus:border-mocha-brown focus:outline-none focus:ring-1 focus:ring-mocha-brown"
          >
            {TIME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="text-sm text-rose-red">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-mocha-brown">
          Service(s) Wanted <span className="text-rose-red">*</span>
        </span>
        <div className="grid gap-2 sm:grid-cols-2">
          {BOOKING_SERVICE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-mocha-brown/20 bg-white px-4 py-3 transition-colors hover:border-mocha-brown/40 has-[:checked]:border-mocha-brown has-[:checked]:bg-blush-pink/20"
            >
              <input
                type="checkbox"
                checked={selectedServices.includes(opt.value)}
                onChange={() => toggleService(opt.value)}
                className="h-4 w-4 rounded border-mocha-brown/30 text-mocha-brown focus:ring-mocha-brown"
              />
              <span className="text-sm text-deep-brown">{opt.label}</span>
            </label>
          ))}
        </div>
        {errors.services && (
          <p className="text-sm text-rose-red">{errors.services.message}</p>
        )}
      </div>

      <FormTextarea
        label="Additional Notes"
        {...register("notes")}
        error={errors.notes?.message}
        placeholder="Any special requests, nail inspo, or questions..."
      />

      {/* Honeypot — hidden from users */}
      <input
        type="text"
        {...register("website")}
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending..." : "Submit Booking Request"}
      </Button>
    </form>
  );
}
