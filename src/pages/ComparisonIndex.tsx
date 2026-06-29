import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GitCompare, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { comparisons } from "@/data/comparisons";

const reveal = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.9 },
  viewport: { once: true },
};

const ComparisonIndex = () => {
  useSEO({
    title: "Course & Tool Comparisons | Data Science, Power BI, Python | GloryTecks Hyderabad",
    description:
      "Compare data and AI career paths and tools — Power BI vs Tableau, Data Science vs Data Analytics, Python vs R and more — to choose the right course in Hyderabad.",
    canonical: "/compare",
    breadcrumbs: [{ name: "Compare", url: "/compare" }],
    schema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "GloryTecks Course & Tool Comparisons",
      itemListElement: comparisons.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${c.itemA} vs ${c.itemB}`,
        url: `https://glorytecks.com/compare/${c.slug}`,
      })),
    },
  });

  return (
    <>
      <Breadcrumbs items={[{ name: "Compare", url: "/compare" }]} />
      <motion.section className="container-px mx-auto max-w-7xl py-12 md:py-16" {...reveal}>
        <div className="section-label inline-flex items-center gap-1 mb-3">
          <GitCompare className="h-3 w-3" /> Compare
        </div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">Course &amp; Tool Comparisons</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Not sure which path or tool to pick? These side-by-side comparisons help you choose the
          right course for Hyderabad's job market.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {comparisons.map((c) => (
            <Link
              key={c.slug}
              to={`/compare/${c.slug}`}
              className="rounded-2xl bg-card border border-border p-6 shadow-card hover:border-primary/50 transition-smooth block group"
            >
              <h2 className="text-lg font-bold">{c.itemA} vs {c.itemB}</h2>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-3">{c.intro}</p>
              <span className="inline-flex items-center gap-1 text-sm text-primary mt-4">
                Read comparison
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </motion.section>
    </>
  );
};

export default ComparisonIndex;
