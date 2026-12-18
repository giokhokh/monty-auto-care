import { z } from "zod";

// Shared by the form and the server so both apply the same limits.
export const bookingSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[0-9+()\-.\s]+$/),
  vehicle: z.string().trim().max(120),
  message: z.string().trim().max(1000),
  language: z.enum(["en", "es"]),
  trap: z.string().max(200),
});

export type BookingInput = z.infer<typeof bookingSchema>;
