"use client";

import { useId, useState } from "react";
import { ArrowUpRight, ChartNoAxesCombined } from "lucide-react";
import type { Analytics } from "@/lib/analytics";

export function TrafficChart({ data }: { data: Analytics }) {
  const id = useId().replace(/:/g, "");
  const [hover, setHover] = useState<number | null>(null);
  const series = data.daily;
  const max = Math.max(4, ...series.map((point) => point.views));
  const width = 900,
    height = 210,
    bottom = 200;
  const x = (i: number) =>
    10 + (i / Math.max(1, series.length - 1)) * (width - 20);
  const y = (views: number) => bottom - (views / max) * (height - 28);
  const points = series
    .map((point, i) => `${x(i)},${y(point.views)}`)
    .join(" ");
  const change = data.previousViews
    ? Math.round(((data.views - data.previousViews) / data.previousViews) * 100)
    : null;
  const active = hover === null ? null : series[hover];
  return (
    <section className="admin-panel admin-chart-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Audience activity</h2>
          <p>Every visit is a new connection.</p>
        </div>
        <span className="admin-chart-legend">
          <i /> Page views
        </span>
      </div>
      <div className="admin-chart-total">
        <strong>{data.views.toLocaleString()}</strong>
        <span>
          {change === null ? (
            "No previous period data"
          ) : (
            <>
              <ArrowUpRight size={14} /> {change > 0 ? "+" : ""}
              {change}% vs. previous {data.days} days
            </>
          )}
        </span>
      </div>
      <div className="admin-chart-wrap">
        <div className="admin-chart-axis">
          {[max, Math.round(max / 2), 0].map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </div>
        <div className="admin-chart-plot" onMouseLeave={() => setHover(null)}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`${data.views} page views over the last ${data.days} days`}
          >
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity=".14" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 110, 200].map((v) => (
              <line
                key={v}
                x1="0"
                x2={width}
                y1={v}
                y2={v}
                stroke="#292a2d"
                strokeDasharray="3 5"
              />
            ))}
            <polygon
              points={`10,${bottom} ${points} ${width - 10},${bottom}`}
              fill={`url(#${id})`}
            />
            <polyline
              points={points}
              stroke="#e8e9ed"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {series.map((point, i) => (
              <rect
                key={point.date}
                x={x(i) - width / series.length / 2}
                y="0"
                width={width / series.length}
                height={height}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
              >
                <title>{`${point.date}: ${point.views} views`}</title>
              </rect>
            ))}
            {hover !== null && series[hover] && (
              <>
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1="0"
                  y2={height}
                  stroke="#777"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={x(hover)}
                  cy={y(series[hover].views)}
                  r="4"
                  fill="white"
                />
              </>
            )}
          </svg>
          {!data.views && (
            <div className="admin-chart-empty">
              <ChartNoAxesCombined size={23} />
              <strong>Your audience starts here.</strong>
              <span>Visits will appear as people explore your website.</span>
            </div>
          )}
          {active && data.views > 0 && (
            <div className="admin-chart-tooltip">
              {active.date} · <strong>{active.views} views</strong>
            </div>
          )}
          <div className="admin-chart-dates">
            {[0, Math.floor((series.length - 1) / 2), series.length - 1].map(
              (i) => (
                <span key={i}>
                  {new Date(
                    `${series[i]?.date ?? "1970-01-01"}T12:00:00Z`,
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="admin-panel-foot">
        <span className="admin-status-dot" /> First-party analytics
        <span>Updated on refresh · UTC</span>
      </div>
    </section>
  );
}
