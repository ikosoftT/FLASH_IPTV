import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { createMetadata } from "@/lib/seo";
export const metadata: Metadata = createMetadata({
  title: "Find Your Plan — IPTV Pricing | Flash 4K",
  description:
    "Choose a Flash 4K IPTV plan for 1, 2, or 3 screens. Compare 3, 6, and 12-month subscriptions and get personal activation support via WhatsApp.",
  path: "/pricing",
});
export default function PricingPage() {
  return (
    <>
      <CinemaHeader
        title="Movie nights."
        accent="On your terms."
        description="Compare subscriptions for one, two, or three screens."
        posters={["6786801261", "434807033", "540717367"]}
      />
      <PricingPlans standalone />
      <FAQ title="Good to know before you settle in." />
      <FinalCTA />
    </>
  );
}
