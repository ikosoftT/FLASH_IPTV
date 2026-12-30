# Flash 4K

A Next.js site and private admin workspace with a graphite-and-white identity. The public site includes the homepage, features, channels, plans, trial, support, and a database-driven journal.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
cp .env.example .env.local
```

Set `DATABASE_URL`, an `ADMIN_PASSWORD` of at least 16 characters, and an `ADMIN_SESSION_SECRET` of at least 32 characters. Generate a secret with `openssl rand -hex 32`.

```sh
npm run db:setup
npm run dev
```

Open `/admin` and sign in. Without a database, the public blog reads the original 30 articles from `content/blog-seed.json`. `/admin/preview` is a read-only development preview; it is unavailable in production. Traffic starts at zero and is never fabricated.

## Vercel deployment

1. Connect a Postgres provider such as Neon or Supabase. Use the provider's **pooled** connection URL, preserving its SSL parameters. Storage must be external and persistent; no content is written to Vercel's filesystem.
2. Set `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL` in the deployment environment. The site URL should be the final HTTPS origin.
3. From a trusted shell with the target `DATABASE_URL`, run `npm run db:setup` **before deploying**. Setup creates the schema and imports the original articles once. Rerunning it preserves article edits and statuses. Preview deployments should use a separate database or branch.
4. Deploy using `npm run build`. Visit `/admin` to sign in and `/sitemap.xml` to check public URLs.

`db:setup` is an explicit migration step, not a build hook. Database credentials need schema privileges for setup. Normal runtime needs SELECT/INSERT/UPDATE/DELETE on these tables and access to their identity sequences. Back up the database with your provider. Changing either admin credential invalidates existing signed sessions. Sessions expire after eight hours; cookies are HttpOnly, SameSite Strict, and Secure in production. Sign-out clears the browser cookie. Login attempts are limited in Postgres across server instances; ten attempts in fifteen minutes trigger a cooldown. There is one administrator credential, not a multi-user role system.

## Journal workflow

Create, search, and edit articles in `/admin/posts`. The editor supports Markdown, tables, lists, and a rendered body preview. HTML is disabled and unsafe link schemes are filtered. Set a category, author, excerpt, cover image, alt text, SEO title, and meta description. Blank SEO fields fall back to the title and excerpt.

Save a private draft or publish the article. Unpublishing and archiving require confirmation. Published URLs are fixed to preserve links. Concurrent edits report a conflict rather than overwriting another tab. There is no permanent delete button; archived articles can be restored. Cover images can use `/imgs/` paths or HTTPS URLs from the hosts in `next.config.ts`. Image upload and rich inline image management are not implemented.

Public blog pages and the homepage query published content at request time. Drafts and archived articles return 404 publicly. The sitemap includes every published article with its real modification date. Article metadata, canonical URLs, BlogPosting and breadcrumb JSON-LD are generated from the saved content. Admin pages and API routes are excluded from indexing.

## Analytics & errors

The first-party tracker records page paths, referring domains, device categories, and a random browser-tab session ID. It excludes admin/API paths, signed-in admins, common crawlers, Do Not Track, and Global Privacy Control. It stores no IP addresses, full referrer URLs, query strings, or user accounts. A session is a browser tab, **not** a unique person. Counts are browser-observed and may be lower when scripts are blocked. They are not an audit of all HTTP requests.

The dashboard offers 7/30/90-day page views and sessions, a daily chart in UTC, top pages, referring domains, and devices. Refresh retrieves the latest data; there is no live polling. Error reporting groups uncaught browser errors, unhandled rejections, reported missing pages, and Next.js-captured server errors. Resolved issues reopen when they recur. Server reports retain only an error name and digest; consult deployment logs for the full stack. This does not monitor IPTV streams, uptime, or every handled API failure.

Traffic and resolved issues older than 180 days, plus expired rate-limit keys, are pruned at most hourly after an accepted telemetry request using Next.js `after`. Open issues remain until resolved. Maintenance runs when traffic arrives; use a scheduled database cleanup if you need deletion at a strict deadline. Telemetry is validated, size-limited, and rate-limited, but it is a public endpoint and is not bot-proof. If the database is unreachable, operational details remain in host logs; they cannot be persisted to that same unavailable database.

## Validation

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Browser integration tests require a **dedicated local test database** initialized with `db:setup`, and an app running on port 3000 with test-only admin credentials:

```sh
E2E_ADMIN_PASSWORD='your-local-test-password' E2E_DATABASE_URL='postgresql://…@127.0.0.1:5432/flash_test' npm run test:e2e
```

The browser suite checks protected access, draft/publish/archive behavior, sitemap and metadata, conflict detection, telemetry and issue resolution, navigation, filters, and mobile overflow. It creates uniquely named test content and cleans it up. Install the browser once with `npx playwright install chromium`.

## Project notes

- The original brand name, subscription prices, support contact, and public article URLs are preserved. Brand, plan, and channel information lives in `lib/data.ts`; only editorial content is managed through the CMS.
- Existing poster images are reused from the supplied project. The redesign adds no third-party media downloads or playback.
- Unused legacy sections, mock carousels, duplicate article code, placeholder documentation, unused logo assets, and the Font Awesome dependency were removed. Lucide is the shared icon set.
- Next.js's generated `AGENTS.md` points future code changes at version-matched framework documentation.
