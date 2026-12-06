# Lingulo website tutorial

Archived static one-page site (HTML, CSS, jQuery 1.12.4 + SlidesJS + Lightbox2) built from the Lingulo HTML5 tutorial. npm is only for tooling. There is no build step.

## Commands

- Install: `npm.cmd install`
- Run: `python -m http.server 8000` in the repo root, then http://localhost:8000/ (never open the user's browser)
- Test: `npm.cmd test` (node:test, `tests/site.test.js`)
- Lint: `npm.cmd run lint` (html-validate, stylelint, ESLint, Prettier --check)
- Format: `npm.cmd run format`
- External URLs: `npm.cmd run check:external` (network; verifies the jQuery SRI hash)

## Architecture

- `index.html` is the whole site. Scripts load at the end of `<body>` in this order: jQuery (CDN, SRI), Modernizr, PrefixFree, SlidesJS, Lightbox2, `js/main.js`.
- `js/main.js` sets up the `#slides` slider. Lightbox2 initialises itself and opens on `a[rel^=lightbox]`.
- `css/style.css` holds all site styles (sections: global, header, slideshow, spacer, box content, four columns, text columns, footer, copyright, media queries). `css/lightbox.css` loads its images from `../images/`.
- `scripts/site-refs.js` extracts `src`/`href`/`url()` references. The tests and `scripts/check-external.js` both use it.

## Conventions

- Prettier defaults (2 spaces, LF, self-closing void tags, lowercase doctype). html-validate is configured to match.
- IDs use the tutorial's snake_case names (`#four_columns`, `#slider_content1`), so `selector-id-pattern` is off.
- Vendored files (`css/reset.css`, `css/lightbox.css`, `js/lightbox.js`, `js/*.min.js`, `js/modernizr-custom.js`) are excluded from lint and format. Don't edit them.
- Use forward slashes in asset paths. Every image in `img/`/`images/` must be referenced, or the test fails.

## Rules

- Keep the look and the text identical. Cleanups must not change the rendered page.
- Pin external assets to a version over https with an SRI hash.
- The images in `img/` come from the tutorial: don't present them as the user's own work.
- Default branch is `master`. Commit on it and push. No force-push.
