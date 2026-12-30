import { CinemaHeader } from "@/components/sections/CinemaHeader";
import type { Metadata } from "next";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { toPostPreview } from "@/lib/content";
import { getPublishedPosts } from "@/lib/server/posts";
import { createMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata: Metadata = createMetadata({
  title: "The Journal — Streaming Guides & Insights | Flash 4K",
  description:
    "A fresh perspective on streaming. Explore practical device guides, setup advice, and tips for a better IPTV experience from Flash 4K.",
  path: "/blog",
});
export default async function BlogPage() {
  return (
    <>
      <CinemaHeader
        title="Streaming guides."
        accent="Screen by screen."
        description="Find setup instructions, playback tips, and guides to getting more from your IPTV service."
        posters={["6805950597", "6788867495", "281703084"]}
      />
      <section className="journal-page site-container">
        <BlogGrid posts={(await getPublishedPosts()).map(toPostPreview)} />
      </section>
    </>
  );
}
