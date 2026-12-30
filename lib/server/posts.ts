import seed from "@/content/blog-seed.json";
import type { Post } from "@/lib/content";

const published = (seed as Post[])
  .filter((post) => post.status === "published")
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export async function getPublishedPosts() {
  return published;
}

export async function getPublicPost(slug: string) {
  return published.find((post) => post.slug === slug);
}
