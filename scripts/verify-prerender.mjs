// Post-build guard: ensures every URL in public/sitemap.xml has a matching
// prerendered HTML file in dist/. Fails the build (exit 1) on any mismatch,
// so a new route/data entry can't silently ship without its static page.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "../dist");
const sitemap = readFileSync(path.join(__dirname, "../public/sitemap.xml"), "utf8");

const BASE = "https://glorytecks.com";
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(BASE, "") || "/");

const missing = [];
for (const loc of locs) {
  const file = loc === "/" ? path.join(DIST, "index.html") : path.join(DIST, loc, "index.html");
  if (!existsSync(file)) missing.push(loc);
}

if (missing.length) {
  console.error(`\n[verify-prerender] ✗ ${missing.length} sitemap URL(s) have no prerendered page:`);
  missing.forEach((m) => console.error("   " + m));
  console.error("Add them to scripts/prerender-seo.mjs (or remove from the sitemap).\n");
  process.exit(1);
}

console.log(`[verify-prerender] ✓ all ${locs.length} sitemap URLs have a prerendered page`);
