// ─────────────────────────────────────────────────────────────────────────────
// Public blog API. Everything the app, sitemap and prerender need imports from
// "@/data/blog" (this module). Content is generated on demand per slug to keep
// the client bundle light — the 600-post metadata array is the only thing held
// in memory by default.
// ─────────────────────────────────────────────────────────────────────────────
import { topics, type BlogTopic, type BlogKind } from "./topics";
import { categories, categoryBySlug, categoryByName, categoryNames, categorySlugs, type CategoryKnowledge } from "./meta";
import { authors, authorById, type Author } from "./authors";
import { getPostContent, tableOfContents, collectFaq, estimateReadTime, blocksToHtml, inlineToHtml, escapeHtml, type Block } from "./content";
import { findCourse, type Course } from "@/data/courses";

export type { BlogTopic, BlogKind, CategoryKnowledge, Author, Block };
export { getPostContent, tableOfContents, collectFaq, estimateReadTime, blocksToHtml, inlineToHtml, escapeHtml };
export { categories, categoryBySlug, categoryByName, categoryNames, categorySlugs };
export { authors, authorById };

// A BlogPost is a topic; content is fetched separately via getPostContent.
export type BlogPost = BlogTopic;

export const blogPosts: BlogPost[] = topics;

// Category names, ordered, for filter chips (back-compat with old Blog.tsx).
export const blogCategories: string[] = categoryNames;

// ── Lookups ─────────────────────────────────────────────────────────────────
const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));
export const getPostBySlug = (slug?: string) => (slug ? bySlug.get(slug) : undefined);

export const getByCategorySlug = (categorySlug: string) =>
  blogPosts.filter((p) => p.categorySlug === categorySlug);

export const getByCategoryName = (name: string) =>
  blogPosts.filter((p) => p.category === name);

// ── Sorting helpers ─────────────────────────────────────────────────────────
const byDateDesc = (a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export const getLatest = (n = 6, exclude?: string) =>
  [...blogPosts].filter((p) => p.slug !== exclude).sort(byDateDesc).slice(0, n);

export const getFeatured = (n = 3) =>
  blogPosts.filter((p) => p.featured).sort(byDateDesc).slice(0, n);

export const getTrending = (n = 6, exclude?: string) =>
  blogPosts.filter((p) => p.trending && p.slug !== exclude).sort(byDateDesc).slice(0, n);

// "Popular" is a deterministic curated subset; pad with latest if needed.
export const getPopular = (n = 6, exclude?: string) => {
  const popular = blogPosts.filter((p) => p.popular && p.slug !== exclude).sort(byDateDesc);
  if (popular.length >= n) return popular.slice(0, n);
  const extra = getLatest(n - popular.length, exclude).filter((p) => !popular.includes(p));
  return [...popular, ...extra].slice(0, n);
};

// ── Related / internal linking ──────────────────────────────────────────────
// Same-category posts first (by tag overlap, then recency), then fill from
// trending so every post always has enough internal links.
export function getRelated(post: BlogPost, n = 4): BlogPost[] {
  const sameCat = getByCategorySlug(post.categorySlug).filter((p) => p.slug !== post.slug);
  const scored = sameCat
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .map((x) => x.p);

  const picked = scored.slice(0, n);
  if (picked.length < n) {
    const fill = getTrending(n * 2, post.slug).filter((t) => t.categorySlug !== post.categorySlug && !picked.includes(t));
    picked.push(...fill.slice(0, n - picked.length));
  }
  return picked.slice(0, n);
}

// Prev / next within the same category (chronological).
export function getPrevNext(post: BlogPost): { prev?: BlogPost; next?: BlogPost } {
  const list = getByCategorySlug(post.categorySlug).sort(byDateDesc);
  const idx = list.findIndex((p) => p.slug === post.slug);
  if (idx === -1) return {};
  return { next: list[idx - 1], prev: list[idx + 1] };
}

// Recommended GloryTecks course for a post's category.
export function getRecommendedCourse(post: BlogPost): Course | undefined {
  const cat = categoryBySlug(post.categorySlug);
  return cat ? findCourse(cat.courseSlug) : undefined;
}

// Counts per category (for the category index / chips).
export const categoryCounts: Record<string, number> = categorySlugs.reduce(
  (acc, slug) => {
    acc[slug] = getByCategorySlug(slug).length;
    return acc;
  },
  {} as Record<string, number>,
);

// Total post count (handy for headers/SEO copy).
export const totalPosts = blogPosts.length;
