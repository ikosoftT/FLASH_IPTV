import { cache } from "react";
import { randomUUID } from "node:crypto";
import seed from "@/content/blog-seed.json";
import type { Post } from "@/lib/content";
import { db, databaseConfigured } from "./db";
import { postInput } from "./validation";
import { HttpError } from "./http";

export const seedPosts = seed as Post[];

type PostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  cover_image: string;
  cover_alt: string;
  seo_title: string;
  meta_description: string;
  status: Post["status"];
  published_at: Date | null;
  updated_at: Date;
};

function fromRow(row: PostRow): Post {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category,
    author: row.author,
    coverImage: row.cover_image,
    coverAlt: row.cover_alt,
    seoTitle: row.seo_title,
    metaDescription: row.meta_description,
    status: row.status,
    publishedAt: row.published_at?.toISOString() ?? "",
    updatedAt: row.updated_at.toISOString(),
  };
}

export const getPublishedPosts = cache(async () => {
  if (!databaseConfigured())
    return seedPosts
      .filter((post) => post.status === "published")
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const rows = await db()<
    PostRow[]
  >`SELECT * FROM posts WHERE status = 'published' AND published_at <= now() ORDER BY published_at DESC`;
  return rows.map(fromRow);
});

export const getPublicPost = cache(async (slug: string) => {
  if (!databaseConfigured())
    return seedPosts.find(
      (post) => post.slug === slug && post.status === "published",
    );
  const [row] = await db()<
    PostRow[]
  >`SELECT * FROM posts WHERE slug = ${slug} AND status = 'published' AND published_at <= now()`;
  return row ? fromRow(row) : undefined;
});

export async function getAdminPosts() {
  const rows = await db()<
    PostRow[]
  >`SELECT * FROM posts ORDER BY updated_at DESC`;
  return rows.map(fromRow);
}

export async function getAdminPost(id: string) {
  const [row] = await db()<PostRow[]>`SELECT * FROM posts WHERE id = ${id}`;
  return row ? fromRow(row) : undefined;
}

export async function savePost(input: unknown, id?: string) {
  const parsed = postInput.safeParse(input);
  if (!parsed.success)
    throw new HttpError(
      400,
      parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(" "),
    );
  const post = parsed.data;
  const sql = db();
  try {
    if (id) {
      if (!post.updatedAt)
        throw new HttpError(400, "A revision is required. Reload the article.");
      const existing = await getAdminPost(id);
      if (!existing) throw new HttpError(404, "Article not found.");
      if (existing.publishedAt && existing.slug !== post.slug)
        throw new HttpError(400, "Published article URLs cannot be changed.");
      const [row] = await sql<
        PostRow[]
      >`UPDATE posts SET title = ${post.title}, slug = ${post.slug}, excerpt = ${post.excerpt}, content = ${post.content}, category = ${post.category}, author = ${post.author}, cover_image = ${post.coverImage}, cover_alt = ${post.coverAlt}, seo_title = ${post.seoTitle}, meta_description = ${post.metaDescription}, status = ${post.status}, published_at = CASE WHEN ${post.status} = 'published' THEN coalesce(published_at, now()) ELSE published_at END, updated_at = date_trunc('milliseconds', clock_timestamp()) WHERE id = ${id} AND updated_at = ${post.updatedAt}::timestamptz RETURNING *`;
      if (!row)
        throw new HttpError(
          409,
          "This article changed in another tab. Reload before saving.",
        );
      return fromRow(row);
    }
    const [row] = await sql<
      PostRow[]
    >`INSERT INTO posts (id, slug, title, excerpt, content, category, author, cover_image, cover_alt, seo_title, meta_description, status, published_at, updated_at) VALUES (${randomUUID()}, ${post.slug}, ${post.title}, ${post.excerpt}, ${post.content}, ${post.category}, ${post.author}, ${post.coverImage}, ${post.coverAlt}, ${post.seoTitle}, ${post.metaDescription}, ${post.status}, CASE WHEN ${post.status} = 'published' THEN now() ELSE NULL END, date_trunc('milliseconds', clock_timestamp())) RETURNING *`;
    return fromRow(row);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "23505"
    )
      throw new HttpError(
        409,
        "An article already uses this URL. Choose a different slug.",
      );
    throw error;
  }
}
