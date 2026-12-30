import { z } from "zod";

const imageHosts = new Set([
  "images.unsplash.com",
  "images.pexels.com",
  "cdn.pixabay.com",
  "commons.wikimedia.org",
  "upload.wikimedia.org",
]);
export const postInput = z
  .object({
    slug: z
      .string()
      .min(1)
      .max(120)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase letters, numbers, and hyphens in the URL.",
      ),
    title: z.string().trim().min(5).max(180),
    excerpt: z.string().trim().min(20).max(400),
    content: z.string().trim().min(50).max(100_000),
    category: z.string().trim().min(1).max(50),
    author: z.string().trim().min(1).max(100),
    coverImage: z
      .string()
      .max(2000)
      .refine((value) => {
        if (!value || /^\/imgs\/[a-zA-Z0-9/_.-]+$/.test(value)) return true;
        try {
          const url = new URL(value);
          return (
            url.protocol === "https:" &&
            imageHosts.has(url.hostname) &&
            !url.username &&
            !url.password
          );
        } catch {
          return false;
        }
      }, "Use a local /imgs/ path or an HTTPS image from Unsplash, Pexels, Pixabay, or Wikimedia."),
    coverAlt: z.string().trim().max(180),
    seoTitle: z.string().trim().max(180),
    metaDescription: z.string().trim().max(320),
    status: z.enum(["draft", "published", "archived"]),
    updatedAt: z.union([z.iso.datetime(), z.literal("")]).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.status === "published" && value.coverImage && !value.coverAlt)
      ctx.addIssue({
        code: "custom",
        path: ["coverAlt"],
        message: "Add descriptive alt text before publishing.",
      });
  });

export const eventInput = z.object({
  type: z.enum(["pageview", "error"]),
  path: z
    .string()
    .max(300)
    .regex(/^\/(?!\/)/)
    .transform((value) => value.split(/[?#]/)[0]),
  session: z.string().regex(/^[a-f0-9-]{36}$/i),
  referrer: z.string().max(255).default("Direct"),
  device: z.enum(["Desktop", "Mobile", "Tablet"]).default("Desktop"),
  message: z.string().max(500).optional(),
  source: z.enum(["browser", "not-found"]).optional(),
});
