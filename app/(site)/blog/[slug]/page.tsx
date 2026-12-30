import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPublicPost, getPublishedPosts } from "@/lib/server/posts";
import { createMetadata, jsonLd } from "@/lib/seo";
import { formatDate, readingTime, toPostPreview } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils";
import { ArticleContent } from "@/components/ui/ArticleContent";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BlogCard } from "@/components/sections/BlogGrid";

export async function generateStaticParams() {
  return (await getPublishedPosts()).map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublicPost((await params).slug);
  if (!post)
    return {
      title: "Article not found | Flash 4K",
      robots: { index: false, follow: false },
      alternates: { canonical: null },
    };
  return createMetadata({
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    imageUrl: post.coverImage || undefined,
    imageAlt: post.coverAlt || post.title,
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      author: post.author,
    },
  });
}
export default async function BlogArticlePage({ params }: Props) {
  const post = await getPublicPost((await params).slug);
  if (!post) notFound();
  const related = (await getPublishedPosts())
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { "@type": "Organization", name: post.author },
      publisher: {
        "@type": "Organization",
        name: "Flash 4K IPTV",
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/imgs/logo-mark.svg"),
        },
      },
      mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
      ...(post.coverImage
        ? {
            image: post.coverImage.startsWith("/")
              ? absoluteUrl(post.coverImage)
              : post.coverImage,
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Journal",
          item: absoluteUrl("/blog"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: absoluteUrl(`/blog/${post.slug}`),
        },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <article className="site-container article-page">
        <nav className="article-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blog">Journal</Link>
          <span>/</span>
          <span>{post.category}</span>
        </nav>
        <header className="article-header">
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-byline">
            <span className="article-author-avatar">F</span>
            <div>
              <strong>{post.author}</strong>
              <span>
                {formatDate(post.publishedAt)} · {readingTime(post.content)}
                <span className="article-updated">
                  {" "}
                  · Updated {formatDate(post.updatedAt)}
                </span>
              </span>
            </div>
          </div>
        </header>
        {post.coverImage && (
          <ImageWithFallback
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            className="article-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
        )}
        <div className="article-body-grid">
          <aside className="article-sidebar">
            <Link href="/blog">
              <ArrowLeft size={14} /> Back to journal
            </Link>
            <p>
              A little know-how.
              <br />A better experience.
            </p>
            <Link href="/support" className="site-text-link">
              Need a hand? <ArrowUpRight size={14} />
            </Link>
          </aside>
          <ArticleContent content={post.content} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="site-container site-related">
          <div className="site-section-heading">
            <div>
              <h2>The next read.</h2>
            </div>
            <Link href="/blog" className="site-text-link">
              All stories <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="journal-grid">
            {related.map((item) => (
              <BlogCard post={toPostPreview(item)} key={item.id} />
            ))}
          </div>
        </section>
      )}
      <FinalCTA />
    </>
  );
}
