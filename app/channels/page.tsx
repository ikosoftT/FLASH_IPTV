import type { Metadata } from "next";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ChannelsExplorer } from "@/components/sections/ChannelsExplorer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { assets } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createMetadata({
  title: "Channels - Flash 4K IPTV",
  description: "Explore Flash 4K IPTV categories for live sports, football, movies, series, news, kids, international channels, VOD, EPG, and 4K TV.",
  path: "/channels"
});

export default function ChannelsPage() {
  return (
    <>
      <section className="pb-12 pt-16 sm:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <Badge>Channels</Badge>
              <h1 className="mt-6 text-balance text-4xl font-semibold text-white sm:text-6xl">
                Browse live channels with a cleaner category system
              </h1>
              <p className="mt-5 text-lg leading-8 text-platinum/70">
                Search live sports, football, movies, series, news, kids, international, 24/7 channels, premium cinema,
                documentaries, and entertainment categories with HD / FHD / 4K quality where available.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={whatsappUrl()} variant="secondary">Ask About Channel Availability</Button>
                <Button href="/free-trial">Test on my device</Button>
              </div>
            </div>
            <ImageWithFallback
              src={assets.worldCupSportsBg}
              alt="Live IPTV channels and sports streaming visual"
              className="h-80 rounded-2xl border border-white/10 lg:h-[28rem]"
              fallbackClassName="pitch-grid bg-field/10"
              sizes="(max-width: 1024px) 100vw, 560px"
            >
              <div className="flex h-full items-end p-6">
                <div className="grid w-full grid-cols-3 gap-3">
                  {["Sports", "Movies", "News"].map((item) => (
                    <span key={item} className="rounded-xl border border-white/10 bg-ink/70 px-3 py-3 text-center text-sm font-semibold text-white backdrop-blur">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ImageWithFallback>
          </div>
          <div className="mt-12">
            <ChannelsExplorer />
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
