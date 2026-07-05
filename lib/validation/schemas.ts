import { z } from "zod";

const phoneRegex = /^[\d\s+\-()]{7,20}$/;

export const honeypotSchema = z.object({
  website: z.string().max(0, "Invalid submission"),
});

export const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(100),
  phone: z.string().regex(phoneRegex, "Please enter a valid phone number"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  preferredTime: z.string().min(1, "Please select a preferred time"),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service"),
  notes: z.string().max(1000).optional(),
  website: z.string().max(0).optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .refine((val) => !val || phoneRegex.test(val), {
      message: "Please enter a valid phone number",
    })
    .optional(),
  message: z.string().min(10, "Please enter a message (at least 10 characters)").max(2000),
  website: z.string().max(0).optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
