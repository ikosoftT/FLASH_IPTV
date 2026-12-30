import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/server/posts";
import { BlogCard } from "./BlogGrid";
import { toPostPreview } from "@/lib/content";
export async function BlogPreview() {
  const posts = (await getPublishedPosts()).slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="site-journal site-container">
      <div className="site-section-heading" data-reveal>
        <div>
          <h2>
            A little insight.
            <br />
            <span>A better way to watch.</span>
          </h2>
        </div>
        <Link href="/blog" className="site-text-link">
          All stories <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="journal-grid">
        {posts.map((post, i) => (
          <BlogCard
            post={toPostPreview(post)}
            key={post.id}
            revealIndex={i}
          />
        ))}
      </div>
    </section>
  );
}
