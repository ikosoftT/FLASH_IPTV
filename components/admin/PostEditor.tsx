"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bold,
  Check,
  ChevronDown,
  Eye,
  FileText,
  Heading2,
  Italic,
  Link2,
  List,
  Loader2,
  Save,
  Send,
} from "lucide-react";
import { ArticleContent } from "@/components/ui/ArticleContent";
import { slugify, type Post } from "@/lib/content";
import { adminFetch } from "./api";

const blank: Post = {
  id: "",
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  category: "Guides",
  author: "Flash 4K Editorial",
  coverImage: "",
  coverAlt: "",
  seoTitle: "",
  metaDescription: "",
  status: "draft",
  publishedAt: "",
  updatedAt: "",
};

export function PostEditor({
  post,
  isNew,
  preview,
  base,
}: {
  post?: Post;
  isNew: boolean;
  preview: boolean;
  base: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState<Post>(post ?? blank);
  const [saved, setSaved] = useState(JSON.stringify(post ?? blank));
  const [savedStatus, setSavedStatus] = useState(post?.status ?? "draft");
  const [mode, setMode] = useState("write");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirmStatus, setConfirmStatus] = useState<Post["status"] | null>(
    null,
  );
  const textarea = useRef<HTMLTextAreaElement>(null);
  const dirty = JSON.stringify(form) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    const navigate = (event: MouseEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (
        !target ||
        target.target === "_blank" ||
        target.origin !== location.origin ||
        target.pathname === location.pathname
      )
        return;
      if (
        !window.confirm(
          "Leave this article? Your unsaved changes will be lost.",
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    document.addEventListener("click", navigate, true);
    return () => {
      window.removeEventListener("beforeunload", handler);
      document.removeEventListener("click", navigate, true);
    };
  }, [dirty]);
  function field<K extends keyof Post>(key: K, value: Post[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setNotice("");
  }
  function insert(before: string, after = "", placeholder = "Your text") {
    const input = textarea.current;
    if (!input) return;
    const start = input.selectionStart,
      end = input.selectionEnd;
    const selected = form.content.slice(start, end) || placeholder;
    field(
      "content",
      `${form.content.slice(0, start)}${before}${selected}${after}${form.content.slice(end)}`,
    );
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(
        start + before.length,
        start + before.length + selected.length,
      );
    });
  }
  async function save(status: Post["status"]) {
    if (preview) return;
    setPending(true);
    setError("");
    setNotice("");
    setConfirmStatus(null);
    try {
      const body = {
        ...form,
        status,
        seoTitle: form.seoTitle || form.title,
        metaDescription: form.metaDescription || form.excerpt,
      };
      const result = await adminFetch<Post>(
        isNew ? "/api/admin/posts" : `/api/admin/posts/${form.id}`,
        { method: isNew ? "POST" : "PUT", body: JSON.stringify(body) },
      );
      setForm(result);
      setSaved(JSON.stringify(result));
      setSavedStatus(result.status);
      if (isNew) router.replace(`${base}/posts/${result.id}?saved=1`);
      else {
        setNotice(
          status === "published"
            ? "Saved. Your article is live on the website."
            : status === "archived"
              ? "Article archived. It is no longer public."
              : "Draft saved. Your article is private.",
        );
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to save your article.",
      );
    } finally {
      setPending(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    const status = (button?.dataset.status ?? form.status) as Post["status"];
    if (
      (savedStatus === "published" && status !== "published") ||
      status === "archived"
    )
      setConfirmStatus(status);
    else void save(status);
  }
  const seoTitle = form.seoTitle || form.title || "Your article title";
  const description =
    form.metaDescription ||
    form.excerpt ||
    "Add a clear description that helps readers understand what your article covers.";
  return (
    <form className="admin-editor" onSubmit={submit}>
      <Link href={`${base}/posts`} className="admin-back">
        <ArrowLeft size={14} /> Back to journal
      </Link>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">
            THE JOURNAL / {isNew ? "NEW ARTICLE" : "EDIT ARTICLE"}
          </p>
          <h1>{isNew ? "Start a new story." : "A little refinement."}</h1>
          <p>
            {dirty
              ? "You have unsaved changes."
              : "Make your next idea a great read."}
          </p>
        </div>
        <div className="admin-heading-actions">
          {!isNew && savedStatus === "published" && (
            <a
              href={`/blog/${form.slug}`}
              className="admin-button secondary"
              target="_blank"
              rel="noreferrer"
            >
              View live <ArrowUpRight size={14} />
            </a>
          )}
          {form.status !== "published" && (
            <button
              type="submit"
              data-status="draft"
              className="admin-button secondary"
              disabled={preview || pending}
            >
              <Save size={15} /> Save draft
            </button>
          )}
          <button
            type="submit"
            data-status={form.status === "archived" ? "archived" : "published"}
            className="admin-button primary"
            disabled={preview || pending}
          >
            {pending ? (
              <Loader2 size={15} className="animate-spin" />
            ) : form.status === "published" ? (
              <Save size={15} />
            ) : (
              <Send size={15} />
            )}
            {form.status === "published"
              ? "Save changes"
              : form.status === "archived"
                ? "Save archive"
                : "Publish article"}
          </button>
        </div>
      </div>
      {error && (
        <div role="alert" className="admin-alert error">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="admin-alert success">
          <Check size={16} />
          {notice}
        </div>
      )}
      {confirmStatus && (
        <div
          role="alertdialog"
          aria-label="Confirm publication change"
          className="admin-confirm"
        >
          <div>
            <strong>
              {confirmStatus === "archived"
                ? "Archive this article?"
                : "Move this article to drafts?"}
            </strong>
            <p>It will be removed from the public blog and sitemap.</p>
          </div>
          <button
            type="button"
            className="admin-button secondary"
            onClick={() => setConfirmStatus(null)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="admin-button primary"
            onClick={() => save(confirmStatus)}
          >
            Confirm
          </button>
        </div>
      )}
      <div className="admin-editor-grid">
        <div className="admin-editor-main">
          <section className="admin-panel admin-editor-content">
            <div className="admin-editor-title">
              <input
                className="admin-title-input"
                aria-label="Article title"
                placeholder="A title worth stopping for…"
                value={form.title}
                required
                minLength={5}
                maxLength={180}
                onChange={(event) => {
                  const title = event.target.value;
                  setForm((current) => ({
                    ...current,
                    title,
                    slug:
                      isNew && current.slug === slugify(current.title)
                        ? slugify(title)
                        : current.slug,
                  }));
                  setNotice("");
                }}
              />
              <label className="admin-slug-field">
                <span>/blog/</span>
                <input
                  aria-label="Article URL slug"
                  placeholder="your-article-url"
                  value={form.slug}
                  onChange={(event) => field("slug", event.target.value)}
                  required
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  maxLength={120}
                  readOnly={Boolean(form.publishedAt)}
                />
              </label>
              {form.publishedAt && (
                <small className="admin-muted">
                  Published URLs stay fixed to preserve existing links.
                </small>
              )}
            </div>
            <div className="admin-editor-toolbar">
              <div>
                <button
                  type="button"
                  title="Heading"
                  aria-label="Insert heading"
                  onClick={() => insert("\n\n## ", "\n", "Section heading")}
                >
                  <Heading2 size={17} />
                </button>
                <button
                  type="button"
                  title="Bold"
                  aria-label="Insert bold text"
                  onClick={() => insert("**", "**")}
                >
                  <Bold size={16} />
                </button>
                <button
                  type="button"
                  title="Italic"
                  aria-label="Insert italic text"
                  onClick={() => insert("*", "*")}
                >
                  <Italic size={16} />
                </button>
                <button
                  type="button"
                  title="List"
                  aria-label="Insert list"
                  onClick={() => insert("\n- ", "\n", "List item")}
                >
                  <List size={17} />
                </button>
                <button
                  type="button"
                  title="Link"
                  aria-label="Insert link"
                  onClick={() => insert("[", "](/blog)", "Link text")}
                >
                  <Link2 size={16} />
                </button>
              </div>
              <div className="admin-tabs">
                <button
                  type="button"
                  className={mode === "write" ? "selected" : ""}
                  onClick={() => setMode("write")}
                >
                  <FileText size={13} /> Write
                </button>
                <button
                  type="button"
                  className={mode === "preview" ? "selected" : ""}
                  onClick={() => setMode("preview")}
                >
                  <Eye size={13} /> Preview
                </button>
              </div>
            </div>
            <textarea
              ref={textarea}
              aria-label="Article content"
              value={form.content}
              onChange={(event) => field("content", event.target.value)}
              required
              minLength={50}
              maxLength={100000}
              className={`admin-content-input ${mode === "preview" ? "sr-only" : ""}`}
              placeholder={
                "Tell your story…\n\nUse ## for headings, **bold** for emphasis, and - for lists."
              }
            />
            {mode === "preview" && (
              <div className="admin-editor-preview">
                {form.content ? (
                  <ArticleContent content={form.content} />
                ) : (
                  <div className="admin-empty">
                    <Eye size={24} />
                    <strong>Your story, in focus.</strong>
                    <p>Add some content to see the preview.</p>
                  </div>
                )}
              </div>
            )}
            <div className="admin-panel-foot">
              <span>Markdown supported · HTML is disabled</span>
              <span>
                {form.content.trim()
                  ? form.content.trim().split(/\s+/).length.toLocaleString()
                  : 0}{" "}
                words
              </span>
            </div>
          </section>
          <section className="admin-panel admin-editor-seo">
            <div className="admin-panel-heading">
              <div>
                <h2>Search appearance</h2>
                <p>Give your story a great first impression.</p>
              </div>
              <SearchIcon />
            </div>
            <div className="admin-form-fields">
              <label className="admin-field">
                SEO title
                <input
                  aria-label="SEO title"
                  value={form.seoTitle}
                  onChange={(event) => field("seoTitle", event.target.value)}
                  placeholder={form.title || "Defaults to your article title"}
                  maxLength={180}
                />
                <small>
                  {(form.seoTitle || form.title).length} characters · Aim for
                  30–60
                </small>
              </label>
              <label className="admin-field">
                Meta description
                <textarea
                  aria-label="Meta description"
                  value={form.metaDescription}
                  onChange={(event) =>
                    field("metaDescription", event.target.value)
                  }
                  placeholder="Defaults to your excerpt"
                  maxLength={320}
                  rows={3}
                />
                <small>
                  {(form.metaDescription || form.excerpt).length} characters ·
                  Aim for 120–160
                </small>
              </label>
              <div className="admin-search-preview">
                <span>Flash 4K IPTV</span>
                <small>/blog/{form.slug || "your-article-url"}</small>
                <strong>{seoTitle}</strong>
                <p>{description}</p>
              </div>
            </div>
          </section>
        </div>
        <aside className="admin-editor-aside">
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <h2>Article details</h2>
              <ChevronDown size={15} />
            </div>
            <div className="admin-form-fields">
              <label className="admin-field">
                Status
                <select
                  aria-label="Status"
                  value={form.status}
                  onChange={(event) =>
                    field("status", event.target.value as Post["status"])
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
                <small>Changes take effect when you save.</small>
              </label>
              <label className="admin-field">
                Category
                <input
                  aria-label="Category"
                  value={form.category}
                  onChange={(event) => field("category", event.target.value)}
                  maxLength={50}
                  required
                  placeholder="e.g. Streaming guides"
                />
              </label>
              <label className="admin-field">
                Author
                <input
                  aria-label="Author"
                  value={form.author}
                  onChange={(event) => field("author", event.target.value)}
                  maxLength={100}
                  required
                />
              </label>
              <label className="admin-field">
                Excerpt
                <textarea
                  aria-label="Excerpt"
                  value={form.excerpt}
                  onChange={(event) => field("excerpt", event.target.value)}
                  required
                  minLength={20}
                  maxLength={400}
                  rows={5}
                  placeholder="A short introduction for the blog listing…"
                />
                <small>{form.excerpt.length}/400 characters</small>
              </label>
            </div>
          </section>
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <h2>Cover image</h2>
              <Eye size={16} />
            </div>
            <div className="admin-form-fields">
              <label className="admin-field">
                Image URL
                <input
                  aria-label="Image URL"
                  value={form.coverImage}
                  onChange={(event) => field("coverImage", event.target.value)}
                  maxLength={2000}
                  placeholder="https://images.unsplash.com/…"
                />
                <small>
                  Use /imgs/ or an image hosted on Unsplash, Pexels, Pixabay, or
                  Wikimedia.
                </small>
              </label>
              <label className="admin-field">
                Image description
                <input
                  aria-label="Image description"
                  value={form.coverAlt}
                  onChange={(event) => field("coverAlt", event.target.value)}
                  maxLength={180}
                  placeholder="Describe the image for screen readers"
                />
              </label>
            </div>
          </section>
          <div className="admin-editor-tip">
            <span className="admin-eyebrow">A LITTLE EDITORIAL ADVICE</span>
            <p>
              Make it useful. Make it clear.
              <br />
              Give your reader a reason to stay.
            </p>
            <span>THE NEXT FRAME. ↗</span>
          </div>
        </aside>
      </div>
    </form>
  );
}
function SearchIcon() {
  return (
    <span className="admin-muted">
      <Eye size={17} />
    </span>
  );
}
