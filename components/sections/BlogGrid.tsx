"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { formatDate, type PostPreview } from "@/lib/content";

export function BlogCard({
  post,
  revealIndex,
}: {
  post: PostPreview;
  revealIndex?: number;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="journal-card"
      data-reveal={revealIndex === undefined ? undefined : true}
      style={
        revealIndex === undefined
          ? undefined
          : { ["--reveal-delay" as string]: `${Math.min(revealIndex, 8) * 70}ms` }
      }
    >
      <div className="journal-card-image">
        <ImageWithFallback
          src={post.coverImage}
          alt={post.coverAlt || post.title}
          className="h-full w-full"
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
        <span>{post.category}</span>
        <span className="journal-card-arrow">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="journal-card-meta">
        <span>{formatDate(post.publishedAt)}</span>
        <i />
        <span>{post.readTime}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="journal-card-read">
        Explore article <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}
export function BlogGrid({ posts }: { posts: PostPreview[] }) {
  const [category, setCategory] = useState("All stories");
  const [query, setQuery] = useState("");
  const categories = [
    "All stories",
    ...Array.from(new Set(posts.map((post) => post.category))),
  ];
  const visible = posts.filter(
    (post) =>
      (category === "All stories" || post.category === category) &&
      `${post.title} ${post.excerpt}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="journal-filters">
        <div
          className="journal-category-list"
          role="group"
          aria-label="Filter stories by category"
        >
          {categories.map((item) => (
            <button
              onClick={() => setCategory(item)}
              key={item}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="journal-search">
          <Search size={16} />
          <input
            placeholder="Find a story…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search stories"
          />
        </label>
      </div>
      <div className="journal-grid" key={`${category}-${query}`}>
        {visible.map((post, i) => (
          <BlogCard post={post} key={post.id} revealIndex={i} />
        ))}
      </div>
      {!visible.length && (
        <div className="journal-empty">
          <Search size={28} />
          <h2>No stories found.</h2>
          <p>Try a different search or category.</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All stories");
            }}
          >
            Show all stories
          </button>
        </div>
      )}
    </>
  );
}
