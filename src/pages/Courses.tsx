import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";

import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  BarChart3,
  LayoutDashboard,
  Database,
  Workflow,
  Bot,
  FileCode2,
  ServerCog,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  courses,
  courseCategories,
} from "@/data/courses";

const smoothReveal = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.2 },
  viewport: { once: true },
};

const PageHeader = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => (
  <motion.section
    className="bg-gradient-hero"
    {...smoothReveal}
  >
    <div className="container-px mx-auto max-w-7xl py-14 md:py-20 text-center">

      <motion.h1
        className="text-3xl md:text-5xl font-bold"
        {...smoothReveal}
      >
        {title}
      </motion.h1>

      {subtitle && (
        <motion.p
          className="text-muted-foreground mt-3 max-w-2xl mx-auto"
          {...smoothReveal}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  </motion.section>
);

/* COURSE ICONS */
const courseIcons: Record<string, LucideIcon> = {
  "Generative AI": Sparkles,
  "Agentic AI": Bot,
  "MLOps": Workflow,
  "Data Science": BarChart3,
  "Data Analytics": LayoutDashboard,
  "Power BI": LayoutDashboard,
  "Data Engineering": Database,
  "Python": FileCode2,
  "Python Programming": FileCode2,
  "SQL": Database,
  "SQL Server": ServerCog,
};

const Courses = () => {
  useSEO({
    title: "All IT Courses in Hyderabad | GloryTecks — Data Science, AI, Python, Power BI, MLOps",
    description: "Browse all IT training courses at GloryTecks Hyderabad. Data Science, Generative AI, Agentic AI, MLOps, Python, Power BI, Data Analytics, Data Engineering & SQL Server — all with 100% placement support. Best software courses near Ameerpet & Kukatpally.",
    canonical: "/courses",
    keywords: "IT courses Hyderabad, data science course Hyderabad, generative AI course Hyderabad, agentic AI course Hyderabad, MLOps course Hyderabad, python course Hyderabad, power BI course Hyderabad, data engineering course Hyderabad, data analytics course Hyderabad, SQL server course Hyderabad, machine learning course Hyderabad, software courses Hyderabad, best IT courses Ameerpet, job oriented courses Hyderabad",
    breadcrumbs: [{ name: "Courses", url: "/courses" }],
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": "https://glorytecks.com/courses#webpage",
      "url": "https://glorytecks.com/courses",
      "name": "All IT Training Courses in Hyderabad | GloryTecks",
      "description": "Complete catalog of IT training courses at GloryTecks Hyderabad including Data Science, AI, Python, Power BI, MLOps, and more.",
      "isPartOf": { "@id": "https://glorytecks.com/#website" }
    },
  });

  const grouped = courseCategories.map((cat) => {
    const items = cat.items;

    return {
      label: cat.label,
      items,
    };
  });

  return (
    <>
      <PageHeader
        title="Explore Our Courses"
        subtitle="Industry-aligned programs designed with hiring partners. Pick a track and start building your career."
      />

      <motion.section
        className="container-px mx-auto max-w-7xl py-14 space-y-14"
        {...smoothReveal}
      >
        {grouped.map((g) => {
          const fullCourses = g.items
            .map((i) =>
              courses.find(
                (c) => c.slug === i.slug
              )
            )
            .filter(Boolean);

          if (!fullCourses.length)
            return null;

          return (
            <motion.div
              key={g.label}
              {...smoothReveal}
            >
              <motion.h2
                className="text-2xl font-bold mb-6"
                {...smoothReveal}
              >
                {g.label}
              </motion.h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {fullCourses.map(
                  (c, index) =>
                    c && (
                      <motion.div
                        key={c.slug}
                        initial={{
                          opacity: 0,
                          y: 80,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 1,
                          delay: index * 0.15,
                        }}
                        viewport={{
                          once: true,
                        }}
                      >
                        <Link
                          to={`/courses/${c.slug}`}
                          className="group rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-elegant transition-smooth block"
                        >
                          {/* ICON */}
                          <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-4">

                            {(() => {
                              const Icon =
                                courseIcons[
                                  c.title
                                ] ||
                                GraduationCap;

                              return (
                                <Icon className="h-6 w-6" />
                              );
                            })()}
                          </div>

                          {/* TITLE */}
                          <h3 className="font-semibold text-lg">
                            {c.title}
                          </h3>

                          {/* TAGLINE */}
                          <p className="text-sm text-muted-foreground mt-1">
                            {c.tagline}
                          </p>

                          {/* FOOTER */}
                          <div className="flex items-center justify-between mt-4 text-xs">
                            <span className="text-muted-foreground">
                              {c.duration}
                            </span>

                            <span className="text-primary font-medium flex items-center gap-1">
                              View details

                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    )
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.section>

      {/* SEO RICH-TEXT SECTION */}
      <section className="container-px mx-auto max-w-4xl py-12 border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-muted-foreground space-y-3 text-sm"
        >
          <h2 className="text-lg font-bold text-foreground">IT Courses in Hyderabad with Placement — GloryTecks</h2>
          <p>
            GloryTecks offers the most comprehensive range of job-oriented IT courses in Hyderabad with 100% placement
            assistance. Whether you are a fresher looking for the best Data Science course in Hyderabad, a working
            professional searching for a Generative AI course near Ameerpet, or a BTech graduate wanting the best
            Python programming course in Hyderabad — GloryTecks has a program tailored for your career goals.
          </p>
          <p>
            All courses are available as offline classroom training at our Ameerpet center, live online training,
            and hybrid batches. Weekend batches are available for working professionals. EMI options start from
            ₹1,999/month. Contact us at <strong>+91 9908099980</strong> or{" "}
            <Link to="/contact" className="text-primary hover:underline">fill out our enquiry form</Link> to
            get a free counseling session and course demo.
          </p>
        </motion.div>
      </section>
    </>
  );
};

export default Courses;

export { PageHeader };