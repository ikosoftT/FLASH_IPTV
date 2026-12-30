import { test, expect } from "@playwright/test";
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
