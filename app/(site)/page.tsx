import { movieCatalog, movieChart } from "@/lib/server/movies";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { FAQ } from "@/components/sections/FAQ";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { jsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Flash 4K IPTV",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/imgs/logo-mark.svg"),
          }),
        }}
      />
      <Hero films={await movieChart()} />
      <Experience films={movieCatalog.slice(12, 16)} />
      <GalleryStrip films={movieCatalog.slice(40, 48)} />
      <PricingPlans />
      <FAQ />
      <BlogPreview />
      <FinalCTA />
    </>
  );
}
