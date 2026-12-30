import { test } from "node:test";
import assert from "node:assert/strict";
import { jsonLd } from "../lib/seo";
import { slugify } from "../lib/content";
import seed from "../content/blog-seed.json";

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
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(
      post.content.includes("Current article audit"),
      false,
      post.slug,
    );
  }
});
