"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronRight,
  CircleAlert,
  ExternalLink,
  FileText,
  Globe2,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Monitor,
  MousePointer2,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import { AdminBrand } from "./Brand";
import { TrafficChart } from "./Chart";
import { adminFetch } from "./api";
import type { Analytics, Breakdown, Issue } from "@/lib/analytics";
import type { Post } from "@/lib/content";
import { formatDate } from "@/lib/content";
import { PostEditor } from "./PostEditor";

export type AdminSection =
  "overview" | "traffic" | "posts" | "issues" | "settings" | "editor";
const titles: Record<AdminSection, string> = {
  overview: "Overview",
  traffic: "Traffic analytics",
  posts: "Journal",
  issues: "Error inbox",
  settings: "Site & SEO",
  editor: "Article editor",
};
const navigation = [
  { section: "overview", label: "Overview", path: "", icon: LayoutDashboard },
  {
    section: "traffic",
    label: "Traffic analytics",
    path: "/traffic",
    icon: Activity,
  },
  { section: "posts", label: "Journal", path: "/posts", icon: BookOpen },
  {
    section: "issues",
    label: "Error inbox",
    path: "/issues",
    icon: CircleAlert,
  },
  {
    section: "settings",
    label: "Site & SEO",
    path: "/settings",
    icon: Settings2,
  },
];

function BreakdownPanel({
  title,
  description,
  data,
  type = "normal",
}: {
  title: string;
  description: string;
  data: Breakdown[];
  type?: "pages" | "devices" | "normal";
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        {type === "pages" ? <Globe2 size={17} /> : <ArrowUpRight size={17} />}
      </div>
      <div className="admin-breakdown">
        {data.length ? (
          data.map((item) => (
            <div className="admin-breakdown-row" key={item.name}>
              <div className="admin-breakdown-label">
                {type === "devices" &&
                  (item.name === "Mobile" ? (
                    <Smartphone size={16} />
                  ) : item.name === "Tablet" ? (
                    <Tablet size={16} />
                  ) : (
                    <Monitor size={16} />
                  ))}
                {type === "pages" ? (
                  <a href={item.name} target="_blank" rel="noreferrer">
                    {item.name}
                    <ArrowUpRight size={12} />
                  </a>
                ) : (
                  <span>{item.name}</span>
                )}
                <strong>{item.count.toLocaleString()}</strong>
                <small>{Math.round((item.count / total) * 100)}%</small>
              </div>
              <div className="admin-bar-track">
                <div style={{ width: `${(item.count / total) * 100}%` }} />
              </div>
            </div>
          ))
        ) : (
          <div className="admin-empty small">
            <MousePointer2 size={22} />
            <strong>Waiting for the first visit</strong>
            <p>Real traffic will appear here automatically.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function Workspace({
  section,
  initialData,
  initialPosts,
  preview = false,
  editorPost,
  newPost = false,
  connectionError,
}: {
  section: AdminSection;
  initialData: Analytics;
  initialPosts: Post[];
  preview?: boolean;
  editorPost?: Post;
  newPost?: boolean;
  connectionError?: string;
}) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [days, setDays] = useState(initialData.days);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [issueFilter, setIssueFilter] = useState("open");
  const [busyIssue, setBusyIssue] = useState<string | null>(null);
  const requestId = useRef(0);
  const base = preview ? "/admin/preview" : "/admin";
  const posts = initialPosts.filter(
    (post) =>
      (status === "all" || post.status === status) &&
      `${post.title} ${post.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const issues = data.issues.filter(
    (issue) =>
      issueFilter === "all" ||
      (issueFilter === "resolved" ? issue.resolved : !issue.resolved),
  );
  const missingSeo = initialPosts.filter(
    (post) =>
      post.status === "published" &&
      (!post.metaDescription ||
        !post.seoTitle ||
        (post.coverImage && !post.coverAlt)),
  );
  async function reload(nextDays = days) {
    if (preview) {
      setDays(nextDays);
      setData({
        ...data,
        days: nextDays,
        daily: Array.from({ length: nextDays }, (_, i) => {
          const date = new Date(`${initialData.daily.at(-1)!.date}T00:00:00Z`);
          date.setUTCDate(date.getUTCDate() - nextDays + i + 1);
          return { date: date.toISOString().slice(0, 10), views: 0 };
        }),
      });
      return;
    }
    const request = ++requestId.current;
    setRefreshing(true);
    setError("");
    try {
      const result = await adminFetch<Analytics>(
        `/api/admin/analytics?days=${nextDays}`,
      );
      if (request === requestId.current) {
        setData(result);
        setDays(nextDays);
      }
    } catch (error) {
      if (request === requestId.current)
        setError(error instanceof Error ? error.message : "Unable to refresh.");
    } finally {
      if (request === requestId.current) setRefreshing(false);
    }
  }
  async function updateIssue(issue: Issue) {
    setBusyIssue(issue.id);
    setError("");
    try {
      await adminFetch(`/api/admin/issues/${issue.id}`, {
        method: "PATCH",
        body: JSON.stringify({ resolved: !issue.resolved }),
      });
      await reload();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to update this issue.",
      );
    } finally {
      setBusyIssue(null);
    }
  }
  async function logout() {
    try {
      await adminFetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Try again.");
    }
  }
  return (
    <div className="admin-app">
      {menu && (
        <button
          className="admin-sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <aside className={`admin-sidebar ${menu ? "is-open" : ""}`}>
        <Link href={base} className="admin-sidebar-brand">
          <AdminBrand />
        </Link>
        <div className="admin-workspace-label">
          <span className="admin-avatar">F</span>
          <div>
            Flash 4K IPTV<small>Brand workspace</small>
          </div>
          <span className="admin-workspace-badge">SITE</span>
        </div>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav aria-label="Admin navigation">
          {navigation.map((item) => (
            <Link
              key={item.section}
              href={`${base}${item.path}`}
              onClick={() => setMenu(false)}
              className={`admin-nav-link ${section === item.section || (section === "editor" && item.section === "posts") ? "active" : ""}`}
              aria-current={section === item.section ? "page" : undefined}
            >
              <item.icon size={18} strokeWidth={1.7} />
              {item.label}
              {item.section === "issues" && data.openIssues > 0 && (
                <span className="admin-nav-count">{data.openIssues}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <div className="admin-brand-note">
            <span className="admin-status-dot" />
            <strong>The next frame.</strong>
            <p>
              A little more clarity.
              <br />A lot more possibility.
            </p>
            <Link href="/" target="_blank">
              Open website <ArrowUpRight size={14} />
            </Link>
          </div>
          <button
            className="admin-user"
            onClick={preview ? () => router.push("/admin/login") : logout}
          >
            <span className="admin-avatar">A</span>
            <span>
              Administrator
              <small>{preview ? "Preview workspace" : "Workspace owner"}</small>
            </span>
            <LogOut size={16} />
          </button>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">
            <button
              className="admin-menu-button"
              aria-label="Open navigation"
              onClick={() => setMenu(true)}
            >
              <Menu size={20} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={13} />
            <strong>{titles[section]}</strong>
          </div>
          <div className="admin-topbar-right">
            <span className="admin-connection">
              <span
                className={`admin-status-dot ${preview || connectionError ? "neutral" : ""}`}
              />
              {preview
                ? "Preview mode"
                : connectionError
                  ? "Connection needed"
                  : "Database connected"}
            </span>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="admin-icon-button"
              aria-label="Open public website"
            >
              <ExternalLink size={16} />
            </a>
            <span className="admin-avatar small">A</span>
          </div>
        </header>
        <main className="admin-content">
          {preview && (
            <div className="admin-preview-banner">
              <ShieldCheck size={16} />
              <span>
                Read-only preview · Existing articles are shown. Connect
                Postgres to enable publishing and live analytics.
              </span>
              <Link href="/admin/login">
                Set up <ArrowRight size={13} />
              </Link>
            </div>
          )}
          {connectionError && (
            <div className="admin-alert error" role="alert">
              {connectionError}{" "}
              <button onClick={() => router.refresh()}>Retry connection</button>
            </div>
          )}
          {error && (
            <div className="admin-alert error" role="alert">
              {error}
            </div>
          )}
          {section === "editor" ? (
            <PostEditor
              post={editorPost}
              isNew={newPost}
              preview={preview}
              base={base}
            />
          ) : (
            <>
              <div className="admin-page-heading">
                <div>
                  <p className="admin-eyebrow">
                    FLASH 4K /{" "}
                    {section === "overview"
                      ? "COMMAND CENTER"
                      : titles[section].toUpperCase()}
                  </p>
                  <h1>
                    {section === "overview"
                      ? "The bigger picture."
                      : section === "traffic"
                        ? "Know your audience."
                        : section === "posts"
                          ? "Stories worth sharing."
                          : section === "issues"
                            ? "Keep things running."
                            : "Built to be found."}
                  </h1>
                  <p>
                    {section === "overview"
                      ? "Your audience, content, and site health. All in one place."
                      : section === "traffic"
                        ? "See how people discover and explore your brand."
                        : section === "posts"
                          ? "Create, refine, and publish. No code required."
                          : section === "issues"
                            ? "A clear view of what needs your attention."
                            : "The foundations behind your visibility and your workspace."}
                  </p>
                </div>
                <div className="admin-heading-actions">
                  {(section === "overview" || section === "traffic") && (
                    <>
                      <button
                        className="admin-icon-button bordered"
                        onClick={() => reload()}
                        disabled={refreshing || Boolean(connectionError)}
                        aria-label="Refresh analytics"
                      >
                        <RefreshCw
                          size={15}
                          className={refreshing ? "animate-spin" : ""}
                        />
                      </button>
                      <label className="admin-range">
                        <span className="sr-only">Analytics date range</span>
                        <select
                          value={days}
                          onChange={(event) =>
                            reload(Number(event.target.value))
                          }
                          disabled={Boolean(connectionError)}
                        >
                          {[7, 30, 90].map((n) => (
                            <option value={n} key={n}>
                              Last {n} days
                            </option>
                          ))}
                        </select>
                      </label>
                    </>
                  )}
                  {section !== "issues" && section !== "settings" && (
                    <Link
                      className="admin-button primary"
                      href={`${base}/posts/new`}
                    >
                      <Plus size={16} /> New article
                    </Link>
                  )}
                </div>
              </div>
              {(section === "overview" || section === "traffic") && (
                <>
                  <div className="admin-stats-grid">
                    {[
                      {
                        label: "Page views",
                        value: data.views,
                        icon: Globe2,
                        note: `Across the last ${days} days`,
                        status: "",
                      },
                      {
                        label: "Sessions",
                        value: data.sessions,
                        icon: MousePointer2,
                        note: "Anonymous browser sessions",
                        status: "",
                      },
                      {
                        label: "Published articles",
                        value: data.published,
                        icon: FileText,
                        note: `${data.drafts} draft${data.drafts === 1 ? "" : "s"} in your journal`,
                        status: "",
                      },
                      {
                        label: "Open issues",
                        value: data.openIssues,
                        icon: CircleAlert,
                        note: data.openIssues
                          ? "Ready for your attention"
                          : "No unresolved reports",
                        status: data.openIssues ? "warning" : "",
                      },
                    ].map((stat) => (
                      <div className="admin-stat" key={stat.label}>
                        <div>
                          <span>{stat.label}</span>
                          <stat.icon size={17} />
                        </div>
                        <strong>{stat.value.toLocaleString()}</strong>
                        <p className={stat.status}>
                          {stat.label === "Open issues" && !stat.value ? (
                            <Check size={12} />
                          ) : (
                            <span className="admin-mini-line" />
                          )}
                          {stat.note}
                        </p>
                      </div>
                    ))}
                  </div>
                  <TrafficChart data={data} />
                  <div className="admin-two-columns">
                    <BreakdownPanel
                      title="Top pages"
                      description="Where your audience spends time."
                      data={data.pages}
                      type="pages"
                    />
                    <BreakdownPanel
                      title="Traffic sources"
                      description="How people find their way to you."
                      data={data.referrers}
                    />
                  </div>
                  {section === "traffic" && (
                    <div className="admin-two-columns">
                      <BreakdownPanel
                        title="Devices"
                        description="The screens behind the sessions."
                        data={data.devices}
                        type="devices"
                      />
                      <section className="admin-panel admin-insight-panel">
                        <ShieldCheck size={25} />
                        <h2>Useful insights. Less personal data.</h2>
                        <p>
                          Sessions use a random ID stored for the browser tab.
                          We collect page paths, device categories, and
                          referring domains. We respect Do Not Track and Global
                          Privacy Control.
                        </p>
                        <div>
                          <span>180-day traffic retention</span>
                          <span>Admin visits excluded</span>
                          <span>No IP addresses stored</span>
                        </div>
                      </section>
                    </div>
                  )}
                </>
              )}
              {(section === "overview" || section === "posts") && (
                <section className="admin-panel admin-journal-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>
                        {section === "overview"
                          ? "From your journal"
                          : "All articles"}
                        <span className="admin-count">
                          {initialPosts.length}
                        </span>
                      </h2>
                      <p>
                        {section === "overview"
                          ? "Your latest ideas, ready for the next chapter."
                          : "A home for every draft and published story."}
                      </p>
                    </div>
                    {section === "overview" && (
                      <Link className="admin-text-link" href={`${base}/posts`}>
                        View journal <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                  {section === "posts" && (
                    <div className="admin-table-toolbar">
                      <div
                        className="admin-tabs"
                        role="group"
                        aria-label="Filter articles by status"
                      >
                        {["all", "published", "draft", "archived"].map(
                          (item) => (
                            <button
                              key={item}
                              className={status === item ? "selected" : ""}
                              onClick={() => setStatus(item)}
                            >
                              {item === "all"
                                ? "All articles"
                                : item === "draft"
                                  ? "Drafts"
                                  : item[0].toUpperCase() + item.slice(1)}
                            </button>
                          ),
                        )}
                      </div>
                      <label className="admin-search">
                        <Search size={15} />
                        <input
                          placeholder="Search articles…"
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                          aria-label="Search articles"
                        />
                      </label>
                    </div>
                  )}
                  <div className="admin-table-scroll">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ARTICLE</th>
                          <th>STATUS</th>
                          <th>CATEGORY</th>
                          <th>LAST UPDATED</th>
                          <th>
                            <span className="sr-only">Edit</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(section === "overview"
                          ? initialPosts.slice(0, 4)
                          : posts
                        ).map((post) => (
                          <tr key={post.id}>
                            <td>
                              <Link
                                href={`${base}/posts/${post.id}`}
                                className="admin-article-cell"
                              >
                                <span className="admin-article-symbol">
                                  <FileText size={19} />
                                </span>
                                <span>
                                  <strong>{post.title}</strong>
                                  <small>/blog/{post.slug}</small>
                                </span>
                              </Link>
                            </td>
                            <td>
                              <span className={`admin-status ${post.status}`}>
                                <i />
                                {post.status}
                              </span>
                            </td>
                            <td>
                              <span className="admin-category">
                                {post.category}
                              </span>
                            </td>
                            <td className="admin-nowrap">
                              {formatDate(post.updatedAt)}
                            </td>
                            <td>
                              <Link
                                href={`${base}/posts/${post.id}`}
                                className="admin-icon-button"
                                aria-label={`Edit ${post.title}`}
                              >
                                <ArrowUpRight size={16} />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section === "posts" && !posts.length && (
                    <div className="admin-empty">
                      <Search size={25} />
                      <strong>No articles here yet.</strong>
                      <p>
                        {query
                          ? "Try another search or change the status filter."
                          : "Start a new article and give your audience something to explore."}
                      </p>
                      <Link
                        href={`${base}/posts/new`}
                        className="admin-button secondary"
                      >
                        <Plus size={15} /> Create an article
                      </Link>
                    </div>
                  )}
                  <div className="admin-panel-foot">
                    {section === "overview"
                      ? `Showing ${Math.min(4, initialPosts.length)} recently updated articles`
                      : `${posts.length} article${posts.length === 1 ? "" : "s"}`}
                    <span>Words that move your brand forward.</span>
                  </div>
                </section>
              )}
              {section === "overview" && (
                <div className="admin-bottom-grid">
                  <section className="admin-panel admin-health-summary">
                    <span className="admin-icon-box">
                      <ShieldCheck size={20} />
                    </span>
                    <div>
                      <h2>
                        {data.openIssues
                          ? "A few things need a look."
                          : "A clear error inbox."}
                      </h2>
                      <p>
                        {data.openIssues
                          ? `${data.openIssues} unresolved issue${data.openIssues === 1 ? "" : "s"} reported by your website.`
                          : "No unresolved errors have been reported."}
                      </p>
                    </div>
                    <Link
                      href={`${base}/issues`}
                      className="admin-icon-button"
                      aria-label="Open error inbox"
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </section>
                  <Link
                    href={`${base}/settings`}
                    className="admin-panel admin-seo-summary"
                  >
                    <span className="admin-icon-box">
                      <Globe2 size={20} />
                    </span>
                    <div>
                      <h2>Make every story discoverable.</h2>
                      <p>
                        {missingSeo.length
                          ? `${missingSeo.length} article${missingSeo.length === 1 ? " needs" : "s need"} SEO details.`
                          : "Review metadata, indexing, and site setup."}
                      </p>
                    </div>
                    <ArrowUpRight size={19} />
                  </Link>
                </div>
              )}
              {section === "issues" && (
                <>
                  <div className="admin-issues-summary">
                    <span className="admin-icon-box">
                      <Activity size={20} />
                    </span>
                    <p>
                      <strong>
                        {data.openIssues} open issue
                        {data.openIssues === 1 ? "" : "s"}
                      </strong>
                      <span>
                        Browser errors, server failures, and missing pages are
                        grouped automatically. Repeated errors reopen resolved
                        issues.
                      </span>
                    </p>
                  </div>
                  <section className="admin-panel">
                    <div className="admin-table-toolbar">
                      <div
                        className="admin-tabs"
                        role="group"
                        aria-label="Filter issues"
                      >
                        {["open", "resolved", "all"].map((value) => (
                          <button
                            key={value}
                            onClick={() => setIssueFilter(value)}
                            className={issueFilter === value ? "selected" : ""}
                          >
                            {value[0].toUpperCase() + value.slice(1)}
                          </button>
                        ))}
                      </div>
                      <button
                        className="admin-button secondary"
                        disabled={preview || refreshing}
                        onClick={() => reload()}
                      >
                        <RefreshCw size={14} /> Refresh
                      </button>
                    </div>
                    {issues.length ? (
                      <div className="admin-issue-list">
                        {issues.map((issue) => (
                          <div className="admin-issue" key={issue.id}>
                            <span
                              className={`admin-issue-icon ${issue.resolved ? "resolved" : ""}`}
                            >
                              {issue.resolved ? (
                                <CheckCheck size={18} />
                              ) : (
                                <CircleAlert size={18} />
                              )}
                            </span>
                            <div>
                              <strong>{issue.message}</strong>
                              <div className="admin-issue-meta">
                                <span>{issue.source}</span>
                                <code>{issue.path}</code>
                                <span>
                                  {issue.occurrences} occurrence
                                  {issue.occurrences === 1 ? "" : "s"}
                                </span>
                                <span>
                                  Last seen {formatDate(issue.lastSeen)}
                                </span>
                              </div>
                            </div>
                            <button
                              className="admin-button secondary"
                              disabled={preview || busyIssue === issue.id}
                              onClick={() => updateIssue(issue)}
                            >
                              {busyIssue === issue.id ? (
                                <Loader2 size={14} className="animate-spin" />
                              ) : issue.resolved ? (
                                <ArrowDownRight size={14} />
                              ) : (
                                <Check size={14} />
                              )}
                              {issue.resolved ? "Reopen" : "Resolve"}
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="admin-empty large">
                        <span className="admin-empty-orbit">
                          <ShieldCheck size={30} />
                        </span>
                        <strong>
                          {issueFilter === "resolved"
                            ? "No resolved issues yet."
                            : "Room to focus on what’s next."}
                        </strong>
                        <p>
                          {issueFilter === "resolved"
                            ? "Issues you resolve will appear here."
                            : "No errors in this view. New reports will appear here as your site is used."}
                        </p>
                      </div>
                    )}
                    <div className="admin-panel-foot">
                      Most recent 100 issue groups · All-time open count
                      <span>
                        Server reports include a reference for deployment logs.
                      </span>
                    </div>
                  </section>
                </>
              )}
              {section === "settings" && (
                <div className="admin-settings-grid">
                  <section className="admin-panel">
                    <div className="admin-panel-heading">
                      <div>
                        <h2>Search foundations</h2>
                        <p>Small details. Lasting discoverability.</p>
                      </div>
                      <Globe2 size={18} />
                    </div>
                    <div className="admin-check-list">
                      {[
                        [
                          "Canonical URLs",
                          "Each public page points to its preferred URL.",
                        ],
                        [
                          "Dynamic sitemap",
                          "Published articles are included automatically.",
                        ],
                        [
                          "Article structured data",
                          "BlogPosting and breadcrumb data on every article.",
                        ],
                        [
                          "Private admin",
                          "Admin pages are excluded from search indexing.",
                        ],
                      ].map(([title, desc]) => (
                        <div key={title}>
                          <span className="admin-check-circle">
                            <Check size={13} />
                          </span>
                          <p>
                            <strong>{title}</strong>
                            <small>{desc}</small>
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="admin-panel-foot">
                      <a href="/sitemap.xml" target="_blank" rel="noreferrer">
                        View sitemap <ExternalLink size={12} />
                      </a>
                      <a href="/robots.txt" target="_blank" rel="noreferrer">
                        View robots.txt <ExternalLink size={12} />
                      </a>
                    </div>
                  </section>
                  <section className="admin-panel">
                    <div className="admin-panel-heading">
                      <div>
                        <h2>Content readiness</h2>
                        <p>Metadata is managed inside each article.</p>
                      </div>
                      <FileText size={18} />
                    </div>
                    <div className="admin-content-readiness">
                      <strong>
                        {initialPosts.filter(
                          (post) => post.status === "published",
                        ).length - missingSeo.length}
                        <span>
                          {" "}
                          /{" "}
                          {
                            initialPosts.filter(
                              (post) => post.status === "published",
                            ).length
                          }
                        </span>
                      </strong>
                      <p>
                        published articles have SEO titles, descriptions, and
                        image alt text.
                      </p>
                      {missingSeo.length ? (
                        missingSeo.map((post) => (
                          <Link href={`${base}/posts/${post.id}`} key={post.id}>
                            {post.title}
                            <ArrowUpRight size={14} />
                          </Link>
                        ))
                      ) : (
                        <span className="admin-status published">
                          <i /> All published articles covered
                        </span>
                      )}
                    </div>
                  </section>
                  <section className="admin-panel admin-settings-wide">
                    <div className="admin-panel-heading">
                      <div>
                        <h2>Workspace configuration</h2>
                        <p>Managed through your deployment environment.</p>
                      </div>
                      <Settings2 size={18} />
                    </div>
                    <div className="admin-config-grid">
                      <div>
                        <span>Brand</span>
                        <strong>Flash 4K IPTV</strong>
                      </div>
                      <div>
                        <span>Storage</span>
                        <strong>
                          {preview
                            ? "Read-only preview"
                            : connectionError
                              ? "Connection unavailable"
                              : "Postgres · persistent"}
                        </strong>
                      </div>
                      <div>
                        <span>Access</span>
                        <strong>
                          {preview
                            ? "Setup required"
                            : "Protected admin session"}
                        </strong>
                      </div>
                      <div>
                        <span>Traffic retention</span>
                        <strong>180 days</strong>
                      </div>
                    </div>
                    <div className="admin-panel-foot">
                      Change credentials and the canonical site URL in your
                      host’s environment settings.
                      <span>See README for deployment instructions.</span>
                    </div>
                  </section>
                </div>
              )}
            </>
          )}
          <footer className="admin-footer">
            <span>© {new Date().getFullYear()} Flash 4K IPTV</span>
            <span>Clarity. Control. The next frame.</span>
          </footer>
        </main>
      </div>
      <button
        className={`admin-mobile-close ${menu ? "visible" : ""}`}
        onClick={() => setMenu(false)}
        aria-label="Close navigation"
      >
        <X size={19} />
      </button>
    </div>
  );
}
