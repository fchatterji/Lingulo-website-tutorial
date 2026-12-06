// Fetches every external URL in index.html. Stylesheets and scripts must load
// (and match their SRI hash); plain links only warn, since they are not needed
// for the page to render.
import { createHash } from "node:crypto";
import { externalHtmlRefs } from "./site-refs.js";

let failed = false;

for (const ref of externalHtmlRefs()) {
  const isAsset = ref.tag === "script" || ref.tag === "link";
  let problem = null;
  try {
    const res = await fetch(ref.url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      problem = `HTTP ${res.status}`;
    } else {
      const body = Buffer.from(await res.arrayBuffer());
      const sri = ref.tagText.match(/integrity="(sha\d+)-([^"]+)"/);
      if (sri) {
        const actual = createHash(sri[1]).update(body).digest("base64");
        if (actual !== sri[2])
          problem = `SRI mismatch (got ${sri[1]}-${actual})`;
      }
    }
  } catch (err) {
    problem = err.message;
  }

  if (!problem) {
    console.log(`ok    ${ref.url}`);
  } else if (isAsset) {
    failed = true;
    console.error(`FAIL  ${ref.url}: ${problem}`);
  } else {
    console.warn(`warn  ${ref.url}: ${problem}`);
  }
}

process.exitCode = failed ? 1 : 0;
