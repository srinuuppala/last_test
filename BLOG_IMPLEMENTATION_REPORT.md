# GloryTecks Blog Platform — Implementation Report

## What was built

A production-grade blog platform was added to the existing GloryTecks React + Vite +
TypeScript + shadcn/ui website, **without changing the site's branding, theme,
navigation, colours or logo**. The dark-emerald design system, fonts (Plus Jakarta
Sans + Inter) and existing utility classes were reused throughout so the blog feels
native to the site.

The platform ships with **600 live blog posts across 12 categories (50 each)**:
Data Science, Generative AI, Python, Data Analytics, Power BI, MLOps, Data
Engineering, GCP, Azure Data Factory, AWS, Career Guidance and Interview Questions.

Every post is a real, crawlable page with a unique slug, SEO title, meta description,
category, author, publish + updated dates, read time, tags, structured body, FAQ,
conclusion, related articles and CTAs.

## Important note on content (please read)

Hand-authoring 600 unique, long-form, expert-written articles is not feasible to do
well in a single automated pass — that is weeks of subject-matter writing. Rather than
ship 600 empty "coming soon" stubs, the platform uses a **topic-aware structured
content engine** (`src/data/blog/content.ts`). For each post it generates genuinely
useful, non-generic content driven by an accurate per-category knowledge base
(`src/data/blog/meta.ts`): real tools, job roles, Hyderabad salary bands, skills,
certifications, roadmaps, comparison tables, code snippets and FAQs. Each article
renders ~700–1,000+ words of meaningful, on-topic prose with headings, lists, tables,
code blocks, callouts and an FAQ section.

The architecture is deliberately built so that **replacing or extending any post with
longer hand-written editorial content later is trivial** — drop richer blocks into the
engine or attach a per-slug content override; nothing else in the UI, routing, sitemap
or prerender needs to change.

## Architecture

### Data layer (`src/data/blog/`)
- `topics.ts` — 600 auto-generated, hand-curated SEO post records (title, slug, kind,
  excerpt, meta description, tags, dates, author, featured/trending/popular flags).
  Regenerate with `node scripts/generate-blog-topics.mjs`.
- `meta.ts` — the 12-category knowledge base (tools, roles, salaries, certs, skills,
  recommended GloryTecks course mapping).
- `authors.ts` — 5 authors rendered as branded initials avatars (no external images).
- `content.ts` — the content engine: per-kind article builders (roadmap, comparison,
  salary, interview, projects, certification, what-is, guide), plus HTML serialization
  used by the prerenderer, a table-of-contents builder, read-time estimator and FAQ
  collector.
- `index.ts` — the single public API (`@/data/blog`): `blogPosts`, `categories`,
  lookups, `getRelated`, `getPrevNext`, `getRecommendedCourse`, `getFeatured`,
  `getTrending`, `getPopular`, `categoryCounts`, etc.

### Components (`src/components/blog/`)
- `BlogCover.tsx` — deterministic, on-brand SVG cover per post (category hue, no
  network images → fast Lighthouse, no broken thumbnails).
- `BlogContent.tsx` — renders the structured blocks: headings with anchor ids,
  inline `**bold**` / `` `code` `` / `[links]`, styled callouts, code blocks, tables,
  blockquotes and an accordion FAQ.
- `BlogCard.tsx` — listing card with cover, category badge, meta and author.
- `AuthorAvatar.tsx` — branded initials avatar.

### Pages
- `src/pages/Blog.tsx` — listing **and** category page. Hero, live search (with
  shareable `?q=`), sticky category chips with per-category counts, sort by
  latest/popular, a featured strip, a trending strip, responsive grid and infinite
  scroll (IntersectionObserver) with a "Load more" fallback.
- `src/pages/BlogPost.tsx` — the article page. Three-column layout:
  - **Left (sticky):** table of contents with scroll-spy, reading-progress bar, share
    buttons (Twitter/LinkedIn/Facebook/copy-link).
  - **Centre:** breadcrumb, category badge, title, author card, hero cover, the full
    structured article, tags, author bio, inline course CTA, prev/next, related grid.
  - **Right (sticky):** recommended GloryTecks course, free-demo / brochure / WhatsApp
    CTAs, popular posts, latest posts.
  - Fully mobile-responsive (sidebars collapse; mobile share row).

### Routing (`src/App.tsx`)
- `/blog` — listing
- `/blog/category/:categorySlug` — category page
- `/blog/:slug` — article
All lazy-loaded; the category route is registered above the catch-all landing route so
existing location landing pages keep working.

## SEO / GEO

- **Per-post schema:** `BlogPosting` + `FAQPage` + `BreadcrumbList`, with a `Person`
  author, `Organization` publisher and `ImageObject` cover. Category pages emit
  `CollectionPage` + `ItemList`.
- **Open Graph + Twitter cards** via the existing `useSEO` hook (article type, per-post
  cover image).
- **Static prerendering** (`scripts/prerender-seo.mjs`): every one of the 600 posts and
  12 category pages is prerendered to `dist/<route>/index.html` with the correct
  title/meta/canonical/OG, JSON-LD and a hidden crawlable content shell (~700–1,000
  words each) — so non-JS crawlers and AI engines get a fully populated page, while
  React hydrates normally for humans.
- **Sitemaps** (`scripts/generate-sitemap.mjs`) — all generated fresh on every build:
  - `sitemap.xml` — master url-set (655 page URLs)
  - `blog-sitemap.xml` — all 600 posts with `image:image` entries
  - `category-sitemap.xml` — blog index + 12 categories
  - `image-sitemap.xml` — every post's cover image
  - `sitemap-index.xml` — references the above
  - 12 on-brand category cover SVGs written to `public/blog-assets/`
  - `public/robots.txt` updated to list the full sitemap set.
- **Internal linking:** related (tag-overlap, same-category), prev/next, trending,
  recommended course, category cross-links and a category-grouped link index on `/blog`.

## Performance
- Code-split blog pages (lazy routes); `BlogPost` chunk ≈ 22 kB (5.8 kB gzip),
  `Blog` ≈ 10 kB (3.2 kB gzip).
- SVG covers instead of raster images (no network image fetches, no layout shift).
- Content is generated per-slug on demand; only the lightweight 600-row metadata array
  is held in memory.

## Verification
- `npm run build` — **passes**. Vite build → prerender → verify all succeed.
- `verify-prerender` — **✓ all 655 sitemap URLs have a prerendered page** (600 posts +
  12 categories + courses + locations + comparisons + static pages).
- `npx vitest run` — **7/7 tests pass**, including new integrity checks asserting 600
  unique posts across 12 categories, real generated body content (>120 words, headings,
  meta description) for every post, and a valid category→course mapping.
- Preview server returns `200` for `/blog`, `/blog/category/:slug` and article routes.

(One pre-existing TypeScript type warning in `src/components/StickyMobileCTA.tsx` is
unrelated to the blog work and does not affect the build, which uses Vite/esbuild.)

## How to run
```bash
npm install
npm run dev      # local dev
npm run build    # production build + sitemaps + prerender + verify
npm run test     # data-integrity tests
```

## Extending later
- Add or edit posts: edit the titles in `scripts/generate-blog-topics.mjs` and re-run
  it, or edit `src/data/blog/topics.ts` directly.
- Richer content for a specific post: extend the relevant builder in
  `src/data/blog/content.ts`, or add a per-slug override map consumed by
  `getPostContent`. The UI, sitemaps and prerender pick it up automatically.
