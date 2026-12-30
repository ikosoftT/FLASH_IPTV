import type { Metadata } from "next";
import { brand } from "./data";
import { absoluteUrl } from "./utils";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  imageUrl?: string;
  imageAlt?: string;
  article?: { publishedTime: string; modifiedTime: string; author: string };
};
export function createMetadata({
  title,
  description,
  path = "/",
  article,
  imageUrl,
  imageAlt,
}: SeoInput): Metadata {
  const url = absoluteUrl(path),
    image = imageUrl
      ? imageUrl.startsWith("/")
        ? absoluteUrl(imageUrl)
        : imageUrl
      : absoluteUrl("/opengraph-image");
  return {
    title,
    description,
    metadataBase: new URL(absoluteUrl("/")),
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    icons: {
      icon: { url: "/favicon.svg", type: "image/svg+xml" },
      apple: "/imgs/logo-mark.svg",
    },
    openGraph: {
      title,
      description,
      url,
      siteName: brand.name,
      locale: "en_US",
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: [article.author],
          }
        : { type: "website" }),
      images: [
        {
          url: image,
          ...(!imageUrl ? { width: 1200, height: 630 } : {}),
          alt:
            imageAlt || `${brand.name} — Live TV, sports, movies and series.`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export function jsonLd(value: unknown) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
