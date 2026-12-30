import { movieCatalog, movieChart } from "@/lib/server/movies";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { FAQ } from "@/components/sections/FAQ";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { jsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export default async function HomePage() {
  const films = await movieChart();
  const remaining = movieCatalog.filter(
    (movie) =>
      !films.some(
        (item) => item.cover === movie.cover || item.title === movie.title,
      ),
  );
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
      <Hero films={films} />
      <PricingPlans />
      <Experience films={remaining.slice(0, 5)} />
      <GalleryStrip films={remaining.slice(5, 13)} />
      <LogoMarquee />
      <FAQ />
      <BlogPreview />
      <FinalCTA />
    </>
  );
}
