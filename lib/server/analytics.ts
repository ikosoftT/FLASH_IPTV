import { createHash } from "node:crypto";
import { db } from "./db";
import type { Analytics, Breakdown, Issue } from "@/lib/analytics";

export async function rateLimit(key: string, limit: number, seconds: number) {
  const [row] =
    await db()`INSERT INTO rate_limits (key, count, expires_at) VALUES (${key}, 1, now() + ${seconds} * interval '1 second') ON CONFLICT (key) DO UPDATE SET count = CASE WHEN rate_limits.expires_at <= now() THEN 1 ELSE rate_limits.count + 1 END, expires_at = CASE WHEN rate_limits.expires_at <= now() THEN now() + ${seconds} * interval '1 second' ELSE rate_limits.expires_at END RETURNING count`;
  return Number(row.count) <= limit;
}

export function safeMessage(message: string) {
  return message
    .replace(/https?:\/\/\S+/gi, "[URL]")
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]+/gi, "[email]")
    .replace(
      /(password|token|secret|authorization|cookie|api[_-]?key)\s*[:=]\s*\S+/gi,
      "$1=[redacted]",
    )
    .slice(0, 500);
}

export async function recordIssue(
  message: string,
  path: string,
  source: string,
) {
  const cleaned = safeMessage(message);
  const fingerprint = createHash("sha256")
    .update(`${source}:${path}:${cleaned}`)
    .digest("hex");
  await db()`INSERT INTO issues (fingerprint, message, path, source) VALUES (${fingerprint}, ${cleaned}, ${path}, ${source}) ON CONFLICT (fingerprint) DO UPDATE SET occurrences = issues.occurrences + 1, last_seen = now(), resolved = false`;
}

export async function getAnalytics(days: number): Promise<Analytics> {
  const sql = db();
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - days + 1);
  const previous = new Date(start);
  previous.setUTCDate(previous.getUTCDate() - days);
  const since = start.toISOString();
  const previousSince = previous.toISOString();
  const [
    stats,
    prior,
    content,
    daily,
    pages,
    referrers,
    devices,
    issueRows,
    open,
  ] = await Promise.all([
    sql`SELECT count(*)::int AS views, count(DISTINCT session)::int AS sessions FROM events WHERE created_at >= ${since}`,
    sql`SELECT count(*)::int AS views FROM events WHERE created_at >= ${previousSince} AND created_at < ${since}`,
    sql`SELECT count(*) FILTER (WHERE status = 'published')::int AS published, count(*) FILTER (WHERE status = 'draft')::int AS drafts FROM posts`,
    sql`SELECT to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS date, count(*)::int AS views FROM events WHERE created_at >= ${since} GROUP BY 1 ORDER BY 1`,
    sql<
      Breakdown[]
    >`SELECT path AS name, count(*)::int AS count FROM events WHERE created_at >= ${since} GROUP BY path ORDER BY count DESC LIMIT 10`,
    sql<
      Breakdown[]
    >`SELECT referrer AS name, count(*)::int AS count FROM events WHERE created_at >= ${since} GROUP BY referrer ORDER BY count DESC LIMIT 8`,
    sql<
      Breakdown[]
    >`SELECT device AS name, count(*)::int AS count FROM events WHERE created_at >= ${since} GROUP BY device ORDER BY count DESC`,
    sql`SELECT * FROM issues ORDER BY resolved ASC, last_seen DESC LIMIT 100`,
    sql`SELECT count(*)::int AS count FROM issues WHERE resolved = false`,
  ]);
  const counts = new Map(daily.map((row) => [row.date, row.views]));
  const series = Array.from({ length: days }, (_, i) => {
    const day = new Date(start);
    day.setUTCDate(day.getUTCDate() + i);
    const date = day.toISOString().slice(0, 10);
    return { date, views: Number(counts.get(date) ?? 0) };
  });
  const issues: Issue[] = issueRows.map((row) => ({
    id: String(row.id),
    message: row.message,
    path: row.path,
    source: row.source,
    occurrences: row.occurrences,
    resolved: row.resolved,
    firstSeen: row.first_seen.toISOString(),
    lastSeen: row.last_seen.toISOString(),
  }));
  return {
    days,
    views: stats[0].views,
    sessions: stats[0].sessions,
    previousViews: prior[0].views,
    published: content[0].published,
    drafts: content[0].drafts,
    openIssues: open[0].count,
    daily: series,
    pages,
    referrers,
    devices,
    issues,
  };
}

export async function pruneTelemetry() {
  await db().begin(async (sql) => {
    await sql`DELETE FROM events WHERE created_at < now() - interval '180 days'`;
    await sql`DELETE FROM issues WHERE resolved = true AND last_seen < now() - interval '180 days'`;
    await sql`DELETE FROM rate_limits WHERE expires_at < now() - interval '1 day'`;
  });
}
