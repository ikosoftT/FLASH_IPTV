import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import { ChannelsExplorer } from "@/components/sections/ChannelsExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { createMetadata } from "@/lib/seo";
export const metadata: Metadata = createMetadata({
  title: "Explore Channels & Entertainment | Flash 4K IPTV",
  description:
    "Explore live sports, movies, series, news, kids, and international channel categories with Flash 4K IPTV. Ask support about availability in your region.",
  path: "/channels",
});
export default function ChannelsPage() {
  return (
    <>
      <CinemaHeader
        title="On demand."
        accent="On the air."
        description="Explore movies, series, and live TV. Check which channels are available in your region."
        posters={["962842125", "6815389959", "6818253143"]}
      />
      <section className="site-container py-12 sm:py-16">
        <ChannelsExplorer />
        <p className="mt-7 text-xs leading-6 text-white/40">
          Categories are illustrative. Channel availability, picture quality,
          and regional access vary by package. Confirm your favourites with
          support before subscribing.
        </p>
      </section>
      <FinalCTA />
    </>
  );
}
