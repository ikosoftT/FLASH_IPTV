import { readFileSync } from "node:fs";
import { loadEnvConfig } from "@next/env";
import postgres from "postgres";
import seed from "../content/blog-seed.json";

async function main() {
  loadEnvConfig(process.cwd());
  if (!process.env.DATABASE_URL)
    throw new Error(
      "Set DATABASE_URL in .env.local or your deployment environment first.",
    );
  const sql = postgres(process.env.DATABASE_URL, {
    max: 1,
    prepare: false,
    onnotice: () => {},
  });
  try {
    await sql.begin(async (tx) => {
      await tx`SELECT pg_advisory_xact_lock(427164)`;
      await tx.unsafe(readFileSync("scripts/schema.sql", "utf8"));
      const done =
        await tx`SELECT id FROM migrations WHERE id = 'initial-content'`;
      if (!done.length) {
        for (const post of seed) {
          await tx`INSERT INTO posts (id, slug, title, excerpt, content, category, author, cover_image, cover_alt, seo_title, meta_description, status, published_at, updated_at)
          VALUES (${post.id}, ${post.slug}, ${post.title}, ${post.excerpt}, ${post.content}, ${post.category}, ${post.author}, ${post.coverImage}, ${post.coverAlt}, ${post.seoTitle}, ${post.metaDescription}, ${post.status}, ${post.publishedAt}, ${post.updatedAt}) ON CONFLICT (id) DO NOTHING`;
        }
        await tx`INSERT INTO migrations (id) VALUES ('initial-content')`;
      }
    });
    console.log(
      `Database ready. Initial content: ${seed.length} articles. Existing edits were preserved.`,
    );
  } finally {
    await sql.end();
  }
}
main().catch((error) => {
  console.error(
    "Database setup failed:",
    error instanceof Error
      ? error.message.replace(/postgres(?:ql)?:\/\/[^\s]+/gi, "[connection]")
      : "Unknown error",
  );
  process.exitCode = 1;
});
