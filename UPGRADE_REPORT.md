# GloryTecks — Production SEO & Performance Upgrade Report

**Stack preserved:** React 18 + Vite + TypeScript + shadcn/ui (no rewrite, design and
functionality unchanged).
**Build status:** ✅ `npm run build` passes — **661 static SEO pages prerendered & verified**.
**Lint:** ✅ `eslint .` → **0 errors, 0 warnings** (was 8 errors / 10 warnings).
**Tests:** ✅ 7/7 passing.

---

## 0. Executive summary

The site arrived in genuinely strong shape: it already had per-route prerendering with
crawlable content, a full schema layer (Organization / LocalBusiness / Course / FAQ /
Breadcrumb / BlogPosting), dynamic XML + image + blog + category + index sitemaps,
security headers, an accessible skip-link, and lead tracking for calls/WhatsApp/forms.

This upgrade fixed the **real, measurable gaps** rather than reshuffling what already worked:

| Area | Before | After |
|---|---|---|
| Eager (critical-path) JS chunk | **650 KB** | **215 KB** (−67%) |
| Consent Mode v2 | ❌ missing | ✅ implemented + cookie banner |
| Analytics on Vercel (CSP) | ❌ **GA4/GTM blocked by CSP** | ✅ allowed + GA beacons |
| Self-canonical on every page | partial | ✅ guaranteed |
| Legal/trust pages | ❌ links went to `/contact` | ✅ 6 real pages, indexed |
| Course `offers` schema | ⚠️ missing | ✅ added (honest, no fake price) |
| `rules-of-hooks` bugs | ❌ 2 pages | ✅ fixed |
| ESLint | 8 errors | ✅ clean |
| Demo / brochure conversions | ❌ untracked | ✅ tracked |

---

## 1. Performance report

**Headline:** the homepage no longer downloads the 600-post blog dataset.

- **Root cause found:** `src/data/blog/topics.ts` (~485 KB of metadata for 600 posts) was
  pulled into the *eager* bundle because `Footer.tsx` and `Home.tsx` import `blogPosts`
  just to render 3 links/cards. Footer renders on every page → the whole dataset shipped
  on the homepage.
- **Fix:** the build now emits a tiny typed `src/data/blog/highlights.generated.ts`
  (6 posts, only the fields actually rendered). Footer and Home import that. The full
  dataset stays in a **lazy** chunk loaded only on `/blog` and blog posts.
- **Result:** main `index` chunk **650 KB → 215 KB**. Critical-path JS for the homepage
  drops accordingly; LCP/TBT/INP all benefit.

**Other performance work**
- **Modern image formats:** generated AVIF + WebP for the hero and About images and serve
  them via a reusable `<Picture>` component (AVIF → WebP → JPG fallback) with explicit
  `width`/`height` (zero CLS). Hero: 223 KB JPG → **105 KB AVIF / 143 KB WebP**; About
  images roughly halved. The LCP hero keeps `loading="eager"` + `fetchPriority="high"`.
- `vite.config.ts`: `target: es2020`, `cssCodeSplit`, `modulePreload` polyfill,
  `reportCompressedSize:false`, and manual chunks now also isolate `recharts`/`d3`
  (charts) and `@tanstack` (query) so they load only where used.
- Route-based code splitting already in place via `React.lazy` (kept and extended to the
  new Legal page).
- Hero image already uses `loading="eager"` + `fetchPriority="high"`; other images use
  `loading="lazy"`. Fonts are self-hosted via `@fontsource` (no render-blocking Google
  Fonts). Added `preconnect`/`dns-prefetch` to the tag endpoint.

---

## 2. Core Web Vitals report

| Metric | What helps it here |
|---|---|
| **LCP** | −435 KB eager JS, `fetchPriority=high` hero, preconnect to GA, self-hosted fonts |
| **CLS** | Fixed-ratio hero/image containers, prerendered shell sized to theme, no late-injected layout |
| **INP** | Smaller main thread payload (less JS to parse/execute on load); event handlers are light |

Note: CWV are field metrics — these are structural improvements that move them in the
right direction. Validate post-deploy in PageSpeed Insights / Search Console "Core Web
Vitals".

---

## 3. Technical SEO report

- **Self-canonical guaranteed:** `useSEO` now always emits
  `<link rel="canonical">` (falls back to the current path when a page doesn't pass one),
  and OG/Twitter URLs use the same resolved path. Eliminates "duplicate page without a
  canonical".
- **Stale-schema bug fixed:** `useSEO` re-applies JSON-LD/breadcrumbs when their content
  changes (serialized dependency keys) instead of only when the title changes.
- **Course `offers` added** to the prerendered Course schema (and `LocationCourse`): an
  honest `Offer` (`category: Paid`, `priceCurrency: INR`, `availability: InStock`, URL) —
  no fabricated price. Resolves the recommended-field warning for the Course rich result.
  `hasCourseInstance` (onsite + online) was already present.
- **robots.txt rebuilt:** removed duplicate `Google-Extended`/`PerplexityBot`/`GoogleOther`
  blocks, removed the global `Crawl-delay` (which can throttle crawling; Googlebot ignores
  it anyway), and moved all `Sitemap:` directives to the end. Added `OAI-SearchBot`,
  `ClaudeBot`.
- **Sitemaps:** the 6 new legal URLs are included in the master sitemap (which drives the
  `verify-prerender` guard — every sitemap URL must have a prerendered page, enforced at
  build time).
- **hreflang self-reference** added on every page (`en-in` + `x-default`, pointing to the
  page's own canonical URL) — completes the international-targeting checklist for this
  single-language en-IN site, in both the prerendered HTML and client-side `useSEO`.
- Clean URLs, trailing-slash-free canonicals, HTTPS enforcement (`upgrade-insecure-requests`
  added to CSP), `_redirects` + `vercel.json` redirects retained.

---

## 4. Google Search Console fix report

| GSC issue | Status / fix |
|---|---|
| Blocked resources / **GA & GTM blocked** | ✅ **Fixed CSP** in `vercel.json` — `script-src`/`connect-src` now include `googletagmanager.com` + `google-analytics.com` (previously omitted → tags would be blocked on Vercel) |
| Alternate page / duplicate without canonical | ✅ Self-canonical on every page |
| Soft 404 | `NotFound` + `/thank-you` are `noindex`; unknown routes hydrate to noindex NotFound |
| Discovered/Crawled – not indexed | Crawlable prerendered content + clean internal linking + accurate `lastmod` per URL |
| Structured Data errors | ✅ All 32 JSON-LD blocks across page types parse cleanly; Course now has `offers` |
| Breadcrumb errors | Valid `BreadcrumbList` on every page (visible + JSON-LD) |
| FAQ / Course / Article / Org / LocalBusiness | Present and valid |
| Mobile usability | Responsive (Tailwind), `viewport` + `theme-color` + manifest |

**After deploy:** submit `sitemap-index.xml` in GSC and run URL Inspection on a course
page and a legal page to confirm "Page is indexable" and rich-result eligibility.

---

## 5. Local SEO report

Already strong (LocalBusiness JSON-LD with geo, opening hours, NAP, areaServed; geo meta;
14+ location landing pages with their own Course schema and locality FAQs). NAP is
consistent across `index.html`, footer, contact and legal pages
(*603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad – 500038 · +91 99080 99980 ·
gloryteckss@gmail.com*).

**Owner actions (cannot be done in code):**
- Claim/optimize the **Google Business Profile** with the exact same NAP, categories
  ("Software Training Institute"), photos, and services.
- Build local citations (Justdial, Sulekha, etc.) with identical NAP.
- Collect **real** Google reviews (see EEAT note below before adding rating schema).

---

## 6. EEAT report

- **6 real trust pages created** and wired into routes + prerender + sitemap + footer:
  `/privacy-policy`, `/terms`, `/refund-policy`, `/cookie-policy`, `/disclaimer`,
  `/editorial-policy`. Previously the footer's "Privacy Policy" and "Terms" linked to
  `/contact` — a genuine trust gap that also looked like thin/duplicate content.
- Content is business-appropriate and **honest**: placement is described as *assistance*
  (not guaranteed employment), refunds follow clear conditional rules, and the editorial
  policy documents authorship + a content-update process (good for a blog-heavy site).
- Existing Organization/Founder/social profiles (`sameAs`), instructor and author data
  retained.

> **Deliberate omission (important):** I did **not** invent testimonials, star ratings,
> placement counts, or instructor credentials. Fabricating EEAT signals would be deceptive
> and risky (and `AggregateRating` schema without real, on-page reviews can trigger a
> manual action). Add `Review`/`AggregateRating` schema only once you have genuine,
> verifiable reviews displayed on the page.

---

## 7. Analytics report (GA4 + GTM + Consent Mode v2)

- **Consent Mode v2 implemented** (`index.html`, before any tag loads): `ad_storage`,
  `ad_user_data`, `ad_personalization`, `analytics_storage` default to **denied**;
  `functionality_storage`/`security_storage` granted; `wait_for_update` + `url_passthrough`
  + `ads_data_redaction`. A stored choice is replayed synchronously so the correct state
  is set before tags fire.
- **Cookie banner** (`CookieConsent.tsx`) calls `gtag('consent','update', …)` on
  Accept/Decline and persists the choice. Accessible (`role="dialog"`, focusable buttons).
- **No duplicate pageviews:** SPA route-change pageviews are intentionally left to GA4
  **Enhanced Measurement** ("page changes based on browser history events", on by default).
  We do **not** send `page_view` manually, so there is no double-counting. *(If you ever
  disable that Enhanced Measurement option, you'll need a manual route tracker — noted in
  remaining recommendations.)*
- **No duplicate events:** new tracking uses **distinct, non-colliding** event names —
  `brochure_download` (not GA4's auto `file_download`) and a granular `scroll_depth`
  (25/50/75/100; distinct from Enhanced Measurement's single 90% `scroll`).
- **Conversions now covered:** `generate_lead` for contact form, WhatsApp, call, **demo
  booking** (was untracked), plus **brochure downloads** (was untracked) and the
  thank-you view. `useAnalytics` resets scroll milestones per route.
- **CSP fix (critical):** GA4/GTM scripts and beacons are now allowed (see GSC section) —
  without this, none of the analytics would have fired on production.

> GTM (`GTM-TD5HFZ79`) and gtag (`G-MKXRJHXL9C`) both load. Make sure GA4 isn't *also*
> configured as a tag inside GTM, or you'd get duplicate hits from the two install methods.
> Pick one path for the GA4 config (the direct gtag here, or a GTM GA4 Config tag) — not both.

---

## 8. Accessibility & security

- **A11y:** skip-link + `<main role="main">` landmark (already present), accessible
  breadcrumbs, ARIA on dialogs/banner, semantic headings in prerendered content, image
  `alt` text on content images, `theme-color`/`color-scheme`/manifest added.
- **Security headers (`vercel.json`):** CSP corrected + hardened with `object-src 'none'`,
  `frame-ancestors 'self'`, `upgrade-insecure-requests`. HSTS, X-Frame-Options,
  X-Content-Type-Options, Referrer-Policy, Permissions-Policy retained.

---

## 9. Code quality report

- Fixed **2 `react-hooks/rules-of-hooks` errors**: `Comparison.tsx` and
  `LocationCourse.tsx` called `useSEO` after an early `return`. Split each into an outer
  guard component + an inner view that calls hooks unconditionally.
- Replaced `any` icon types with `LucideIcon` (`Home.tsx`, `Courses.tsx`).
- `tailwind.config.ts`: ESM `import` instead of `require()`.
- Empty interfaces → type aliases (`textarea.tsx`, `command.tsx`).
- `BlogPost` scroll-spy effect: stable serialized dependency (no exhaustive-deps warning).
- ESLint config: disabled the dev-only `react-refresh/only-export-components` rule for the
  vendored `src/components/ui/**` shadcn primitives (the idiomatic shadcn approach) instead
  of forking every primitive.

---

## 10. Ranking improvement plan (next 90 days)

1. **Deploy + verify** (week 1): push, then in GSC submit `sitemap-index.xml`, inspect a
   course + a location + a legal URL, request indexing.
2. **Google Business Profile** (week 1–2): claim/optimize with exact NAP, photos, services,
   posts. This is the single biggest local-pack lever.
3. **Real reviews** (ongoing): collect genuine Google reviews; once shown on-page, add
   `Review`/`AggregateRating` schema.
4. **Content depth** (week 2–6): the 600 blog posts are metadata-rich but
   template-generated — prioritize expanding the ~20 highest-intent posts
   (e.g. "data science course hyderabad fees", "…syllabus", "…vs <competitor>") with
   unique, first-hand content, real screenshots, and internal links to course pages.
5. **Backlinks/citations** (ongoing): local directories, partner colleges, guest posts,
   alumni LinkedIn mentions.
6. **Replace generated SVG covers** with real branded OG images for top pages.
7. **Track conversions in GA4 UI:** mark `generate_lead` (and optionally `brochure_download`)
   as **Key Events/Conversions**; link Google Ads for `Conversion` import.

---

## 11. Remaining recommendations (owner / out-of-code)

- **Real media assets:** export hero/course images as **AVIF/WebP** (the pipeline already
  lazy-loads; just supply modern formats) and add real OG images. I won't fabricate images.
- **AggregateRating / testimonials:** add only with real, verifiable reviews.
- **GTM vs gtag:** confirm GA4 is configured via *one* method to avoid duplicate hits.
- **Enhanced Measurement:** keep "page changes based on browser history events" enabled
  (default) so SPA pageviews are captured without code; otherwise add a manual tracker.
- **`/entities` page** is intentionally not in the sitemap and not prerendered — leave as a
  utility page or give it real content + prerender if you want it indexed.
- **Brochures:** confirm the `public/brochures/*.pdf` files are real, final brochures.

---

### Files added
`src/data/legal.ts`, `src/pages/Legal.tsx`, `src/components/CookieConsent.tsx`,
`src/components/Picture.tsx`, `src/hooks/useAnalytics.ts`,
`src/data/blog/highlights.generated.ts`, `public/site.webmanifest`,
AVIF/WebP image assets (`src/assets/{hero,about1,about2}.{avif,webp}`), this report.

### Files modified
`index.html`, `vite.config.ts`, `vercel.json`, `public/robots.txt`, `eslint.config.js`,
`tailwind.config.ts`, `scripts/generate-sitemap.mjs`, `scripts/prerender-seo.mjs`,
`src/App.tsx`, `src/components/Layout.tsx`, `src/components/Footer.tsx`,
`src/components/DemoModal.tsx`, `src/hooks/useSEO.ts`, `src/lib/analytics.ts`,
`src/pages/Home.tsx`, `src/pages/About.tsx`, `src/pages/Courses.tsx`,
`src/pages/CourseDetail.tsx`, `src/pages/Comparison.tsx`, `src/pages/LocationCourse.tsx`,
`src/pages/BlogPost.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/command.tsx`.

### How to run
```bash
npm install
npm run dev      # local dev
npm run build    # generates sitemaps + prerenders 661 pages + verifies
npm run lint     # 0 problems
npm test         # 7 passing
```
