export default function Loading() {
  return (
    <div className="admin-loading-shell loading-shell" aria-busy="true" aria-live="polite">
      <span className="sr-only">Bringing your workspace into focus…</span>
      <div className="admin-loading-sidebar">
        <div className="admin-skeleton" style={{ ["--load-delay" as string]: "40ms" }} />
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="admin-skeleton"
            style={{ ["--load-delay" as string]: `${90 + i * 60}ms` }}
          />
        ))}
      </div>
      <div className="admin-loading-main">
        <div
          className="admin-skeleton admin-loading-heading"
          style={{ ["--load-delay" as string]: "60ms" }}
        />
        <div className="admin-loading-cards">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="admin-skeleton admin-loading-card"
              style={{ ["--load-delay" as string]: `${120 + i * 70}ms` }}
            />
          ))}
        </div>
        <div
          className="admin-skeleton admin-loading-chart"
          style={{ ["--load-delay" as string]: "300ms" }}
        />
        <div className="admin-loading-status">
          <span className="admin-loading-mark" />
          <p>Bringing your workspace into focus…</p>
        </div>
      </div>
    </div>
  );
}
