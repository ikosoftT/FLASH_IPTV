export type Issue = {
  id: string;
  message: string;
  path: string;
  source: string;
  occurrences: number;
  resolved: boolean;
  firstSeen: string;
  lastSeen: string;
};
export type Breakdown = { name: string; count: number };
export type Analytics = {
  days: number;
  views: number;
  sessions: number;
  previousViews: number;
  openIssues: number;
  published: number;
  drafts: number;
  daily: { date: string; views: number }[];
  pages: Breakdown[];
  referrers: Breakdown[];
  devices: Breakdown[];
  issues: Issue[];
};
export function emptyAnalytics(days = 30): Analytics {
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const daily = Array.from({ length: days }, (_, i) => {
    const day = new Date(end);
    day.setUTCDate(day.getUTCDate() - days + i + 1);
    return { date: day.toISOString().slice(0, 10), views: 0 };
  });
  return {
    days,
    views: 0,
    sessions: 0,
    previousViews: 0,
    openIssues: 0,
    published: 0,
    drafts: 0,
    daily,
    pages: [],
    referrers: [],
    devices: [],
    issues: [],
  };
}
