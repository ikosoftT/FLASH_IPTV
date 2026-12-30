import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { createMetadata } from "@/lib/seo";
import { movieCatalog } from "@/lib/server/movies";
export const metadata: Metadata = createMetadata({
  title: "Discover the Experience — IPTV Features | Flash 4K",
  description:
    "Explore Flash 4K IPTV: live channels, movies and series, HD to 4K quality, EPG guides, compatible devices, and personal setup support.",
  path: "/features",
});
export default function FeaturesPage() {
  return (
    <>
      <CinemaHeader
        title="The big screen."
        accent="Every screen."
        description="Explore picture quality, live TV guides, and devices for watching at home or on the move."
        posters={["6824968363", "6828622577", "279238067"]}
      />
      <Experience films={movieCatalog.slice(90, 94)} />
      <FAQ />
      <FinalCTA />
    </>
  );
}
