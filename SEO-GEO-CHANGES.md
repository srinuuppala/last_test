# GloryTecks — SEO / GEO / Performance Changes Applied

This build adds search + AI-search optimization without changing the existing
UI design, layout, colours, navigation, page structure or functionality.

## Build pipeline (new)
- `npm run build` now: generates the sitemap → runs Vite build → prerenders
  static SEO/GEO HTML for every route. Deploy as usual (Vercel runs `npm run build`).
- `scripts/generate-sitemap.mjs` — sitemap.xml generated from live course/blog data with fresh dates.
- `scripts/prerender-seo.mjs` — writes real, crawlable HTML per route (head + schema + content)
  into `dist/<route>/index.html`. The SPA still hydrates normally for users.

## What this fixes (the big one)
Previously the site was 100% client-side rendered: AI crawlers (GPTBot, ClaudeBot,
PerplexityBot, Gemini, Google AI) and pre-render Google saw an empty page on every
route except the homepage. Now every page (home, 9 courses, 6 blog posts, courses
list, blog list, about, contact, placements, training-in-hyderabad) ships a unique
title, description, canonical, Open Graph data, JSON-LD schema and ~1,000–2,000
words of real content in the raw HTML.

## Schema
- Real `logo.png` (not favicon) in Organization schema; added `knowsAbout` + `contactPoint`.
- Removed self-serving / duplicated `aggregateRating` from Organization, LocalBusiness
  and Course schema (this was a Google manual-action risk). Re-add only with real,
  on-page reviews using `Review` items.
- LocalBusiness upgraded to `["LocalBusiness","EducationalOrganization"]` + `hasMap`.
- Course schema: added `about` entity; per-route Course + FAQPage + Breadcrumb in prerender.
- Blog posts: BlogPosting + Breadcrumb schema in prerender.

## Content / on-page
- Visible FAQ section added to the homepage (matches existing FAQ schema, JS-free `<details>`).
- Visible FAQ accordion + "Related Courses" internal links added to every course page.
- All 6 blog posts now have full article bodies (4 were previously empty).
- Trimmed the keyword-stuffed meta keywords tag to a focused set.
- robots.txt: added Gemini, GoogleOther, Applebot, Amazonbot, Bytespider, Perplexity-User, cohere-ai.

## Performance / Core Web Vitals
- Recompressed/resized oversized images (≈2 MB → ≈0.5 MB total) with identical visuals:
  about2.jpeg 1016 KB→130 KB, about1.jpg 456 KB→129 KB, hero.jpg 361 KB→228 KB, logo 159 KB→43 KB.
- Existing lazy-loading and code-splitting preserved.

## Note on claims
Where marketing copy/schema references ratings, placement % or alumni counts, use only
verifiable numbers — it is both safer with Google and more trusted by AI engines.

---

# Round 2 — Local SEO landing pages, more blog content, E-E-A-T

## Location landing pages (NEW — local SEO)
- New data layer `src/data/locations.ts`: 6 Hyderabad localities (Ameerpet, Kukatpally,
  Madhapur, Gachibowli, HITEC City, Dilsukhnagar) each with genuinely distinct local
  context (landmarks, transit, nearby areas) to avoid thin "doorway page" duplication,
  plus per-course career roles + Hyderabad salary ranges.
- New page `src/pages/LocationCourse.tsx` + route `/:landingSlug` (e.g.
  `/data-science-course-ameerpet`). Static routes (/about etc.) are unaffected — React
  Router ranks them above the dynamic route.
- 15 location landing pages generated, each with: localized H1/intro, "why learn here",
  curriculum, career & salary section, localized FAQ, and internal links to the parent
  course + sibling localities + other courses in that area.
- Each location page is prerendered to static HTML (head + Course + FAQPage + Breadcrumb
  schema + ~1,500 words) and added to the sitemap.
- Footer now has a "Popular Courses by Location" strip linking every location page
  (sitewide internal linking + crawl discovery). Existing footer layout unchanged.

## Blog
- 6 new full-length articles added (Power BI DAX, MLOps roadmap, Data Engineering roadmap,
  AI course guide, SQL for analysts, Python projects) — total 12 posts, all with bodies,
  internal links to course pages, tags, and BlogPosting schema via prerender.

## E-E-A-T / decision content
- Career opportunity + Hyderabad salary-range sections on every location page.
- Salary ranges are clearly labelled as indicative market estimates (not guarantees).

## Verified
- `npx tsc --noEmit` clean, `npm run build` succeeds, `npm test` passes.
- 43 static SEO pages prerendered (9 courses, 12 blog posts, 15 location pages, 7 key
  static pages + homepage); sitemap = 44 URLs.

---

# Round 3 — Comparison pages + header Locations nav

## Comparison pages (NEW — consideration-intent SEO)
- New data layer `src/data/comparisons.ts` (10 comparisons) + page `src/pages/Comparison.tsx`
  + route `/compare/:slug` (namespaced to avoid collision with the /:landingSlug location route).
- Pages: Power BI vs Tableau, Data Science vs Data Analytics, Data Science vs Machine Learning,
  Python vs R, Data Analyst vs Data Scientist, Generative AI vs Machine Learning, MLOps vs DevOps,
  SQL vs NoSQL, Power BI vs Excel, Data Engineering vs Data Science.
- Each has a comparison table, a "which should you choose" verdict, FAQ, internal links to the
  relevant course pages, and "more comparisons" links. Prerendered to static HTML with
  Article + FAQPage + Breadcrumb schema.

## Navigation
- Header now has a "Locations" dropdown (desktop + mobile) linking to each locality's landing page.
- Footer now has a "Popular Comparisons" strip linking all 10 comparison pages.
- Existing nav items, layout and behaviour unchanged.

## Verified
- `npx tsc --noEmit` clean, `npm run build` succeeds.
- 53 static SEO pages prerendered (9 courses, 12 blog, 10 comparisons, 15 location, 7 key static
  + homepage); sitemap = 54 URLs. All route types resolve distinctly (no collisions).

---

# Round 4 — Comparisons hub, conversion tracking, breadcrumbs

## Comparisons hub
- New `/compare` index page (`src/pages/ComparisonIndex.tsx`) listing all comparisons,
  with ItemList schema. Prerendered + added to sitemap. Footer "Popular Comparisons"
  heading now links to the hub.

## Conversion tracking (CRO)
- New `src/lib/analytics.ts` (SSR-safe GA4 wrappers: trackEvent, trackLead).
- Contact form now fires a GA4 `generate_lead` conversion on successful submit and
  redirects to a new `/thank-you` page (set this as your Google Ads / GA4 conversion).
- Added a hidden honeypot field to the contact form to silently drop spam bots.
- Floating WhatsApp and Call buttons fire `generate_lead` events (method: whatsapp / call).
- New `/thank-you` page (`src/pages/ThankYou.tsx`) — noindex, excluded from sitemap,
  fires a confirmation event and offers call/WhatsApp follow-up.

## Visible breadcrumbs
- New `src/components/Breadcrumbs.tsx` rendered on course, location and comparison pages
  (pairs with the BreadcrumbList JSON-LD already emitted by useSEO).

## Verified
- `npx tsc --noEmit` clean, `npm run build` succeeds, `npm test` passes.
- 54 static SEO pages prerendered; sitemap = 55 URLs (thank-you correctly excluded as noindex).

---

# Round 5 — Mobile CTA, self-hosted fonts, build-time prerender guard

## Sticky mobile CTA (CRO)
- New `src/components/StickyMobileCTA.tsx`: mobile-only bottom bar (Call / WhatsApp / Free Demo)
  with GA4 lead tracking. Uses the `pb-16` space the Layout already reserves on mobile, so it
  never covers content. Desktop and existing FloatingButtons unchanged.

## Self-hosted fonts (Core Web Vitals)
- Inter + Plus Jakarta Sans now bundled via @fontsource (imported in main.tsx); removed the
  render-blocking Google Fonts <link>/<preconnect> tags from index.html. Family names are
  unchanged ("Inter" / "Plus Jakarta Sans"), so no CSS changes were needed. Non-latin subsets
  are unicode-range gated, so English visitors only download the latin subset.

## Build-time prerender guard
- New `scripts/verify-prerender.mjs` runs after prerender and fails the build if any sitemap
  URL lacks a prerendered HTML file. Wired into `npm run build`.
- This immediately caught and fixed a gap: `/resources` was in the sitemap but had no
  prerendered page (was served as an empty CSR shell to crawlers) — now prerendered.
- New `src/test/content-integrity.test.ts` (Vitest): asserts unique slugs and that every
  comparison/location reference points to a real course, and every blog post has real content.

## Verified
- `npx tsc --noEmit` clean, `npm run build` succeeds (verify ✓ 55/55), `npm test` passes (5 tests).

---

# Fix — Prerender content flash on Vercel reload

**Problem:** On Vercel, refreshing a page briefly showed the raw SEO prerender block before
React loaded (a flash). It didn't happen locally because Vite dev serves no prerendered HTML.

**Cause:** The prerendered SEO content block was rendered *visibly* inside #root; the browser
painted it before the JS bundle arrived over the network, then React replaced it.

**Fix:**
- The SEO content block is now `hidden` + `display:none`. Humans never see it (no flash);
  React removes it on mount. Non-JS crawlers and AI bots (GPTBot, ClaudeBot, PerplexityBot,
  Gemini) still read the text from the HTML source, and Googlebot renders the real React app —
  so all SEO/GEO benefit is preserved.
- Added the site's dark background inline on <html> so the page is dark immediately on load
  (no white flash before the stylesheet arrives).

**Verified:** build passes (verify ✓ 55/55), tests pass; SEO text + schema still present in the
static HTML of every page, shell tag is now `hidden aria-hidden="true" style="display:none"`.
