import { describe, expect, it } from "vitest";

import { bookingSchema } from "@/lib/booking";

const base = { name: "Ana", phone: "(718) 555-0100", vehicle: "", message: "", language: "en", trap: "" };

describe("booking request rules", () => {
  it("accepts a name and phone with nothing else", () => {
    expect(bookingSchema.safeParse(base).success).toBe(true);
  });
  it("rejects a missing name", () => {
    expect(bookingSchema.safeParse({ ...base, name: "  " }).success).toBe(false);
  });
  it("rejects a phone that is not a number", () => {
    expect(bookingSchema.safeParse({ ...base, phone: "call me" }).success).toBe(false);
  });
});
