import { test, expect } from "@playwright/test";
import postgres from "postgres";
import { randomUUID } from "node:crypto";

const password = process.env.E2E_ADMIN_PASSWORD;
const database = process.env.E2E_DATABASE_URL;
const origin = "http://127.0.0.1:3000";
const isLocalDatabase =
  database &&
  ["127.0.0.1", "localhost", "[::1]"].includes(new URL(database).hostname);

async function login(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.getByLabel("Admin password", { exact: true }).fill(password!);
  await page.getByRole("button", { name: "Enter workspace" }).click();
  await expect(
    page.getByRole("heading", { name: "The bigger picture." }),
  ).toBeVisible();
}

test("public pages, navigation, pricing, search, and mobile layouts", async ({
  page,
}) => {
  const failures: string[] = [];
  page.on("pageerror", (error) => failures.push(error.message));
  for (const path of [
    "/",
    "/features",
    "/channels",
    "/pricing",
    "/free-trial",
    "/support",
    "/blog",
  ]) {
    const result = await page.goto(path);
    expect(result?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
    ).toBe(`https://flash4kiptv.it.com${path === "/" ? "" : path}`);
  }
  await page
    .getByRole("textbox", { name: "Search stories" })
    .fill("no-such-story-zz");
  await expect(
    page.getByRole("heading", { name: "No stories found." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Show all stories" }).click();
  await expect(page.locator(".journal-card")).toHaveCount(30);
  await page.goto("/pricing");
  await page.getByRole("button", { name: "2 screens", exact: true }).click();
  await expect(page.locator(".site-plan-price strong").first()).toHaveText(
    "$55",
  );
  await expect(page.locator(".site-plan-button").first()).toHaveAttribute(
    "href",
    /2%20devices/,
  );
  await page.goto("/channels");
  await page
    .getByRole("textbox", { name: "Search channel categories" })
    .fill("not-a-category");
  await expect(
    page.getByRole("heading", { name: "No categories found." }),
  ).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [
    "/",
    "/features",
    "/channels",
    "/pricing",
    "/free-trial",
    "/support",
    "/blog",
    "/blog/setup-iptv-on-smart-tv",
  ]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Plans", exact: true })
    .click();
  await expect(page).toHaveURL(/\/pricing$/);
  expect(failures).toEqual([]);
});

test("protected publishing, metadata, conflicts, archival, and issue management", async ({
  page,
  request,
  browser,
}) => {
  test.skip(
    !password || !isLocalDatabase,
    "Requires test-only credentials and a dedicated local Postgres database.",
  );
  const sql = postgres(database!, { max: 1, prepare: false });
  const slug = `integration-story-${randomUUID()}`;
  let id = "";
  try {
    expect((await request.get("/api/admin/posts")).status()).toBe(401);
    expect(
      (
        await request.post("/api/admin/login", {
          data: { password },
          headers: { origin: "https://external.example" },
        })
      ).status(),
    ).toBe(403);
    await login(page);
    await page.getByRole("link", { name: "New article", exact: true }).click();
    await page
      .getByRole("textbox", { name: "Article title", exact: true })
      .fill("A test story worth sharing");
    await page.getByRole("textbox", { name: "Article URL slug" }).fill(slug);
    await page
      .getByRole("textbox", { name: "Article content" })
      .fill(
        "## A clearer perspective\n\nThis integration article verifies that saved content is visible without hardcoded source changes.\n\n- Practical details\n- A better experience",
      );
    await page
      .getByLabel("Excerpt", { exact: true })
      .fill(
        "Practical guidance from a browser integration test of the Flash 4K editorial workflow.",
      );
    await page
      .getByLabel("SEO title", { exact: true })
      .fill("A saved SEO title from the editor");
    await page
      .getByLabel("Meta description", { exact: true })
      .fill(
        "A saved search description from the editor, ready for publication.",
      );
    await page.getByRole("button", { name: "Preview", exact: true }).click();
    await expect(page.locator(".admin-editor-preview h2")).toHaveText(
      "A clearer perspective",
    );
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await expect(page).toHaveURL(/\/admin\/posts\/[a-f0-9-]{36}/);
    id = page.url().split("/").at(-1)!.split("?")[0];
    expect((await request.get(`/blog/${slug}`)).status()).toBe(404);
    await page
      .getByRole("button", { name: "Publish article", exact: true })
      .click();
    await expect(page.getByRole("status")).toContainText(
      "Your article is live",
    );
    const publicPage = await browser.newPage();
    await publicPage.goto(`/blog/${slug}`);
    await expect(publicPage.locator("h1")).toHaveText(
      "A test story worth sharing",
    );
    await expect(publicPage).toHaveTitle("A saved SEO title from the editor");
    await expect(
      publicPage.locator('meta[name="description"]'),
    ).toHaveAttribute(
      "content",
      "A saved search description from the editor, ready for publication.",
    );
    const schemas = await publicPage
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    expect(JSON.parse(schemas!)[0]["@type"]).toBe("BlogPosting");
    expect(await (await request.get("/sitemap.xml")).text()).toContain(slug);
    await page.getByLabel("Status", { exact: true }).selectOption("draft");
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await expect(
      page.getByRole("alertdialog", { name: "Confirm publication change" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Confirm", exact: true }).click();
    await expect(page.getByRole("status")).toContainText("Draft saved");
    expect((await request.get(`/blog/${slug}`)).status()).toBe(404);
    await page
      .getByRole("button", { name: "Publish article", exact: true })
      .click();
    await expect(page.getByRole("status")).toContainText(
      "Your article is live",
    );
    const current = await (
      await page.request.get(`/api/admin/posts/${id}`)
    ).json();
    const saved = await page.request.put(`/api/admin/posts/${id}`, {
      headers: { origin },
      data: { ...current, title: "An updated integration story" },
    });
    expect(saved.status()).toBe(200);
    expect(
      (
        await page.request.put(`/api/admin/posts/${id}`, {
          headers: { origin },
          data: current,
        })
      ).status(),
    ).toBe(409);
    expect(
      (
        await page.request.post("/api/admin/posts", {
          headers: { origin },
          data: current,
        })
      ).status(),
    ).toBe(409);
    expect(
      (
        await page.request.put(`/api/admin/posts/${id}`, {
          headers: { origin: "https://external.example" },
          data: current,
        })
      ).status(),
    ).toBe(403);
    await page.reload();
    await page.getByLabel("Status", { exact: true }).selectOption("archived");
    await page
      .getByRole("button", { name: "Save archive", exact: true })
      .click();
    await page.getByRole("button", { name: "Confirm", exact: true }).click();
    await expect(page.getByRole("status")).toContainText("Article archived");
    expect((await request.get(`/blog/${slug}`)).status()).toBe(404);
    expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
      slug,
    );
    await publicPage.close();

    const session = randomUUID();
    const event = {
      type: "pageview",
      path: `/test-traffic-${slug}?private=secret`,
      session,
      referrer: "https://search.example/private?query=hidden",
      device: "Mobile",
    };
    expect(
      (
        await request.post("/api/events", { headers: { origin }, data: event })
      ).status(),
    ).toBe(204);
    const records = await sql`SELECT * FROM events WHERE session = ${session}`;
    expect(records).toHaveLength(1);
    expect(records[0].path).not.toContain("private");
    expect(records[0].referrer).toBe("search.example");
    await request.post("/api/events", {
      headers: { origin, dnt: "1" },
      data: event,
    });
    expect(
      await sql`SELECT * FROM events WHERE session = ${session}`,
    ).toHaveLength(1);
    await page.request.post("/api/events", {
      headers: { origin },
      data: event,
    });
    expect(
      await sql`SELECT * FROM events WHERE session = ${session}`,
    ).toHaveLength(1);
    const analytics = await (
      await page.request.get("/api/admin/analytics?days=7")
    ).json();
    expect(analytics.days).toBe(7);
    expect(analytics.daily).toHaveLength(7);
    expect(analytics.views).toBeGreaterThan(0);
    expect(analytics.referrers).toContainEqual({
      name: "search.example",
      count: 1,
    });
    const report = {
      ...event,
      type: "error",
      message: `Integration failure ${slug}`,
      source: "browser",
    };
    await request.post("/api/events", { headers: { origin }, data: report });
    await request.post("/api/events", { headers: { origin }, data: report });
    await page.goto("/admin/issues");
    const issue = page
      .locator(".admin-issue")
      .filter({ hasText: report.message });
    await expect(issue).toContainText("2 occurrences");
    await issue.getByRole("button", { name: "Resolve", exact: true }).click();
    await expect(issue).toHaveCount(0);
    await request.post("/api/events", { headers: { origin }, data: report });
    await page.reload();
    await expect(
      page.locator(".admin-issue").filter({ hasText: report.message }),
    ).toContainText("3 occurrences");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/admin");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .click();
    await page
      .getByRole("navigation", { name: "Admin navigation" })
      .getByRole("link", { name: "Journal" })
      .click();
    await expect(
      page.getByRole("heading", { name: "Stories worth sharing." }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.getByRole("button", { name: /Administrator/ }).click();
    await expect(page).toHaveURL(/\/admin\/login$/);
    expect((await page.request.get("/api/admin/posts")).status()).toBe(401);
  } finally {
    await sql`DELETE FROM posts WHERE slug = ${slug}`;
    await sql`DELETE FROM events WHERE path LIKE ${`%${slug}%`}`;
    await sql`DELETE FROM issues WHERE path LIKE ${`%${slug}%`} OR message LIKE ${`%${slug}%`}`;
    await sql.end();
  }
});
