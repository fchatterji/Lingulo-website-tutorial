import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

export const read = (relPath) => readFileSync(path.join(root, relPath), "utf8");

const isLocal = (ref) => !/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(ref);

/** All src/href values in index.html, with the tag they appear on. */
export function htmlRefs() {
  const html = read("index.html");
  const refs = [];
  for (const tag of html.matchAll(/<(\w+)\b[^>]*>/g)) {
    for (const attr of tag[0].matchAll(/\b(src|href)="([^"]*)"/g)) {
      refs.push({
        tag: tag[1].toLowerCase(),
        attr: attr[1],
        url: attr[2],
        tagText: tag[0],
      });
    }
  }
  return refs;
}

/** url(...) references in the site's stylesheets, resolved relative to each stylesheet. */
export function cssRefs() {
  const refs = [];
  for (const file of readdirSync(path.join(root, "css"))) {
    const css = read(`css/${file}`);
    for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
      refs.push({ file: `css/${file}`, url: m[1] });
    }
  }
  return refs;
}

export const localHtmlRefs = () => htmlRefs().filter((r) => isLocal(r.url));
export const localCssRefs = () => cssRefs().filter((r) => isLocal(r.url));
export const externalHtmlRefs = () =>
  htmlRefs().filter((r) => /^https?:/i.test(r.url));
