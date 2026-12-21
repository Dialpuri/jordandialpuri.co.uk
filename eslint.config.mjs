import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    rules: {
      // Links between pages are plain <a> elements on purpose: every page is
      // a full page load, as on the original static site, and Umami counts
      // each one as a page view.
      "@next/next/no-html-link-for-pages": "off",
      // Images are small static files served as they are (no next/image).
      "@next/next/no-img-element": "off",
      // Written for pages/_document.js; the fonts are in the root layout,
      // so they already load on every page.
      "@next/next/no-page-custom-font": "off",
      // The copy uses plain apostrophes, which render correctly in JSX text.
      "react/no-unescaped-entities": "off",
    },
  },
  globalIgnores([".next/**", "dist/**", "next-env.d.ts"]),
]);
