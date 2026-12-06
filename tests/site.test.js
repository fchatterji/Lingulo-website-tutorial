import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import {
  root,
  externalHtmlRefs,
  localCssRefs,
  localHtmlRefs,
} from "../scripts/site-refs.js";

test("every local src/href in index.html points to an existing file", () => {
  const missing = localHtmlRefs()
    .map((r) => r.url)
    .filter((url) => !existsSync(path.join(root, url)));
  assert.deepEqual(missing, []);
});

test("every url() in the stylesheets points to an existing file", () => {
  const missing = localCssRefs()
    .filter((r) => !existsSync(path.join(root, path.dirname(r.file), r.url)))
    .map((r) => `${r.file}: ${r.url}`);
  assert.deepEqual(missing, []);
});

test("local paths use forward slashes", () => {
  const bad = [...localHtmlRefs(), ...localCssRefs()].filter((r) =>
    r.url.includes("\\"),
  );
  assert.deepEqual(bad, []);
});

test("external assets load over https from pinned versions", () => {
  for (const ref of externalHtmlRefs()) {
    assert.match(ref.url, /^https:\/\//, `${ref.url} must use https`);
    assert.doesNotMatch(ref.url, /latest/, `${ref.url} must pin a version`);
  }
});

test("external scripts carry a Subresource Integrity hash", () => {
  for (const ref of externalHtmlRefs().filter((r) => r.tag === "script")) {
    assert.match(
      ref.tagText,
      /integrity="sha(256|384|512)-/,
      `${ref.url} needs integrity`,
    );
  }
});

test("every image in img/ and images/ is used", () => {
  const used = new Set([
    ...localHtmlRefs().map((r) => path.normalize(r.url)),
    ...localCssRefs().map((r) =>
      path.normalize(path.join(path.dirname(r.file), r.url)),
    ),
  ]);
  const unused = ["img", "images"]
    .flatMap((dir) =>
      readdirSync(path.join(root, dir)).map((f) => path.join(dir, f)),
    )
    .filter((f) => !used.has(path.normalize(f)));
  assert.deepEqual(unused, []);
});
