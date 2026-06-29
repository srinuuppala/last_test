import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  keywords?: string;
  schema?: object | object[];
  breadcrumbs?: { name: string; url: string }[];
  noindex?: boolean;
}

const BASE_URL = "https://glorytecks.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;

export function useSEO({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = "website",
  keywords,
  schema,
  breadcrumbs,
  noindex = false,
}: SEOProps) {
  // Resolve a path for canonical/OG even when the caller omits `canonical`,
  // so EVERY page emits a self-referencing canonical (no "duplicate without
  // canonical" issues in Search Console).
  const resolvedPath =
    canonical ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  // Stable keys so dynamic schema/breadcrumbs re-apply when they change
  // (without retriggering on every render from new object identities).
  const schemaKey = schema ? JSON.stringify(schema) : "";
  const breadcrumbsKey = breadcrumbs ? JSON.stringify(breadcrumbs) : "";

  useEffect(() => {
    // ── Title
    document.title = title;

    // ── Helper: upsert meta tag
    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // ── Helper: upsert link tag
    const setLink = (rel: string, href: string, extra?: Record<string, string>) => {
      let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
      if (extra) Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
    };

    // ── Core meta
    setMeta('meta[name="description"]', "name", "description", description);
    if (keywords) setMeta('meta[name="keywords"]', "name", "keywords", keywords);
    setMeta('meta[name="robots"]', "name", "robots",
      noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // ── Canonical (always self-referencing — never left missing)
    setLink("canonical", `${BASE_URL}${resolvedPath}`);

    // ── hreflang self-reference (single-language en-IN site + x-default)
    const setAlternate = (hreflang: string, href: string) => {
      let el = document.querySelector(
        `link[rel="alternate"][hreflang="${hreflang}"]`
      ) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", "alternate");
        el.setAttribute("hreflang", hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };
    setAlternate("en-in", `${BASE_URL}${resolvedPath}`);
    setAlternate("x-default", `${BASE_URL}${resolvedPath}`);

    // ── Open Graph
    setMeta('meta[property="og:title"]', "property", "og:title", ogTitle || title);
    setMeta('meta[property="og:description"]', "property", "og:description", ogDescription || description);
    setMeta('meta[property="og:url"]', "property", "og:url", `${BASE_URL}${resolvedPath}`);
    setMeta('meta[property="og:type"]', "property", "og:type", ogType);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage || DEFAULT_OG_IMAGE);
    setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", ogTitle || title);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", "GloryTecks — IT Training Institute Hyderabad");
    setMeta('meta[property="og:locale"]', "property", "og:locale", "en_IN");

    // ── Twitter Card
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", ogTitle || title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", ogDescription || description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage || DEFAULT_OG_IMAGE);
    setMeta('meta[name="twitter:site"]', "name", "twitter:site", "@glorytecks");

    // ── Remove old page schemas
    document.querySelectorAll('script[id^="page-schema"]').forEach(el => el.remove());

    // ── JSON-LD page schema
    if (schema) {
      const schemas = Array.isArray(schema) ? schema : [schema];
      schemas.forEach((s, idx) => {
        const script = document.createElement("script");
        script.id = `page-schema-${idx}`;
        script.type = "application/ld+json";
        script.text = JSON.stringify(s);
        document.head.appendChild(script);
      });
    }

    // ── Breadcrumb schema (auto-generated when breadcrumbs provided)
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
          ...breadcrumbs.map((b, i) => ({
            "@type": "ListItem",
            position: i + 2,
            name: b.name,
            item: `${BASE_URL}${b.url}`,
          })),
        ],
      };
      const script = document.createElement("script");
      script.id = "page-schema-breadcrumb";
      script.type = "application/ld+json";
      script.text = JSON.stringify(breadcrumbSchema);
      document.head.appendChild(script);
    }

    return () => {
      document.querySelectorAll('script[id^="page-schema"]').forEach(el => el.remove());
    };
    // schemaKey/breadcrumbsKey are stable serialisations of schema/breadcrumbs,
    // so the effect re-runs exactly when their content changes (not on every
    // new object identity). Referencing the raw objects in deps would loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, resolvedPath, ogTitle, ogDescription, ogImage, ogType, keywords, noindex, schemaKey, breadcrumbsKey]);
}
