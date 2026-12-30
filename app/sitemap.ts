import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/server/posts";
import { absoluteUrl } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "/",
    "/channels",
    "/features",
    "/pricing",
    "/free-trial",
    "/blog",
    "/support",
  ];
  const posts = await getPublishedPosts();
  return [
    ...routes.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
