import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/HomePage";
import { BUSINESS } from "@/lib/business";
import { homeHead } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    ...homeHead("en"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: BUSINESS.name,
          telephone: BUSINESS.phoneE164,
          areaServed: BUSINESS.city,
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return <HomePage lang="en" />;
}
