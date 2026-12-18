import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { bookingSchema } from "./booking";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, phone, vehicle, message, language, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("booking_requests")
      .insert({ id, name, phone, vehicle, message, language });
    if (error) {
      console.error("booking request not stored:", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New visit request from the website",
        text: `Name: ${name}\nPhone: ${phone}\nVehicle: ${vehicle || "-"}\nSite language: ${language}\n\n${message || "(no description)"}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
