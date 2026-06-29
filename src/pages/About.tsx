import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";

import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Users,
  Briefcase,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";

/* LOCAL IMAGES */
import about1 from "@/assets/about1.jpg";
import about1Webp from "@/assets/about1.webp";
import about1Avif from "@/assets/about1.avif";
import about2 from "@/assets/about2.jpeg";
import about2Webp from "@/assets/about2.webp";
import about2Avif from "@/assets/about2.avif";
import Picture from "@/components/Picture";

const smoothReveal = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.2 },
  viewport: { once: true },
};

const About = () => {
  useSEO({
    title: "About GloryTecks | Best IT Training Institute in Hyderabad | Data Science & AI Experts",
    description: "Learn about GloryTecks — Hyderabad's top IT training institute at Ameerpet with 10+ expert mentors, real-time projects, 3000+ students placed, and 100% placement support for Data Science, AI, Python, Power BI & more courses.",
    canonical: "/about",
    keywords: "about GloryTecks, GloryTecks Hyderabad, best IT training institute Hyderabad, IT training institute Ameerpet, data science institute Hyderabad, AI training Hyderabad, software training Hyderabad, placement training Hyderabad",
    breadcrumbs: [{ name: "About", url: "/about" }],
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://glorytecks.com/about#webpage",
      "url": "https://glorytecks.com/about",
      "name": "About GloryTecks | Best IT Training Institute in Hyderabad",
      "description": "GloryTecks is Hyderabad's leading IT training institute specializing in Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, and Data Engineering.",
      "isPartOf": { "@id": "https://glorytecks.com/#website" }
    },
  });

  return (
    <>
      {/* HERO */}
      <motion.section
        className="bg-gradient-hero"
        {...smoothReveal}
      >
        <div className="container-px mx-auto max-w-7xl py-20 grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div {...smoothReveal}>
            <div className="text-primary font-medium mb-3">
              About GloryTecks
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Shaping Careers.
              <br />
              Building Futures.
            </h1>

            <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
              At GloryTecks, we don’t just teach technology —
              we build careers. We help students and working
              professionals become industry-ready with real-time
              training, projects, mentorship, and placement support.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button asChild variant="hero" size="lg">
                <Link to="/courses">
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg">
                <Link to="/contact">
                  Talk to Counselor
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div {...smoothReveal}>
            <Picture
              avif={about1Avif}
              webp={about1Webp}
              fallback={about1}
              alt="GloryTecks IT training institute Hyderabad — expert-led classroom training for Data Science and AI courses"
              loading="lazy"
              width={1200}
              height={800}
              className="rounded-3xl shadow-elegant w-full h-[500px] object-cover border border-border"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* WHO WE ARE */}
      <motion.section
        className="container-px mx-auto max-w-7xl py-20"
        {...smoothReveal}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <motion.div {...smoothReveal}>
            <Picture
              avif={about2Avif}
              webp={about2Webp}
              fallback={about2}
              alt="GloryTecks expert trainers and mentors — industry professionals teaching Data Science, AI, Python in Hyderabad"
              loading="lazy"
              width={1200}
              height={800}
              className="rounded-3xl shadow-card w-full h-[500px] object-cover border border-border"
            />
          </motion.div>

          {/* CONTENT */}
          <motion.div {...smoothReveal}>
            <div className="text-primary font-medium mb-3">
              Who We Are
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Learn From Industry Experts
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              GloryTecks was founded with one mission —
              bridging the gap between academic learning
              and real-world industry requirements.
            </p>

            <div className="space-y-4">
              {[
                "Real-time industry projects",
                "Hands-on practical training",
                "Placement assistance",
                "Experienced mentors",
                "Industry-recognized certifications",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                >
                  <CheckCircle2 className="h-5 w-5 text-primary" />

                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* STATS */}
      <motion.section
        className="bg-gradient-soft py-20"
        {...smoothReveal}
      >
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon: Users,
                value: "3000+",
                label: "Students Trained",
              },
              {
                icon: GraduationCap,
                value: "10+",
                label: "Courses",
              },
              {
                icon: Briefcase,
                value: "95%",
                label: "Placement Support",
              },
              {
                icon: Award,
                value: "100%",
                label: "Practical Learning",
              },
            ].map((s, index) => (
              <motion.div
                key={s.label}
                className="rounded-2xl bg-card border border-border p-8 text-center shadow-card transition-smooth"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
              >
                <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center mx-auto mb-4">
                  <s.icon className="h-7 w-7" />
                </div>

                <div className="text-3xl font-bold gradient-text">
                  {s.value}
                </div>

                <div className="text-muted-foreground mt-2">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="container-px mx-auto max-w-7xl py-20"
        {...smoothReveal}
      >
        <motion.div
          className="rounded-3xl bg-gradient-primary text-primary-foreground p-10 md:p-16 text-center shadow-elegant"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Start Your Tech Career Today
          </h2>

          <p className="mt-4 max-w-2xl mx-auto opacity-90">
            Join GloryTecks and become industry-ready with
            real-world skills and placement-focused learning.
          </p>

          <div className="mt-8">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">
                Get Started
              </Link>
            </Button>
          </div>
        </motion.div>
      </motion.section>
    </>
  );
};

export default About;