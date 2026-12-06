# Lingulo website tutorial

A static, responsive one-page HTML5/CSS site built in 2016 by following the Lingulo "HTML5 responsive website tutorial".

## Status

Archived learning project. It renders as it did in 2016; in 2026 the dead links and invalid HTML were fixed and lint, tests and CI were added. No new features are planned.

## Quick start

```powershell
npm.cmd install          # only needed for lint/tests
python -m http.server 8000
```

Then open http://localhost:8000/. Opening `index.html` straight from disk also works (PrefixFree skips its work over `file://`, which modern browsers don't need anyway).

## Usage

One page (`index.html`) with:

- a SlidesJS image slider (900x500, no navigation/autoplay), configured in `js/main.js`;
- a four-image gallery that opens in Lightbox2 when clicked;
- CSS hover animations on the rocket and clock icons;
- breakpoints at 1215px, 915px, 765px and 500px in `css/style.css`.

The nav, buttons and footer links are placeholders (`javascript:void(0)`), and the search form does nothing.

## Project structure

```
index.html          the page
css/style.css       site styles (own code)
css/reset.css       Eric Meyer reset 2.0 (vendored)
css/lightbox.css    Lightbox2 styles (vendored)
js/main.js          slider setup (own code)
js/*.min.js, js/lightbox.js, js/modernizr-custom.js   vendored libraries
img/                tutorial images and icons
images/             Lightbox2 UI images (close, loading, prev, next)
scripts/            reference parser + external URL checker
tests/site.test.js  node:test checks for the page's references
```

## Development

```powershell
npm.cmd run lint            # html-validate + stylelint + ESLint + Prettier --check
npm.cmd test                # node --test
npm.cmd run check:external  # fetches CDN/font URLs and checks the jQuery SRI hash
npm.cmd run format          # Prettier --write
```

Tests check that every local `src`/`href`/`url()` points to an existing file, that local paths use forward slashes, that external assets are https, version-pinned and (for scripts) carry an SRI hash, and that every image in `img/` and `images/` is used. Lint and format cover only the project's own files; vendored libraries are ignored. CI (`.github/workflows/ci.yml`) runs install, lint, test and the external URL check on pushes and PRs to `main`. Node version: `.nvmrc` (26).

## Notes

- Credit: layout, text and images follow the tutorial on [Lingulo](https://www.lingulo.com). The images in `img/` came with the tutorial, not from this repo's author, and are not covered by the MIT license.
- Vendored libraries keep their own licenses: SlidesJS 3.0.4 (Apache-2.0), Lightbox2 2.8 and its images (MIT, Lokesh Dhakar), Modernizr 3.1.0 custom build (MIT), PrefixFree 1.0.7 (MIT, Lea Verou), Eric Meyer reset 2.0 (public domain). jQuery 1.12.4 loads from code.jquery.com.
- The MIT `LICENSE` covers this repo's own code: `js/main.js`, the tooling, tests and configuration.
- What was broken in the 2016 version, and the fix:
  - jQuery came from `http://code.jquery.com/jquery-latest.min.js` (unpinned, frozen at 1.11.1, blocked as mixed content over https). It now loads jQuery 1.12.4 over https with SRI.
  - `respond.min.js` was referenced with a Windows backslash path but never committed. The tag was removed (it only polyfilled media queries for IE8).
  - The Lightbox2 images (close, loading, prev, next) were missing. They were added to `images/` from the Lightbox2 npm package.
  - Two CSS backgrounds never loaded: the gallery zoom overlay (`url(img\zoom.png)`, and `zoom.png` was actually a copy of a cat icon) and the footer list bullet (`url("img/bebo.png")`, resolved against `css/`). Both were removed, so the page looks the same as before. The real zoom icon is `img/zoom2.png` in the git history if you want to restore the overlay.
  - The "Mehr lesen" buttons linked to a missing `some_page.html`. They are now placeholders like the other links.
  - The HTML had no `<html>` start tag and a malformed font `<link>`. Duplicate `(1)` image copies, `Thumbs.db` and an unused reset file were deleted.
