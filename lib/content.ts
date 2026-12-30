export type PostStatus = "draft" | "published" | "archived";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  metaDescription: string;
  status: PostStatus;
  publishedAt: string;
  updatedAt: string;
};

export function readingTime(content: string) {
  return `${Math.max(1, Math.ceil(content.split(/\s+/).length / 220))} min read`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export type PostPreview = Pick<
  Post,
  | "id"
  | "slug"
  | "title"
  | "excerpt"
  | "category"
  | "coverImage"
  | "coverAlt"
  | "publishedAt"
> & { readTime: string };
export function toPostPreview(post: Post): PostPreview {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
    publishedAt: post.publishedAt,
    readTime: readingTime(post.content),
  };
}
