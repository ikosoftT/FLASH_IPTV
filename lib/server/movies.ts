import catalog from "@/content/movie-catalog.json";
import snapshot from "@/content/movie-chart.json";
import { z } from "zod";

export type Film = { title: string; genre: string; cover: string; url: string };

/** 77 distinct movie posters fetched from the iTunes movie chart database. */
export const movieCatalog = catalog as Film[];

const byId = new Map(
  movieCatalog.map((film) => [film.url.match(/id(\d+)/)?.[1], film]),
);

const movie = z.object({
  "im:name": z.object({ label: z.string().min(1) }),
  "im:image": z
    .array(
      z.object({
        label: z.url().regex(/^https:\/\/is\d+-ssl\.mzstatic\.com\//),
      }),
    )
    .min(1),
  category: z.object({ attributes: z.object({ label: z.string() }) }),
  id: z.object({
    label: z.url().regex(/^https:\/\/(itunes|tv)\.apple\.com\//),
  }),
});

/** Live top 10 chart with local poster assets; falls back to the catalog snapshot. */
export async function movieChart(): Promise<Film[]> {
  try {
    const response = await fetch(
      "https://itunes.apple.com/us/rss/topmovies/limit=10/json",
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(2500) },
    );
    if (!response.ok) return movieCatalog.slice(0, 10);
    const entries = z
      .array(movie)
      .min(5)
      .parse((await response.json()).feed.entry);
    return entries.map((entry) => {
      const url = entry.id.label;
      const id = url.match(/id(\d+)/)?.[1];
      const local = byId.get(id);
      const fallback = snapshot.find((item) => item.url === url);
      return {
        title: entry["im:name"].label,
        genre: entry.category.attributes.label,
        url,
        cover:
          local?.cover ??
          fallback?.cover ??
          entry["im:image"]
            .at(-1)!
            .label.replace(/\/\d+x\d+bb\.\w+$/, "/600x900bb.jpg"),
      };
    });
  } catch {
    return movieCatalog.slice(0, 10);
  }
}
