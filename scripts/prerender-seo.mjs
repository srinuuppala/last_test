// Static SEO/GEO prerender (bundler-agnostic, runs AFTER `vite build`).
//
// For every known route it writes dist/<route>/index.html containing:
//   - the correct <title>, meta description, canonical and Open Graph/Twitter URLs
//   - route-specific JSON-LD (Course / FAQPage / BlogPosting / Breadcrumb)
//   - real, crawlable content inside #root (H1 + intro + key facts + FAQ)
// The SPA still hydrates normally for human visitors (React createRoot replaces
// the shell on mount), so design/UX is unchanged — but non-JS crawlers and AI
// engines (GPTBot, ClaudeBot, PerplexityBot, Gemini, Google AI) now receive a
// fully populated page instead of an empty <div id="root">.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "../dist");
const BASE = "https://glorytecks.com";

const { courses } = await import(pathToFileURL(path.join(__dirname, "../src/data/courses.ts")).href);
const { loadBlogModule } = await import(pathToFileURL(path.join(__dirname, "_bundle-blog.mjs")).href);
const blog = await loadBlogModule();
const { blogPosts, categories, getPostContent, blocksToHtml, collectFaq, authorById, getRecommendedCourse } = blog;
const { locationLandings, localities, careerInfo } = await import(pathToFileURL(path.join(__dirname, "../src/data/locations.ts")).href);
const { comparisons } = await import(pathToFileURL(path.join(__dirname, "../src/data/comparisons.ts")).href);
const { legalDocs } = await import(pathToFileURL(path.join(__dirname, "../src/data/legal.ts")).href);
const findCourse = (slug) => courses.find((c) => c.slug === slug);

// Honest Offer block for Course schema (no fabricated price — paid course,
// INR, in stock). Satisfies the recommended `offers` field for the Course
// rich result without claiming a specific amount.
const courseOffer = (pathname) => ({
  "@type": "Offer",
  category: "Paid",
  priceCurrency: "INR",
  availability: "https://schema.org/InStock",
  url: `${BASE}${pathname}`,
});

const template = readFileSync(path.join(DIST, "index.html"), "utf8");

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Remove page-specific JSON-LD (FAQPage / BreadcrumbList) from the homepage
// template so inner pages don't inherit homepage FAQs. Site-wide schema
// (EducationalOrganization, LocalBusiness, WebSite) is kept.
function stripPageSchema(html) {
  return html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (block) =>
    /"FAQPage"|"BreadcrumbList"/.test(block) ? "" : block
  );
}

function render({ pathname, title, description, h1, contentHtml, jsonld = [] }) {
  let html = stripPageSchema(template);
  const url = `${BASE}${pathname}`;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[\s\S]*?" \/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[\s\S]*?" \/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en-in" href="[\s\S]*?" \/>/,
    `<link rel="alternate" hreflang="en-in" href="${url}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[\s\S]*?" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`
  );
  html = html.replace(/<meta property="og:url" content="[\s\S]*?" \/>/, `<meta property="og:url" content="${url}" />`);
  html = html.replace(/<meta property="og:title" content="[\s\S]*?" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = html.replace(/<meta property="og:description" content="[\s\S]*?" \/>/, `<meta property="og:description" content="${esc(description)}" />`);
  html = html.replace(/<meta name="twitter:title" content="[\s\S]*?" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = html.replace(/<meta name="twitter:description" content="[\s\S]*?" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`);

  const schemaTags = jsonld
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n    ");
  html = html.replace("</head>", `    ${schemaTags}\n  </head>`);

  // Inject crawlable content into the root node (replaced by React on hydrate).
  // Styled to match the dark theme so there is no flash before React mounts.
  // Hidden from human visitors (no flash before React mounts); non-JS crawlers and
  // AI bots still read the text from the HTML source, and React removes it on mount.
  const shell = `<div id="seo-prerender" hidden aria-hidden="true" style="display:none"><h1>${esc(h1)}</h1>${contentHtml}</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${shell}</div>`);

  const outDir = pathname === "/" ? DIST : path.join(DIST, pathname);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, "index.html"), html);
  return pathname;
}

const breadcrumb = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${BASE}${it.url}`,
  })),
});

const written = [];

// ---- Homepage (inject content; keep existing homepage schema) ---------------
{
  const homeContent =
    `<p>GloryTecks is an IT training institute in Ameerpet, Hyderabad offering job-oriented Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, Data Engineering, Data Analytics and SQL Server courses with 100% placement support, for freshers and working professionals.</p>` +
    `<h2>Top IT Training Courses in Hyderabad</h2><ul>` +
    courses.map((c) => `<li><a href="/courses/${c.slug}">${esc(c.title)} Course in Hyderabad</a> — ${esc(c.tagline)}</li>`).join("") +
    `</ul>` +
    `<h2>Why choose GloryTecks in Hyderabad</h2><p>Expert industry mentors, real-time projects, online and classroom batches near Ameerpet Metro, and dedicated placement support including resume building and mock interviews.</p>`;
  let html = template; // do NOT strip — keep homepage FAQ + breadcrumb schema
  const shell = `<div id="seo-prerender" hidden aria-hidden="true" style="display:none"><h1>GloryTecks — IT Training Institute in Hyderabad (Data Science, AI & Python Courses)</h1>${homeContent}</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${shell}</div>`);
  writeFileSync(path.join(DIST, "index.html"), html);
  written.push("/");
}

// ---- Course pages -----------------------------------------------------------
for (const c of courses) {
  const pathname = `/courses/${c.slug}`;
  const title = `${c.title} Course in Hyderabad | GloryTecks — ${c.duration} | 100% Placement Support`;
  const description = `${c.title} training in Hyderabad at GloryTecks (Ameerpet). ${c.tagline}. ${c.duration}, real-time projects, expert mentors and 100% placement support. Book a free demo.`;
  const modules = (c.modules || []).slice(0, 8);
  const tools = (c.tools || []).slice(0, 10);
  const faqs = [
    [`Is the ${c.title} course at GloryTecks good for beginners?`, `Yes. The ${c.title} course is designed for all levels and starts from fundamentals before moving to advanced, project-based topics.`],
    [`Does the ${c.title} course provide placement assistance in Hyderabad?`, `Yes. GloryTecks provides 100% placement assistance including resume building, mock interviews and hiring-partner referrals across Hyderabad.`],
    [`How long is the ${c.title} course?`, `The ${c.title} course runs for ${c.duration}, with weekday and weekend batches.`],
    [`Is the ${c.title} course available online?`, `Yes — offline classroom training at Ameerpet, live online training and hybrid batches are available, with recorded sessions.`],
  ];
  const contentHtml =
    `<p>${esc(c.description)}</p>` +
    (modules.length ? `<h2>What you will learn</h2><ul>${modules.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : "") +
    (tools.length ? `<h2>Tools covered</h2><p>${tools.map(esc).join(", ")}</p>` : "") +
    `<h2>Placement support</h2><p>${esc(c.placement)}</p>` +
    `<h2>Frequently asked questions</h2>` +
    faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${c.title} Course in Hyderabad`,
    description,
    url: `${BASE}${pathname}`,
    timeRequired: c.duration,
    inLanguage: "en-IN",
    teaches: c.modules,
    about: { "@type": "Thing", name: c.title },
    educationalLevel: "Beginner to Advanced",
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${BASE}/#organization`,
      name: "GloryTecks",
      url: BASE,
    },
    hasCourseInstance: [
      { "@type": "CourseInstance", courseMode: "onsite", location: { "@type": "Place", name: "GloryTecks, Ameerpet, Hyderabad" }, courseWorkload: c.duration },
      { "@type": "CourseInstance", courseMode: "online", courseWorkload: c.duration },
    ],
    offers: courseOffer(pathname),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const bc = breadcrumb([{ name: "Home", url: "/" }, { name: "Courses", url: "/courses" }, { name: `${c.title} Course`, url: pathname }]);
  written.push(render({ pathname, title, description, h1: `${c.title} Course in Hyderabad`, contentHtml, jsonld: [courseSchema, faqSchema, bc] }));
}

// ---- Blog posts -------------------------------------------------------------
for (const p of blogPosts) {
  const pathname = `/blog/${p.slug}`;
  const title = `${p.title} | GloryTecks Blog`;
  const description = p.metaDescription || p.excerpt;
  const blocks = getPostContent(p);
  const body = blocksToHtml(blocks);
  const faqs = collectFaq(blocks);
  const author = authorById(p.author);
  const cat = categories.find((c) => c.slug === p.categorySlug);
  const wordCount = blocks
    .map((b) => (b.type === "paragraph" ? b.text.split(/\s+/).length : b.type === "list" ? b.items.join(" ").split(/\s+/).length : 0))
    .reduce((a, c) => a + c, 0);

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${BASE}${pathname}#blogposting`,
    headline: p.title,
    description,
    url: `${BASE}${pathname}`,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    wordCount,
    articleSection: p.category,
    inLanguage: "en-IN",
    image: `${BASE}/blog-assets/${p.categorySlug}-cover.svg`,
    author: author
      ? { "@type": "Person", name: author.name, description: author.role }
      : { "@type": "Organization", name: "GloryTecks" },
    publisher: { "@type": "Organization", name: "GloryTecks", url: BASE, logo: { "@type": "ImageObject", url: `${BASE}/favicon.ico` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}${pathname}` },
    keywords: (p.tags || []).join(", "),
    isPartOf: { "@id": `${BASE}/blog#webpage` },
  };
  const jsonld = [postSchema];
  if (faqs.length) {
    jsonld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${BASE}${pathname}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  jsonld.push(breadcrumb([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: p.category, url: `/blog/category/${p.categorySlug}` },
    { name: p.title, url: pathname },
  ]));
  written.push(render({ pathname, title, description, h1: p.title, contentHtml: body, jsonld }));
}

// ---- Blog category pages ----------------------------------------------------
for (const cat of categories) {
  const pathname = `/blog/category/${cat.slug}`;
  const posts = blogPosts.filter((p) => p.categorySlug === cat.slug);
  const title = `${cat.name} Blogs & Tutorials (${posts.length}+ Guides) | GloryTecks Hyderabad`;
  const description = `${cat.description} Browse ${posts.length}+ expert ${cat.name} guides, tutorials and interview questions from GloryTecks Hyderabad.`;
  const contentHtml =
    `<p>${esc(cat.description)}</p>` +
    `<h2>${esc(cat.name)} articles</h2><ul>` +
    posts.map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> — ${esc(p.excerpt)}</li>`).join("") +
    `</ul>`;
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${BASE}${pathname}#webpage`,
      url: `${BASE}${pathname}`,
      name: `${cat.name} Blogs — GloryTecks`,
      description: cat.description,
      isPartOf: { "@id": `${BASE}/blog#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: posts.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}/blog/${p.slug}`, name: p.title })),
    },
    breadcrumb([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: cat.name, url: pathname }]),
  ];
  written.push(render({ pathname, title, description, h1: `${cat.name} Guides & Tutorials`, contentHtml, jsonld }));
}

// ---- Location landing pages -------------------------------------------------
for (const landing of locationLandings) {
  const c = findCourse(landing.courseSlug);
  const loc = localities[landing.localitySlug];
  if (!c || !loc) continue;
  const pathname = `/${landing.slug}`;
  const title = `${c.title} Course in ${loc.name}, Hyderabad | GloryTecks — ${c.duration}`;
  const description = `${c.title} training in ${loc.name}, Hyderabad at GloryTecks. ${c.tagline}. ${c.duration}, real-time projects, expert mentors and 100% placement support. Book a free demo.`;
  const career = careerInfo[c.slug];
  const faqs = [
    [`Where can I learn ${c.title} in ${loc.name}, Hyderabad?`, `GloryTecks offers the ${c.title} course for learners in ${loc.name} through live online batches and classroom training at the Ameerpet centre, near ${loc.nearby}.`],
    [`What is the duration and fee of the ${c.title} course?`, `The ${c.title} course runs for ${c.duration} with flexible EMI-based fees. Call +91 99080 99980 for the current fee structure.`],
    [`Does GloryTecks provide placement support for ${loc.name} students?`, c.placement],
    [`Is the ${c.title} course suitable for beginners and working professionals in ${loc.name}?`, `Yes. The ${c.title} course starts from fundamentals and suits freshers, students and working professionals, with weekday, weekend and online batches.`],
  ];
  const contentHtml =
    `<p>${esc(loc.intro)}</p><p>${esc(c.description)} ${esc(loc.context)}</p>` +
    `<h2>Why learn ${esc(c.title)} in ${esc(loc.name)}?</h2><p>GloryTecks combines industry-experienced trainers, real-time projects and dedicated placement support so learners near ${esc(loc.nearby)} become job-ready.</p>` +
    `<h2>${esc(c.title)} Course Curriculum</h2><ul>${c.modules.slice(0, 10).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` +
    `<p>Tools covered: ${c.tools.slice(0, 12).map(esc).join(", ")}.</p>` +
    (career
      ? `<h2>${esc(c.title)} Career Opportunities & Salaries in Hyderabad</h2><p>Job roles: ${career.roles.map(esc).join(", ")}. Indicative Hyderabad salaries — fresher ${esc(career.fresher)}, mid-level ${esc(career.mid)}, senior ${esc(career.senior)}.</p>`
      : "") +
    `<h2>${esc(c.title)} Course in ${esc(loc.name)} — FAQs</h2>` +
    faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${c.title} Course in ${loc.name}, Hyderabad`,
    description,
    url: `${BASE}${pathname}`,
    timeRequired: c.duration,
    inLanguage: "en-IN",
    teaches: c.modules,
    about: { "@type": "Thing", name: c.title },
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${BASE}/#organization`,
      name: "GloryTecks",
      url: BASE,
      areaServed: { "@type": "Place", name: `${loc.name}, Hyderabad` },
    },
    hasCourseInstance: [
      { "@type": "CourseInstance", courseMode: "onsite", location: { "@type": "Place", name: `GloryTecks, Ameerpet, Hyderabad (serving ${loc.name})` }, courseWorkload: c.duration },
      { "@type": "CourseInstance", courseMode: "online", courseWorkload: c.duration },
    ],
    offers: courseOffer(pathname),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const bc = breadcrumb([{ name: "Home", url: "/" }, { name: "Courses", url: "/courses" }, { name: `${c.title} in ${loc.name}`, url: pathname }]);
  written.push(render({ pathname, title, description, h1: `${c.title} Course in ${loc.name}, Hyderabad`, contentHtml, jsonld: [courseSchema, faqSchema, bc] }));
}

// ---- Comparison pages -------------------------------------------------------
for (const cmp of comparisons) {
  const pathname = `/compare/${cmp.slug}`;
  const description = cmp.intro.length > 160 ? cmp.intro.slice(0, 157) + "..." : cmp.intro;
  const tableRows = cmp.rows
    .map((r) => `<tr><td>${esc(r.factor)}</td><td>${esc(r.a)}</td><td>${esc(r.b)}</td></tr>`)
    .join("");
  const contentHtml =
    `<p>${esc(cmp.intro)}</p>` +
    `<h2>${esc(cmp.itemA)} vs ${esc(cmp.itemB)} — Side by Side</h2>` +
    `<table><thead><tr><th>Factor</th><th>${esc(cmp.itemA)}</th><th>${esc(cmp.itemB)}</th></tr></thead><tbody>${tableRows}</tbody></table>` +
    `<h2>Which should you choose?</h2><p>${esc(cmp.verdict)}</p>` +
    `<h2>Learn these skills in Hyderabad</h2><ul>${cmp.relatedCourses.map((rc) => `<li><a href="/courses/${rc.slug}">${esc(rc.label)}</a></li>`).join("")}</ul>` +
    `<h2>${esc(cmp.itemA)} vs ${esc(cmp.itemB)} — FAQs</h2>` +
    cmp.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cmp.title,
    description,
    about: [
      { "@type": "Thing", name: cmp.itemA },
      { "@type": "Thing", name: cmp.itemB },
    ],
    author: { "@type": "Organization", name: "GloryTecks" },
    publisher: { "@type": "Organization", name: "GloryTecks", logo: { "@type": "ImageObject", url: `${BASE}/logo.png` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}${pathname}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cmp.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const bc = breadcrumb([{ name: "Home", url: "/" }, { name: "Compare", url: "/courses" }, { name: `${cmp.itemA} vs ${cmp.itemB}`, url: pathname }]);
  written.push(render({ pathname, title: cmp.metaTitle, description, h1: `${cmp.itemA} vs ${cmp.itemB}`, contentHtml, jsonld: [articleSchema, faqSchema, bc] }));
}

// ---- Key static pages -------------------------------------------------------
const staticDefs = [
  {
    pathname: "/courses",
    title: "IT Training Courses in Hyderabad | Data Science, AI, Python, Power BI | GloryTecks",
    description: "Explore GloryTecks IT training courses in Hyderabad — Data Science, Generative AI, Python, Power BI, Data Engineering, MLOps and SQL — with real-time projects and 100% placement support.",
    h1: "IT Training Courses in Hyderabad",
    contentHtml:
      `<p>GloryTecks offers job-oriented IT training in Hyderabad with expert mentors, real-time projects and placement support.</p><ul>` +
      courses.map((c) => `<li><a href="/courses/${c.slug}">${esc(c.title)} Course in Hyderabad</a> — ${esc(c.tagline)}</li>`).join("") +
      `</ul>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Courses", url: "/courses" }])],
  },
  {
    pathname: "/training-in-hyderabad",
    title: "IT Training Institute in Hyderabad (Ameerpet) | Data Science & AI Courses | GloryTecks",
    description: "GloryTecks is an IT training institute in Hyderabad located at Ameerpet, offering Data Science, AI, Python, Power BI and Data Engineering courses with 100% placement support.",
    h1: "IT Training Institute in Hyderabad — Ameerpet",
    contentHtml: `<p>GloryTecks is located at 603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad - 500038, near Ameerpet Metro Station. We train students and working professionals across Hyderabad — Ameerpet, Kukatpally, Madhapur, HITEC City, Gachibowli and Secunderabad — in Data Science, AI, Python, Power BI, Data Engineering and MLOps with 100% placement support.</p>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Training in Hyderabad", url: "/training-in-hyderabad" }])],
  },
  {
    pathname: "/about",
    title: "About GloryTecks | IT Training Institute in Hyderabad",
    description: "GloryTecks is a leading IT training institute in Hyderabad (Ameerpet) with expert mentors and a strong placement record in Data Science, AI and analytics.",
    h1: "About GloryTecks",
    contentHtml: `<p>GloryTecks is an IT training institute in Ameerpet, Hyderabad, focused on Data Science, Generative AI, Python, Power BI, Data Engineering and MLOps. Our trainers are working industry professionals, and our programs combine real-time projects with dedicated placement support.</p>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "About", url: "/about" }])],
  },
  {
    pathname: "/placements",
    title: "Placements | GloryTecks IT Training Institute Hyderabad",
    description: "GloryTecks placement support in Hyderabad — resume building, mock interviews, LinkedIn optimization and hiring-partner referrals for Data Science, AI and analytics roles.",
    h1: "GloryTecks Placements in Hyderabad",
    contentHtml: `<p>GloryTecks provides 100% placement assistance with dedicated career counselling, ATS-friendly resume preparation, mock interviews and referrals to hiring partners across Hyderabad's IT corridor.</p>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Placements", url: "/placements" }])],
  },
  {
    pathname: "/contact",
    title: "Contact GloryTecks | IT Training Institute Ameerpet, Hyderabad",
    description: "Contact GloryTecks, Ameerpet, Hyderabad. Call +91 99080 99980 or book a free demo for Data Science, AI, Python, Power BI and Data Engineering courses.",
    h1: "Contact GloryTecks",
    contentHtml: `<p>Visit GloryTecks at 603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad - 500038. Call +91 99080 99980 or book a free demo for any Data Science, AI, Python, Power BI or Data Engineering course.</p>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }])],
  },
  {
    pathname: "/blog",
    title: "GloryTecks Blog | 600+ Data Science, AI, Python & Cloud Career Guides (Hyderabad)",
    description: "Read 600+ GloryTecks guides on Data Science, Generative AI, Python, Power BI, MLOps, Data Engineering, AWS, GCP, Azure and careers — written for Hyderabad's tech job market.",
    h1: "GloryTecks Blog — 600+ IT Career Guides",
    contentHtml:
      `<p>Guides, roadmaps, salary insights, tutorials and interview questions on Data Science, Generative AI, Python, Power BI, MLOps, Data Engineering and cloud platforms for Hyderabad's tech job market.</p>` +
      `<h2>Browse by category</h2><ul>` +
      categories.map((c) => `<li><a href="/blog/category/${c.slug}">${esc(c.name)}</a> — ${esc(c.short)}</li>`).join("") +
      `</ul>` +
      categories
        .map(
          (c) =>
            `<h2>${esc(c.name)}</h2><ul>` +
            blogPosts
              .filter((p) => p.categorySlug === c.slug)
              .map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a></li>`)
              .join("") +
            `</ul>`,
        )
        .join(""),
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }])],
  },
  {
    pathname: "/resources",
    title: "Free Learning Resources | GloryTecks IT Training Hyderabad",
    description: "Free GloryTecks learning resources — interview questions, course material, video lectures, the Glory-AI assistant and LMS access for Data Science, AI, Python and Power BI learners.",
    h1: "GloryTecks Learning Resources",
    contentHtml:
      `<p>Free resources to support your learning at GloryTecks — interview preparation, course material, video lectures and AI-assisted study tools for Data Science, AI, Python, Power BI and analytics.</p>` +
      `<ul>` +
      `<li><a href="/resources/interview-questions">Interview Questions</a></li>` +
      `<li><a href="/resources/course-material">Course Material</a></li>` +
      `<li><a href="/resources/video-lectures">Video Lectures</a></li>` +
      `<li><a href="/resources/glory-ai">Glory-AI Assistant</a></li>` +
      `<li><a href="/resources/lms">LMS Access</a></li>` +
      `</ul>`,
    jsonld: [breadcrumb([{ name: "Home", url: "/" }, { name: "Resources", url: "/resources" }])],
  },
  {
    pathname: "/compare",
    title: "Course & Tool Comparisons | Data Science, Power BI, Python | GloryTecks Hyderabad",
    description: "Compare data and AI career paths and tools — Power BI vs Tableau, Data Science vs Data Analytics, Python vs R and more — to choose the right course in Hyderabad.",
    h1: "Course & Tool Comparisons",
    contentHtml:
      `<p>Side-by-side comparisons to help you choose the right course for Hyderabad's job market.</p><ul>` +
      comparisons.map((c) => `<li><a href="/compare/${c.slug}">${esc(c.itemA)} vs ${esc(c.itemB)}</a></li>`).join("") +
      `</ul>`,
    jsonld: [
      breadcrumb([{ name: "Home", url: "/" }, { name: "Compare", url: "/compare" }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "GloryTecks Course & Tool Comparisons",
        itemListElement: comparisons.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.itemA} vs ${c.itemB}`, url: `${BASE}/compare/${c.slug}` })),
      },
    ],
  },
];
for (const d of staticDefs) written.push(render(d));

// ---- Legal / trust pages ----------------------------------------------------
for (const doc of legalDocs) {
  const pathname = `/${doc.slug}`;
  const contentHtml =
    `<p>${esc(doc.intro)}</p>` +
    doc.sections
      .map(
        (s) =>
          `<h2>${esc(s.heading)}</h2>` +
          (s.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("") +
          (s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""),
      )
      .join("");
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE}${pathname}#webpage`,
    name: doc.title,
    description: doc.metaDescription,
    url: `${BASE}${pathname}`,
    dateModified: doc.updated,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${BASE}/#website` },
    publisher: { "@id": `${BASE}/#organization` },
  };
  const bc = breadcrumb([{ name: "Home", url: "/" }, { name: doc.title, url: pathname }]);
  written.push(
    render({
      pathname,
      title: doc.metaTitle,
      description: doc.metaDescription,
      h1: doc.title,
      contentHtml,
      jsonld: [webPage, bc],
    }),
  );
}

console.log(`[prerender] wrote ${written.length} static SEO pages:`);
written.forEach((p) => console.log("  " + p));
