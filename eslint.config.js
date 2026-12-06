import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/",
      "js/jquery.slides.min.js",
      "js/lightbox.js",
      "js/modernizr-custom.js",
      "js/prefixfree.min.js",
    ],
  },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: { ...globals.browser, ...globals.jquery },
    },
  },
  {
    files: ["*.js", "scripts/**/*.js", "tests/**/*.js"],
    languageOptions: {
      sourceType: "module",
      globals: globals.node,
    },
  },
];
