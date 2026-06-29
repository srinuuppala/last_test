import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Clock,
  Calendar,
  Tag,
  Share2,
  Twitter,
  Linkedin,
  Facebook,
  Link2,
  Check,
  ListTree,
  GraduationCap,
  Download,
  MessageCircle,
  CalendarCheck,
  ChevronRight,
  Flame,
  Sparkles,
} from "lucide-react";
import {
  getPostBySlug,
  getPostContent,
  tableOfContents,
  estimateReadTime,
  collectFaq,
  getRelated,
  getPrevNext,
  getRecommendedCourse,
  getPopular,
  getLatest,
  authorById,
  categoryBySlug,
} from "@/data/blog";
import { BlogContent } from "@/components/blog/BlogContent";
import { BlogCover } from "@/components/blog/BlogCover";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { BlogCard } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";

const WA = "https://wa.me/919908099980";
const BASE = "https://glorytecks.com";

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return iso;
  }
}

// ── Reading progress bar ──────────────────────────────────────────────────────
function useReadingProgress(ref: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.offsetTop;
      const height = el.offsetHeight - window.innerHeight;
      const scrolled = window.scrollY - top;
      const pct = height > 0 ? Math.min(100, Math.max(0, (scrolled / height) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return progress;
}

// ── Scroll-spy for the TOC ────────────────────────────────────────────────────
function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string>("");
  const idsKey = ids.join("|");
  useEffect(() => {
    if (!idsKey) return;
    const list = idsKey.split("|").filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: [0, 1] },
    );
    list.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [idsKey]);
  return active;
}

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const articleRef = useRef<HTMLElement>(null);
  const progress = useReadingProgress(articleRef);
  const [copied, setCopied] = useState(false);

  const blocks = useMemo(() => (post ? getPostContent(post) : []), [post]);
  const toc = useMemo(() => tableOfContents(blocks), [blocks]);
  const faqs = useMemo(() => collectFaq(blocks), [blocks]);
  const activeId = useActiveHeading(toc.map((t) => t.id));

  const author = post ? authorById(post.author) : undefined;
  const cat = post ? categoryBySlug(post.categorySlug) : undefined;
  const related = useMemo(() => (post ? getRelated(post, 3) : []), [post]);
  const { prev, next } = useMemo(() => (post ? getPrevNext(post) : { prev: undefined, next: undefined }), [post]);
  const course = useMemo(() => (post ? getRecommendedCourse(post) : undefined), [post]);
  const popular = useMemo(() => (post ? getPopular(5, post.slug) : []), [post]);
  const latest = useMemo(() => (post ? getLatest(5, post.slug) : []), [post]);
  const readTime = useMemo(() => (blocks.length ? estimateReadTime(blocks) : post?.readTime ?? ""), [blocks, post]);

  const url = post ? `${BASE}/blog/${post.slug}` : BASE;

  // ── SEO: Article + FAQPage schema + breadcrumbs ─────────────────────────────
  useSEO({
    title: post
      ? `${post.title} | GloryTecks Blog`
      : "Blog Post | GloryTecks",
    description: post?.metaDescription ?? post?.excerpt ?? "GloryTecks blog.",
    canonical: post ? `/blog/${post.slug}` : "/blog",
    keywords: post ? `${post.tags.join(", ")}, ${post.category} Hyderabad, GloryTecks` : "",
    ogType: "article",
    ogImage: post ? `${BASE}/blog-assets/${post.categorySlug}-cover.svg` : undefined,
    breadcrumbs: post
      ? [
          { name: "Blog", url: "/blog" },
          { name: post.category, url: `/blog/category/${post.categorySlug}` },
          { name: post.title, url: `/blog/${post.slug}` },
        ]
      : [{ name: "Blog", url: "/blog" }],
    schema: post
      ? [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#blogposting`,
            headline: post.title,
            description: post.metaDescription || post.excerpt,
            url,
            datePublished: post.date,
            dateModified: post.updated || post.date,
            keywords: post.tags.join(", "),
            articleSection: post.category,
            wordCount: blocks
              .map((b) =>
                b.type === "paragraph"
                  ? b.text.split(/\s+/).length
                  : b.type === "list"
                    ? b.items.join(" ").split(/\s+/).length
                    : 0,
              )
              .reduce((a, c) => a + c, 0),
            inLanguage: "en-IN",
            author: author
              ? { "@type": "Person", name: author.name, description: author.role }
              : { "@type": "Organization", name: "GloryTecks" },
            publisher: {
              "@type": "Organization",
              name: "GloryTecks",
              url: BASE,
              logo: { "@type": "ImageObject", url: `${BASE}/favicon.ico` },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": `${BASE}/blog#webpage` },
          },
          ...(faqs.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  "@id": `${url}#faq`,
                  mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ]
            : []),
        ]
      : undefined,
  });

  if (!post) {
    return (
      <div className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="text-3xl font-bold">Article not found</h1>
        <p className="mt-3 text-muted-foreground">The article you’re looking for doesn’t exist or was moved.</p>
        <Button asChild className="mt-6" variant="hero">
          <Link to="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  const share = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
        <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-border bg-background/60">
        <nav className="container-px mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto py-3 text-sm text-muted-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/blog" className="hover:text-primary">Blog</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/blog/category/${post.categorySlug}`} className="whitespace-nowrap hover:text-primary">
            {post.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate text-foreground">{post.title}</span>
        </nav>
      </div>

      <div className="container-px mx-auto max-w-7xl py-8 md:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
          {/* ── LEFT: TOC + progress + share (sticky) ─────────────────────────── */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {toc.length > 0 && (
                <div>
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <ListTree className="h-4 w-4" /> On this page
                  </p>
                  <nav className="space-y-1 border-l border-border">
                    {toc.map((t) => (
                      <a
                        key={t.id}
                        href={`#${t.id}`}
                        className={`-ml-px block border-l-2 py-1 pl-3 text-sm transition-colors ${
                          activeId === t.id
                            ? "border-primary font-medium text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Share2 className="h-4 w-4" /> Share
                </p>
                <div className="flex gap-2">
                  <a href={share.twitter} target="_blank" rel="noreferrer" aria-label="Share on Twitter"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a href={share.linkedin} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a href={share.facebook} target="_blank" rel="noreferrer" aria-label="Share on Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                    <Facebook className="h-4 w-4" />
                  </a>
                  <button onClick={copyLink} aria-label="Copy link"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                    {copied ? <Check className="h-4 w-4 text-primary" /> : <Link2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* ── CENTER: article ───────────────────────────────────────────────── */}
          <article ref={articleRef} className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Link
                to={`/blog/category/${post.categorySlug}`}
                className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {post.category}
              </Link>
              {post.trending && (
                <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  <Flame className="h-3 w-3" /> Trending
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">{post.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>

            {/* Author + meta */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-4">
              <div className="flex items-center gap-3">
                <AuthorAvatar authorId={post.author} size={44} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{author?.name ?? "GloryTecks"}</p>
                  <p className="text-xs text-muted-foreground">{author?.role ?? "GloryTecks Faculty"}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {fmtDate(post.date)}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {readTime} read</span>
              </div>
            </div>

            {/* Hero cover */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <BlogCover slug={post.slug} categorySlug={post.categorySlug} title={post.title} rounded={false} className="aspect-[16/8] w-full" />
            </div>

            {/* Updated note */}
            {post.updated && post.updated !== post.date && (
              <p className="mt-4 text-xs text-muted-foreground">Last updated: {fmtDate(post.updated)}</p>
            )}

            {/* Mobile share */}
            <div className="mt-6 flex items-center gap-2 lg:hidden">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Share:</span>
              <a href={share.twitter} target="_blank" rel="noreferrer" aria-label="Share on Twitter" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground"><Twitter className="h-4 w-4" /></a>
              <a href={share.linkedin} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground"><Linkedin className="h-4 w-4" /></a>
              <button onClick={copyLink} aria-label="Copy link" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground">{copied ? <Check className="h-4 w-4 text-primary" /> : <Link2 className="h-4 w-4" />}</button>
            </div>

            {/* Body */}
            <div className="mt-8">
              <BlogContent blocks={blocks} />
            </div>

            {/* Tags */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="flex items-center gap-1 text-sm text-muted-foreground"><Tag className="h-4 w-4" /> Tags:</span>
              {post.tags.map((t) => (
                <span key={t} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs text-muted-foreground">#{t}</span>
              ))}
            </div>

            {/* Author bio */}
            {author && (
              <div className="mt-8 flex gap-4 rounded-2xl border border-border bg-card/40 p-5">
                <AuthorAvatar authorId={post.author} size={52} />
                <div>
                  <p className="font-semibold text-foreground">{author.name}</p>
                  <p className="mb-1 text-xs text-primary">{author.role}</p>
                  <p className="text-sm text-muted-foreground">{author.bio}</p>
                </div>
              </div>
            )}

            {/* Inline course CTA */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary-deep/30 to-primary/10 p-6">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold">Want to master {post.category}?</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Join GloryTecks’ expert-led {course?.title ?? post.category} training in Hyderabad with real-time projects and 100% placement support.
                  </p>
                </div>
                <Button variant="hero" asChild className="shrink-0">
                  <Link to={course ? `/courses/${course.slug}` : "/courses"}>
                    Explore course <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Prev / Next */}
            {(prev || next) && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {prev ? (
                  <Link to={`/blog/${prev.slug}`} className="group rounded-xl border border-border bg-card/40 p-4 transition-all hover:border-primary/40">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="h-3 w-3" /> Previous</span>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold transition-colors group-hover:text-primary">{prev.title}</p>
                  </Link>
                ) : <span />}
                {next ? (
                  <Link to={`/blog/${next.slug}`} className="group rounded-xl border border-border bg-card/40 p-4 text-right transition-all hover:border-primary/40">
                    <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Next <ArrowRight className="h-3 w-3" /></span>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold transition-colors group-hover:text-primary">{next.title}</p>
                  </Link>
                ) : <span />}
              </div>
            )}

            {/* Related */}
            {related.length > 0 && (
              <div className="mt-12">
                <h2 className="mb-5 text-xl font-bold">Related articles</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((r) => (
                    <BlogCard key={r.slug} post={r} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* ── RIGHT: sidebar (sticky) ───────────────────────────────────────── */}
          <aside className="lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Recommended course */}
              {course && (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <GraduationCap className="h-4 w-4" /> Recommended course
                  </p>
                  <h3 className="font-bold leading-snug">{course.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{course.tagline}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {course.tools.slice(0, 4).map((t) => (
                      <span key={t} className="rounded border border-border bg-secondary px-1.5 py-0.5 text-xs text-muted-foreground">{t}</span>
                    ))}
                  </div>
                  <Button variant="hero" size="sm" asChild className="mt-4 w-full">
                    <Link to={`/courses/${course.slug}`}>View curriculum <ArrowRight className="ml-1 h-3 w-3" /></Link>
                  </Button>
                </div>
              )}

              {/* CTAs */}
              <div className="space-y-2 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <p className="mb-1 text-sm font-semibold">Get started with GloryTecks</p>
                <Button variant="hero" size="sm" asChild className="w-full justify-start">
                  <Link to="/contact"><CalendarCheck className="mr-2 h-4 w-4" /> Book a free demo</Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="w-full justify-start">
                  <Link to="/contact"><Download className="mr-2 h-4 w-4" /> Download brochure</Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="w-full justify-start">
                  <a href={WA} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 h-4 w-4" /> Chat on WhatsApp</a>
                </Button>
              </div>

              {/* Popular */}
              {popular.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <TrendingIcon /> Popular posts
                  </p>
                  <ul className="space-y-3">
                    {popular.map((p, i) => (
                      <li key={p.slug}>
                        <Link to={`/blog/${p.slug}`} className="group flex gap-3">
                          <span className="text-sm font-bold text-primary/70">{String(i + 1).padStart(2, "0")}</span>
                          <span className="line-clamp-2 text-sm text-muted-foreground transition-colors group-hover:text-primary">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Latest */}
              {latest.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Sparkles className="h-4 w-4" /> Latest posts
                  </p>
                  <ul className="space-y-3">
                    {latest.map((p) => (
                      <li key={p.slug}>
                        <Link to={`/blog/${p.slug}`} className="group block">
                          <span className="line-clamp-2 text-sm text-muted-foreground transition-colors group-hover:text-primary">{p.title}</span>
                          <span className="text-xs text-muted-foreground/70">{p.category} · {p.readTime}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

// Small wrapper so we don't import TrendingUp twice with different names.
function TrendingIcon() {
  return <Flame className="h-4 w-4" />;
}

export default BlogPostPage;
