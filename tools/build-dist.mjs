// Build a deployable dist/ from the static site.
// Copies the pages and assets the new site uses, and inlines the CSS @imports
// (tokens.css, base.css) into one stylesheet so the browser makes one request.
import { cpSync, rmSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const items = [
  // pages
  "index.html", "privacy.html", "support.html",
  "reading-resolution-2027", "calibre-ebook-reader", "self-hosted-ebook-reader",
  "epub-reader", "audiobook-reader", "goodreads-storygraph-import",
  // assets
  "js", "fonts", "img", "media",
  // search and sharing
  "robots.txt", "sitemap.xml", "llms.txt", "site.webmanifest",
  // custom domain: gh-pages replaces the whole branch, so CNAME must ship with every deploy
  "CNAME",
];
for (const item of items) {
  cpSync(join(root, item), join(dist, item), { recursive: true });
}

// One stylesheet: replace each @import with the file it names.
mkdirSync(join(dist, "css"), { recursive: true });
const cssDir = join(root, "css");
const css = readFileSync(join(cssDir, "site.css"), "utf8").replace(
  /@import url\("\.\/([^"]+)"\);/g,
  (_, file) => readFileSync(join(cssDir, file), "utf8"),
);
writeFileSync(join(dist, "css", "site.css"), css);

// GitHub Pages: skip Jekyll processing
writeFileSync(join(dist, ".nojekyll"), "");

console.log("dist/ ready:", items.join(", "), "+ css/site.css (imports inlined)");
