// Generates the full sitemap set from live course + blog data with fresh lastmod.
// Runs before the Vite build (Node 22 strips TS types natively).
//
// Emits, into public/:
//   - sitemap.xml          : master url-set of every crawlable PAGE (used by
//                            verify-prerender.mjs to guarantee a static page
//                            exists for each URL). No image entries here.
//   - blog-sitemap.xml     : all 600 blog post URLs (+ image:image per post)
//   - category-sitemap.xml : the blog index + 12 category URLs
//   - image-sitemap.xml    : every blog cover image URL
//   - sitemap-index.xml    : index referencing the sub-sitemaps
// Also writes 12 on-brand category cover SVGs to public/blog-assets/ so the
// image sitemap (and Open Graph tags) point at real, servable assets.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { courses } = await import(pathToFileURL(path.join(__dirname, "../src/data/courses.ts")).href);
const { loadBlogModule } = await import(pathToFileURL(path.join(__dirname, "_bundle-blog.mjs")).href);
const blog = await loadBlogModule();
const { blogPosts, categories } = blog;
const { locationLandings } = await import(pathToFileURL(path.join(__dirname, "../src/data/locations.ts")).href);
const { comparisons } = await import(pathToFileURL(path.join(__dirname, "../src/data/comparisons.ts")).href);
const { legalDocs } = await import(pathToFileURL(path.join(__dirname, "../src/data/legal.ts")).href);

const BASE = "https://glorytecks.com";
const today = new Date().toISOString().slice(0, 10);
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// 1. Category cover SVGs (real assets for image-sitemap + OG)
const assetsDir = path.join(__dirname, "../public/blog-assets");
mkdirSync(assetsDir, { recursive: true });

function categoryCoverSvg(cat) {
  const [h] = cat.color.split(" ");
  const hue = parseInt(h, 10) || 145;
  const h2 = (hue + 28) % 360;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(cat.name)}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 70% 12%)"/>
      <stop offset="1" stop-color="hsl(${h2} 80% 6%)"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.8" cy="0.2" r="0.9">
      <stop offset="0" stop-color="hsl(${hue} 85% 55% / 0.35)"/>
      <stop offset="1" stop-color="hsl(${hue} 85% 55% / 0)"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <circle cx="980" cy="120" r="220" fill="hsl(${hue} 85% 55% / 0.12)"/>
  <circle cx="160" cy="540" r="160" fill="hsl(${h2} 85% 55% / 0.10)"/>
  <text x="80" y="300" font-family="Inter,system-ui,sans-serif" font-size="30" letter-spacing="6" fill="hsl(${hue} 85% 65%)">GLORYTECKS · HYDERABAD</text>
  <text x="80" y="380" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="76" fill="#f4fbf7">${esc(cat.name)}</text>
  <text x="80" y="440" font-family="Inter,system-ui,sans-serif" font-size="30" fill="#9fb4ab">Guides · Tutorials · Interview Prep</text>
</svg>
`;
}

for (const cat of categories) {
  writeFileSync(path.join(assetsDir, `${cat.slug}-cover.svg`), categoryCoverSvg(cat));
}

// 2. URL collections
const staticPages = [
  { loc: "/", pr: "1.0", freq: "weekly" },
  { loc: "/courses", pr: "0.9", freq: "weekly" },
  { loc: "/training-in-hyderabad", pr: "0.9", freq: "monthly" },
  { loc: "/placements", pr: "0.8", freq: "monthly" },
  { loc: "/about", pr: "0.7", freq: "monthly" },
  { loc: "/contact", pr: "0.7", freq: "monthly" },
  { loc: "/blog", pr: "0.8", freq: "daily" },
  { loc: "/compare", pr: "0.7", freq: "weekly" },
  { loc: "/resources", pr: "0.6", freq: "monthly" },
];

const courseUrls = courses.map((c) => ({ loc: `/courses/${c.slug}`, pr: "0.9", freq: "weekly", lastmod: today }));
const locationUrls = locationLandings.map((l) => ({ loc: `/${l.slug}`, pr: "0.85", freq: "weekly", lastmod: today }));
const comparisonUrls = comparisons.map((c) => ({ loc: `/compare/${c.slug}`, pr: "0.7", freq: "monthly", lastmod: today }));
const categoryUrls = categories.map((c) => ({ loc: `/blog/category/${c.slug}`, pr: "0.7", freq: "weekly", lastmod: today }));
const legalUrls = legalDocs.map((d) => ({ loc: `/${d.slug}`, pr: "0.3", freq: "yearly", lastmod: d.updated || today }));
const blogUrls = blogPosts.map((p) => ({
  loc: `/blog/${p.slug}`,
  pr: "0.6",
  freq: "monthly",
  lastmod: p.updated || p.date || today,
  image: `${BASE}/blog-assets/${p.categorySlug}-cover.svg`,
  title: p.title,
}));

// 2b. Lightweight blog highlights for EAGER consumers (Footer, Home).
// The full 600-post `topics` array (~485 KB) must never be pulled into the
// initial JS chunk. Footer/Home only render the first few posts, so we emit a
// tiny, typed module with just the fields they display. Lazy pages (Blog,
// BlogPost) keep importing the full `@/data/blog`.
const highlightFields = (p) => ({
  slug: p.slug,
  title: p.title,
  category: p.category,
  categorySlug: p.categorySlug,
  excerpt: p.excerpt,
  readTime: p.readTime,
  date: p.updated || p.date,
});
const highlights = blogPosts.slice(0, 6).map(highlightFields);
const highlightsTs =
  `// AUTO-GENERATED by scripts/generate-sitemap.mjs — do not edit by hand.\n` +
  `// Tiny subset of blog metadata for eager components (Footer, Home) so the\n` +
  `// full 600-post dataset stays out of the initial JS bundle.\n` +
  `export type BlogHighlight = {\n` +
  `  slug: string;\n  title: string;\n  category: string;\n  categorySlug: string;\n  excerpt: string;\n  readTime: string;\n  date: string;\n};\n\n` +
  `export const blogHighlights: BlogHighlight[] = ${JSON.stringify(highlights, null, 2)};\n`;
writeFileSync(path.join(__dirname, "../src/data/blog/highlights.generated.ts"), highlightsTs);

// 3. Master sitemap (pages only - drives verify-prerender)
const masterUrls = [
  ...staticPages.map((p) => ({ ...p, lastmod: today })),
  ...courseUrls,
  ...locationUrls,
  ...comparisonUrls,
  ...categoryUrls,
  ...legalUrls,
  ...blogUrls.map(({ loc, pr, freq, lastmod }) => ({ loc, pr, freq, lastmod })),
];

const urlNode = (u) =>
  `  <url>\n    <loc>${BASE}${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.pr}</priority>\n  </url>`;

const urlset = (urls) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(urlNode).join("\n")}\n</urlset>\n`;

writeFileSync(path.join(__dirname, "../public/sitemap.xml"), urlset(masterUrls));

// 4. Blog sitemap (with image extension)
const blogXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  blogUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${BASE}${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.pr}</priority>\n    <image:image>\n      <image:loc>${u.image}</image:loc>\n      <image:title>${esc(u.title)}</image:title>\n    </image:image>\n  </url>`,
    )
    .join("\n") +
  `\n</urlset>\n`;
writeFileSync(path.join(__dirname, "../public/blog-sitemap.xml"), blogXml);

// 5. Category sitemap
writeFileSync(
  path.join(__dirname, "../public/category-sitemap.xml"),
  urlset([{ loc: "/blog", pr: "0.8", freq: "daily", lastmod: today }, ...categoryUrls]),
);

// 6. Image sitemap (category covers, one entry per post URL)
const imageXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  blogUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${BASE}${u.loc}</loc>\n    <image:image>\n      <image:loc>${u.image}</image:loc>\n      <image:title>${esc(u.title)}</image:title>\n    </image:image>\n  </url>`,
    )
    .join("\n") +
  `\n</urlset>\n`;
writeFileSync(path.join(__dirname, "../public/image-sitemap.xml"), imageXml);

// 7. Sitemap index
const indexXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ["sitemap.xml", "blog-sitemap.xml", "category-sitemap.xml", "image-sitemap.xml"]
    .map((f) => `  <sitemap>\n    <loc>${BASE}/${f}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`)
    .join("\n") +
  `\n</sitemapindex>\n`;
writeFileSync(path.join(__dirname, "../public/sitemap-index.xml"), indexXml);

console.log(
  `[sitemap] master=${masterUrls.length} urls | blog=${blogUrls.length} | categories=${categoryUrls.length} | covers=${categories.length} svg | + image-sitemap + sitemap-index`,
);
