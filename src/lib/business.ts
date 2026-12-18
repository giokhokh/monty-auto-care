// Facts the owner confirmed. Do not add an address, hours or reviews here until they are provided.
export const BUSINESS = {
  name: "Monty Auto Repair Inc",
  shortName: "Monty Auto Repair",
  category: "Auto Repair",
  city: "New York City",
  phoneE164: "+17186580600",
  phoneDisplay: "(718) 658-0600",
} as const;

export const PHONE_HREF = `tel:${BUSINESS.phoneE164}`;
