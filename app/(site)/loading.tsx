export default function SiteLoading() {
  return (
    <div className="site-loading-shell loading-shell" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading the experience…</span>
      <section className="site-hero iptv-hero site-container site-loading-hero">
        <div className="site-hero-content">
          <div className="skeleton site-loading-eyebrow" style={{ ["--load-delay" as string]: "40ms" }} />
          <div className="site-loading-lines">
            <div className="skeleton" style={{ ["--load-delay" as string]: "90ms" }} />
            <div className="skeleton" style={{ ["--load-delay" as string]: "150ms" }} />
            <div className="skeleton" style={{ ["--load-delay" as string]: "210ms" }} />
          </div>
          <div className="skeleton site-loading-copy" style={{ ["--load-delay" as string]: "260ms" }} />
          <div className="site-loading-buttons">
            <div className="skeleton" style={{ ["--load-delay" as string]: "310ms" }} />
            <div className="skeleton" style={{ ["--load-delay" as string]: "360ms" }} />
          </div>
        </div>
        <div className="site-hero-art site-loading-art">
          <div className="broadcast-plinth" aria-hidden="true">
            <i />
          </div>
          <div className="skeleton site-loading-screen" style={{ ["--load-delay" as string]: "160ms" }} />
        </div>
      </section>
      <section className="movie-section site-container site-loading-rail">
        <header>
          <div className="skeleton site-loading-rail-title" />
          <div className="site-loading-rail-controls">
            <div className="skeleton" />
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        </header>
        <div className="site-loading-posters">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="skeleton site-loading-poster"
              style={{ ["--load-delay" as string]: `${i * 70}ms` }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
