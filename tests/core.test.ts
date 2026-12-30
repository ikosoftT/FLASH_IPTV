import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  authConfigured,
  checkPassword,
  createSession,
  validSession,
  sameOrigin,
} from "../lib/server/auth";
import { postInput, eventInput } from "../lib/server/validation";
import { safeMessage } from "../lib/server/analytics";
import { jsonLd } from "../lib/seo";
import { slugify } from "../lib/content";
import seed from "../content/blog-seed.json";

const original = {
  password: process.env.ADMIN_PASSWORD,
  secret: process.env.ADMIN_SESSION_SECRET,
};
beforeEach(() => {
  process.env.ADMIN_PASSWORD = "local-unit-test-password-long";
  process.env.ADMIN_SESSION_SECRET =
    "local-unit-test-session-secret-long-enough";
});
afterEach(() => {
  if (original.password === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = original.password;
  if (original.secret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = original.secret;
});

test("admin sessions validate, reject modification, expire, and invalidate after credential rotation", () => {
  assert.equal(authConfigured(), true);
  assert.equal(checkPassword("incorrect"), false);
  assert.equal(checkPassword(process.env.ADMIN_PASSWORD!), true);
  const token = createSession();
  assert.equal(validSession(token), true);
  assert.equal(
    validSession(token.slice(0, -1) + (token.endsWith("a") ? "b" : "a")),
    false,
  );
  assert.equal(validSession(`1.${token.split(".").slice(1).join(".")}`), false);
  assert.equal(validSession("malformed"), false);
  process.env.ADMIN_PASSWORD = "rotated-local-test-password";
  assert.equal(validSession(token), false);
  delete process.env.ADMIN_SESSION_SECRET;
  assert.equal(validSession(token), false);
});

test("mutations require an exact request origin", () => {
  assert.equal(
    sameOrigin(
      new Request("https://brand.example/api/admin", {
        headers: { origin: "https://brand.example" },
      }),
    ),
    true,
  );
  assert.equal(
    sameOrigin(
      new Request("https://brand.example/api/admin", {
        headers: { origin: "https://external.example" },
      }),
    ),
    false,
  );
  assert.equal(
    sameOrigin(
      new Request("http://localhost:3000/api/admin", {
        headers: {
          origin: "https://brand.example",
          host: "brand.example",
          "x-forwarded-proto": "https",
        },
      }),
    ),
    true,
  );
  assert.equal(
    sameOrigin(new Request("https://brand.example/api/admin")),
    false,
  );
});

test("article validation protects URLs, content limits, image hosts, and publication alt text", () => {
  const post = { ...seed[0] };
  assert.equal(postInput.safeParse(post).success, true);
  assert.equal(
    postInput.safeParse({ ...post, slug: "../invalid" }).success,
    false,
  );
  assert.equal(
    postInput.safeParse({ ...post, coverImage: "http://127.0.0.1/private" })
      .success,
    false,
  );
  assert.equal(
    postInput.safeParse({
      ...post,
      coverImage: "https://unapproved.example/image.png",
    }).success,
    false,
  );
  assert.equal(postInput.safeParse({ ...post, coverAlt: "" }).success, false);
  assert.equal(
    postInput.safeParse({ ...post, status: "draft", coverAlt: "" }).success,
    true,
  );
  assert.equal(
    postInput.safeParse({ ...post, content: "short" }).success,
    false,
  );
});

test("telemetry strips query strings and validates sessions", () => {
  const event = {
    type: "pageview",
    path: "/pricing?token=private#detail",
    session: "a26b798a-e0c6-4d5e-b5f6-2ee293574395",
  };
  assert.equal(eventInput.parse(event).path, "/pricing");
  assert.equal(
    eventInput.safeParse({ ...event, session: "somebody@example.com" }).success,
    false,
  );
  assert.equal(
    eventInput.safeParse({ ...event, path: "//external.example" }).success,
    false,
  );
  assert.equal(
    safeMessage(
      "Fetch https://example.com/?token=secret email@example.com password=hello",
    ),
    "Fetch [URL] [email] password=[redacted]",
  );
});

test("structured data cannot close its script element", () => {
  const value = { title: "Hello </script><script>alert(1)</script>" };
  const serialized = jsonLd(value);
  assert.equal(serialized.includes("</script>"), false);
  assert.deepEqual(JSON.parse(serialized), value);
  assert.equal(slugify("A Better Éxperience!"), "a-better-experience");
});

test("all migrated article URLs are unique and valid", () => {
  assert.equal(seed.length, 30);
  assert.equal(new Set(seed.map((post) => post.slug)).size, 30);
  for (const post of seed) {
    assert.equal(postInput.safeParse(post).success, true, post.slug);
    assert.equal(
      post.content.includes("Current article audit"),
      false,
      post.slug,
    );
  }
});
