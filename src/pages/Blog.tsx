import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Search, TrendingUp, Sparkles, Flame, LayoutGrid, X } from "lucide-react";
import {
  blogPosts,
  categories,
  categoryBySlug,
  getFeatured,
  getTrending,
  categoryCounts,
  totalPosts,
  type BlogPost,
} from "@/data/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true },
};

const PAGE_SIZE = 12;
type SortKey = "latest" | "popular";

const byDateDesc = (a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

const Blog = () => {
  const { categorySlug } = useParams();
  const activeCat = categorySlug ? categoryBySlug(categorySlug) : undefined;
  const isCategoryView = Boolean(categorySlug);

  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<SortKey>("latest");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // ── SEO ────────────────────────────────────────────────────────────────────
  useSEO(
    activeCat
      ? {
          title: `${activeCat.name} Blogs & Tutorials (${categoryCounts[activeCat.slug]}+ Guides) | GloryTecks Hyderabad`,
          description: `${activeCat.description} Browse ${categoryCounts[activeCat.slug]}+ expert ${activeCat.name} guides, tutorials, roadmaps, salary insights and interview questions from GloryTecks Hyderabad.`,
          canonical: `/blog/category/${activeCat.slug}`,
          keywords: `${activeCat.name} blog, ${activeCat.name} tutorial Hyderabad, ${activeCat.tools.slice(0, 5).join(", ")}, GloryTecks`,
          breadcrumbs: [
            { name: "Blog", url: "/blog" },
            { name: activeCat.name, url: `/blog/category/${activeCat.slug}` },
          ],
          schema: {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `https://glorytecks.com/blog/category/${activeCat.slug}#webpage`,
            url: `https://glorytecks.com/blog/category/${activeCat.slug}`,
            name: `${activeCat.name} Blogs — GloryTecks`,
            description: activeCat.description,
            isPartOf: { "@id": "https://glorytecks.com/blog#webpage" },
          },
        }
      : {
          title: "Blog | GloryTecks — 600+ Data Science, AI, Python & Cloud Career Guides Hyderabad",
          description:
            "600+ free expert guides, roadmaps, tutorials, salary insights and interview questions across Data Science, Generative AI, Python, Power BI, MLOps, Data Engineering, AWS, GCP, Azure and more. Hyderabad IT career resources from GloryTecks.",
          canonical: "/blog",
          keywords:
            "data science blog Hyderabad, generative AI guide, python tutorial, power BI tips, MLOps, data engineering, AWS, GCP, Azure data factory, IT interview questions Hyderabad, GloryTecks blog",
          breadcrumbs: [{ name: "Blog", url: "/blog" }],
          schema: {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://glorytecks.com/blog#webpage",
            url: "https://glorytecks.com/blog",
            name: "GloryTecks Blog — Data Science, AI, Python & Cloud Career Guides",
            description:
              "600+ free IT career guides, tutorials, and interview preparation resources from GloryTecks Hyderabad.",
            publisher: { "@id": "https://glorytecks.com/#organization" },
            isPartOf: { "@id": "https://glorytecks.com/#website" },
          },
        },
  );

  // Reset paging when the filters change.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [search, sort, categorySlug]);

  // Keep ?q= in the URL (shareable search), without spamming history.
  useEffect(() => {
    const next = new URLSearchParams(params);
    if (search) next.set("q", search);
    else next.delete("q");
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // ── Filtering + sorting ─────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = blogPosts.filter((p) => {
      const matchCat = !categorySlug || p.categorySlug === categorySlug;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
    list = [...list].sort(byDateDesc);
    if (sort === "popular") {
      list.sort((a, b) => Number(b.popular) - Number(a.popular) || Number(b.trending) - Number(a.trending) || byDateDesc(a, b));
    }
    return list;
  }, [search, sort, categorySlug]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  // ── Infinite scroll ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible((v) => v + PAGE_SIZE);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, shown.length]);

  const featured = useMemo(() => (isCategoryView ? [] : getFeatured(3)), [isCategoryView]);
  const trending = useMemo(
    () => (isCategoryView ? [] : getTrending(4)),
    [isCategoryView],
  );

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-hero py-14 md:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <motion.div {...reveal} className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              <BookOpen className="h-3 w-3" /> {totalPosts}+ Free Guides
            </div>
            {activeCat ? (
              <>
                <nav className="mb-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Link to="/blog" className="hover:text-primary">Blog</Link>
                  <span>/</span>
                  <span className="text-foreground">{activeCat.name}</span>
                </nav>
                <h1 className="mb-4 text-3xl font-bold md:text-5xl">
                  {activeCat.name} <span className="gradient-text">Guides & Tutorials</span>
                </h1>
                <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                  {activeCat.description}
                </p>
              </>
            ) : (
              <>
                <h1 className="mb-4 text-3xl font-bold md:text-5xl">
                  IT Career Guides & <span className="gradient-text">Free Resources</span>
                </h1>
                <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                  Expert roadmaps, tutorials, salary guides and interview prep across Data Science,
                  Generative AI, Python, Cloud & Analytics — written by GloryTecks trainers in Hyderabad.
                </p>
              </>
            )}

            {/* Search */}
            <div className="relative mx-auto max-w-xl">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={activeCat ? `Search ${activeCat.name} articles…` : "Search 600+ articles…"}
                className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                aria-label="Search articles"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category chips ───────────────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container-px mx-auto max-w-7xl py-3">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Link
              to="/blog"
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                !categorySlug
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({totalPosts})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/blog/category/${cat.slug}`}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  categorySlug === cat.slug
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.name} ({categoryCounts[cat.slug]})
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section className="container-px mx-auto max-w-7xl py-10">
        {/* ── Featured (home blog view only) ─────────────────────────────────── */}
        {!isCategoryView && !search && featured.length > 0 && (
          <div className="mb-12">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Featured Guides</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <BlogCard post={post} priority={i === 0} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ── Trending strip (home blog view only) ───────────────────────────── */}
        {!isCategoryView && !search && trending.length > 0 && (
          <div className="mb-12 rounded-2xl border border-border bg-card/40 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold">Trending This Week</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {trending.map((post, i) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 transition-all hover:border-primary/40"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold transition-colors group-hover:text-primary">
                      {post.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {post.category} · {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Toolbar: count + sort ──────────────────────────────────────────── */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <LayoutGrid className="h-4 w-4" />
            <span>
              {filtered.length} {filtered.length === 1 ? "article" : "articles"}
              {search && <> for “{search}”</>}
              {activeCat && <> in {activeCat.name}</>}
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            <button
              onClick={() => setSort("latest")}
              className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                sort === "latest" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sparkles className="h-3 w-3" /> Latest
            </button>
            <button
              onClick={() => setSort("popular")}
              className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                sort === "popular" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="h-3 w-3" /> Popular
            </button>
          </div>
        </div>

        {/* ── Grid ───────────────────────────────────────────────────────────── */}
        {shown.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card/40 py-20 text-center">
            <Search className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <p className="text-muted-foreground">No articles found{search && <> for “{search}”</>}.</p>
            <Button variant="hero" className="mt-5" onClick={() => setSearch("")}>
              Clear search
            </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(i, 6) * 0.04 }}
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </div>

            {hasMore && (
              <div ref={sentinelRef} className="flex justify-center py-10">
                <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Load more articles
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
};

export default Blog;
