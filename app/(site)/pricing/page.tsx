import type { Metadata } from "next";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { createMetadata } from "@/lib/seo";
export const metadata: Metadata = createMetadata({
  title: "Compare IPTV Plans for 1–3 Screens | Flash 4K",
  description:
    "Choose a Flash 4K IPTV plan for 1, 2, or 3 screens. Compare 3, 6, and 12-month subscriptions and get personal activation support via WhatsApp.",
  path: "/pricing",
});
export default function PricingPage() {
  return (
    <>
      <h1 className="site-container plan-title">Compare IPTV plans</h1>
      <PricingPlans standalone />
      <FAQ title="Good to know before you settle in." />
      <FinalCTA />
    </>
  );
}
