import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, GitCompare } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { findComparison, comparisons } from "@/data/comparisons";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1 },
  viewport: { once: true },
};

type ComparisonT = NonNullable<ReturnType<typeof findComparison>>;

const Comparison = () => {
  const { slug } = useParams();
  const cmp = findComparison(slug || "");

  if (!cmp) {
    return (
      <section className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="text-3xl font-bold">Comparison not found</h1>
        <p className="text-muted-foreground mt-3">This comparison page doesn't exist.</p>
        <Button asChild className="mt-6" variant="hero">
          <Link to="/courses">Browse Courses</Link>
        </Button>
      </section>
    );
  }

  // Hooks live in the inner view, called unconditionally (rules-of-hooks).
  return <ComparisonView cmp={cmp} />;
};

const ComparisonView = ({ cmp }: { cmp: ComparisonT }) => {
  const canonical = `/compare/${cmp.slug}`;
  const description = cmp.intro.length > 160 ? cmp.intro.slice(0, 157) + "..." : cmp.intro;

  useSEO({
    title: cmp.metaTitle,
    description,
    canonical,
    keywords: `${cmp.itemA} vs ${cmp.itemB}, ${cmp.itemA.toLowerCase()} or ${cmp.itemB.toLowerCase()}, ${cmp.itemA.toLowerCase()} vs ${cmp.itemB.toLowerCase()} hyderabad`,
    breadcrumbs: [
      { name: "Compare", url: "/courses" },
      { name: `${cmp.itemA} vs ${cmp.itemB}`, url: canonical },
    ],
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: cmp.title,
        description,
        about: [
          { "@type": "Thing", name: cmp.itemA },
          { "@type": "Thing", name: cmp.itemB },
        ],
        author: { "@type": "Organization", name: "GloryTecks" },
        publisher: {
          "@type": "Organization",
          name: "GloryTecks",
          logo: { "@type": "ImageObject", url: "https://glorytecks.com/logo.png" },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": `https://glorytecks.com${canonical}` },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: cmp.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  });

  return (
    <>
      <Breadcrumbs items={[{ name: "Compare", url: "/compare" }, { name: `${cmp.itemA} vs ${cmp.itemB}`, url: canonical }]} />
      {/* HERO */}
      <motion.section className="bg-gradient-hero" {...reveal}>
        <div className="container-px mx-auto max-w-5xl py-14 md:py-20 space-y-5">
          <div className="section-label inline-flex items-center gap-1">
            <GitCompare className="h-3 w-3" /> Comparison
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            {cmp.itemA} vs {cmp.itemB}
          </h1>
          <p className="text-lg text-foreground/80 max-w-3xl">{cmp.intro}</p>
          <Button asChild variant="hero" size="lg">
            <Link to="/contact">Book a Free Demo <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </motion.section>

      {/* COMPARISON TABLE */}
      <motion.section className="container-px mx-auto max-w-5xl py-12" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          {cmp.itemA} vs {cmp.itemB} — Side by Side
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-card">
                <th className="text-left font-semibold p-4">Factor</th>
                <th className="text-left font-semibold p-4 text-primary">{cmp.itemA}</th>
                <th className="text-left font-semibold p-4">{cmp.itemB}</th>
              </tr>
            </thead>
            <tbody>
              {cmp.rows.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="p-4 font-medium text-foreground/90">{r.factor}</td>
                  <td className="p-4 text-foreground/80">{r.a}</td>
                  <td className="p-4 text-foreground/80">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* VERDICT */}
      <motion.section className="container-px mx-auto max-w-5xl pb-4" {...reveal}>
        <div className="rounded-2xl bg-card border border-border p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold mb-3">Which should you choose?</h2>
          <p className="text-foreground/85 leading-relaxed">{cmp.verdict}</p>
        </div>
      </motion.section>

      {/* RELATED COURSES */}
      <motion.section className="container-px mx-auto max-w-5xl py-12" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Learn These Skills in Hyderabad</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {cmp.relatedCourses.map((rc) => (
            <Link
              key={rc.slug}
              to={`/courses/${rc.slug}`}
              className="rounded-2xl bg-card border border-border p-5 shadow-card hover:border-primary/50 transition-smooth flex items-center justify-between gap-3"
            >
              <span className="font-semibold">{rc.label}</span>
              <ArrowRight className="h-4 w-4 text-primary shrink-0" />
            </Link>
          ))}
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section className="container-px mx-auto max-w-4xl pb-12" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          {cmp.itemA} vs {cmp.itemB} — FAQs
        </h2>
        <div className="space-y-3">
          {cmp.faqs.map(([q, a], i) => (
            <details key={i} className="rounded-xl bg-card border border-border p-4 group">
              <summary className="font-semibold text-foreground cursor-pointer list-none flex items-center justify-between">
                {q}
                <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="text-muted-foreground mt-3 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </motion.section>

      {/* MORE COMPARISONS */}
      <motion.section className="container-px mx-auto max-w-5xl pb-20" {...reveal}>
        <h2 className="text-xl md:text-2xl font-bold mb-4">More Comparisons</h2>
        <div className="flex flex-wrap gap-3">
          {comparisons
            .filter((c) => c.slug !== cmp.slug)
            .slice(0, 8)
            .map((c) => (
              <Link
                key={c.slug}
                to={`/compare/${c.slug}`}
                className="text-sm rounded-full border border-border bg-card px-4 py-2 hover:border-primary/50 transition-smooth"
              >
                {c.itemA} vs {c.itemB}
              </Link>
            ))}
        </div>
      </motion.section>
    </>
  );
};

export default Comparison;
