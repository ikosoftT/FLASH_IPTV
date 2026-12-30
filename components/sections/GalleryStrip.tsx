import Image from "next/image";
import type { Film as Movie } from "@/lib/server/movies";

export function GalleryStrip({ films }: { films: Movie[] }) {
  return (
    <section className="gallery-strip" aria-label="Featured movie posters">
      <div className="site-container gallery-strip-head" data-reveal>
        <h2>
          A world of movies.
          <br />
          <span>Always in motion.</span>
        </h2>
      </div>
      <div className="gallery-marquee" data-reveal-from="left">
        <div className="gallery-track">
          {[...films, ...films].map((frame, i) => (
            <figure
              className="gallery-frame"
              key={`${frame.cover}-${i}`}
              style={{ ["--wave-index" as string]: `${i % films.length}` }}
            >
              <div className="gallery-frame-image">
                <Image
                  src={frame.cover}
                  alt={`Movie poster artwork for ${frame.title}`}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) 54vw, 220px"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
