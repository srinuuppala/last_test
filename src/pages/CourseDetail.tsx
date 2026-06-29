import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import { trackLead, trackBrochure } from "@/lib/analytics";
import { CourseFAQSchema } from "@/components/CourseFAQSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  GraduationCap,
  Layers,
  MessageCircle,
  Rocket,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  findCourse,
  syllabusBySlug,
  courses,
} from "@/data/courses";

const smoothReveal = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.2 },
  viewport: { once: true },
};

const CourseDetail = () => {
  const { slug } = useParams();

  const course = findCourse(slug || "");

  const title = course
    ? `${course.title} Course in Hyderabad | GloryTecks — ${course.duration} | 100% Placement Support`
    : "Course Not Found | GloryTecks";
  const description = course
    ? `Enroll in the best ${course.title} course in Hyderabad at GloryTecks Ameerpet. ${course.tagline}. ${course.duration} program with ${course.modules.length}+ modules, real-time projects, expert mentors & 100% placement assistance. Tools: ${course.tools.slice(0, 6).join(", ")}.`
    : "Course not found.";

  const courseKeywords = course
    ? `${course.title} course Hyderabad, ${course.title} training Hyderabad, best ${course.title} course Hyderabad, ${course.title} institute Hyderabad, ${course.title} certification Hyderabad, ${course.title} with placement Hyderabad, learn ${course.title} Hyderabad, ${course.title} near me, Glorytecks ${course.title}, ${course.tools.slice(0, 4).join(", ")} training Hyderabad`
    : "";

  useSEO({
    title,
    description,
    canonical: course ? `/courses/${course.slug}` : "/courses",
    keywords: courseKeywords,
    breadcrumbs: course
      ? [
          { name: "Courses", url: "/courses" },
          { name: `${course.title} Course`, url: `/courses/${course.slug}` },
        ]
      : [],
    schema: course
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `https://glorytecks.com/courses/${course.slug}#course`,
            "name": `${course.title} Course in Hyderabad`,
            "description": description,
            "url": `https://glorytecks.com/courses/${course.slug}`,
            "timeRequired": course.duration,
            "inLanguage": "en-IN",
            "teaches": course.modules,
            "coursePrerequisites": "Basic computer knowledge",
            "educationalLevel": "Beginner to Advanced",
            "about": { "@type": "Thing", "name": course.title },
            "provider": {
              "@type": "EducationalOrganization",
              "@id": "https://glorytecks.com/#organization",
              "name": "GloryTecks",
              "url": "https://glorytecks.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "603, Annapurna Block, Aditya Enclave",
                "addressLocality": "Ameerpet, Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500038",
                "addressCountry": "IN"
              }
            },
            "hasCourseInstance": [
              {
                "@type": "CourseInstance",
                "courseMode": "onsite",
                "location": {
                  "@type": "Place",
                  "name": "GloryTecks, Ameerpet, Hyderabad"
                },
                "inLanguage": "en-IN",
                "courseWorkload": course.duration,
                "offers": {
                  "@type": "Offer",
                  "category": "Paid",
                  "priceCurrency": "INR",
                  "availability": "https://schema.org/InStock"
                }
              },
              {
                "@type": "CourseInstance",
                "courseMode": "online",
                "inLanguage": "en-IN",
                "courseWorkload": course.duration,
                "offers": {
                  "@type": "Offer",
                  "category": "Paid",
                  "priceCurrency": "INR",
                  "availability": "https://schema.org/InStock"
                }
              }
            ]
          }
        ]
      : undefined,
  });

  if (!course) {
    return (
      <section className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="text-3xl font-bold">Course not found</h1>
        <p className="text-muted-foreground mt-3">The course you're looking for doesn't exist.</p>
        <Button asChild className="mt-6" variant="hero">
          <Link to="/courses">Browse Courses</Link>
        </Button>
      </section>
    );
  }

  return (
    <>
      {/* Inject course-specific FAQ schema for rich snippets */}
      <CourseFAQSchema
        courseTitle={course.title}
        courseSlug={course.slug}
        duration={course.duration}
      />

      <Breadcrumbs items={[{ name: "Courses", url: "/courses" }, { name: `${course.title} Course`, url: `/courses/${course.slug}` }]} />

      {/* HERO SECTION */}
      <motion.section className="bg-gradient-hero" {...smoothReveal}>
        <div className="container-px mx-auto max-w-7xl py-14 md:py-20 grid lg:grid-cols-3 gap-10 items-start">

          {/* LEFT CONTENT */}
          <motion.div className="lg:col-span-2 space-y-5" {...smoothReveal}>
            <div className="text-xs font-medium text-primary">{course.category}</div>

            <h1 className="text-3xl md:text-5xl font-bold">{course.title} Course in Hyderabad</h1>

            <p className="text-lg text-muted-foreground">{course.tagline}</p>

            <p className="text-foreground/80">{course.description}</p>

            <div className="flex flex-wrap gap-3 pt-2">

              {/* ENROLL BUTTON */}
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Enroll Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              {/* DOWNLOAD BROCHURE */}
              <Button asChild variant="outline" size="lg">
                <a
                  href={`/brochures/${course.slug}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackBrochure(course.slug)}
                >
                  Download Brochure
                </a>
              </Button>

              {/* TALK TO EXPERT */}
              <Button asChild variant="outline" size="lg" className="border-green-500/50 text-green-400 hover:bg-green-500/10 hover:text-green-300 hover:border-green-400">
                <a
                  href="https://wa.me/919908099980"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead("whatsapp", { source: "course_detail", course: course.slug })}
                >
                  <MessageCircle className="h-4 w-4" /> Talk To Expert
                </a>
              </Button>

            </div>
          </motion.div>

          {/* COURSE INFO CARD */}
          <motion.div className="rounded-2xl bg-card border border-border p-6 shadow-card space-y-4" {...smoothReveal}>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Duration</div>
                <div className="font-semibold">{course.duration}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Modules</div>
                <div className="font-semibold">{course.modules.length}+ topics</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Placement</div>
                <div className="font-semibold">100% Support</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Certification</div>
                <div className="font-semibold">Industry Recognized</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* COURSE CONTENT */}
      <motion.section className="container-px mx-auto max-w-7xl py-16 grid lg:grid-cols-2 gap-10" {...smoothReveal}>

        {/* SYLLABUS */}
        <motion.div className="rounded-2xl bg-card border border-border p-8 shadow-card" {...smoothReveal}>
          <div className="flex items-center gap-2 mb-4">
            <Layers className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Syllabus</h2>
          </div>

          {syllabusBySlug[course.slug] ? (
            <Accordion type="single" collapsible defaultValue="sec-0" className="space-y-3">
              {syllabusBySlug[course.slug].map((sec, i) => (
                <motion.div key={sec.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  viewport={{ once: true }}>
                  <AccordionItem value={`sec-${i}`} className="border-0">
                    <AccordionTrigger className="rounded-xl px-5 py-3 text-left font-semibold hover:no-underline bg-accent/70 text-foreground data-[state=open]:bg-gradient-primary data-[state=open]:text-primary-foreground data-[state=open]:shadow-elegant transition-smooth [&[data-state=open]>svg]:text-primary-foreground">
                      {sec.title}
                    </AccordionTrigger>
                    <AccordionContent className="px-5 pt-4 pb-2">
                      <ul className="space-y-2">
                        {sec.items.map((it) => (
                          <li key={it} className="flex gap-2 text-sm text-foreground/80">
                            <span className="text-primary mt-0.5">•</span>
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          ) : (
            <ol className="space-y-3">
              {course.modules.map((m, i) => (
                <motion.li key={m} className="flex gap-3"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  viewport={{ once: true }}>
                  <span className="h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-semibold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-foreground/80">{m}</span>
                </motion.li>
              ))}
            </ol>
          )}
        </motion.div>

        {/* TOOLS + PROJECTS */}
        <motion.div className="space-y-6" {...smoothReveal}>

          {/* TOOLS */}
          <motion.div className="rounded-2xl bg-card border border-border p-8 shadow-card" {...smoothReveal}>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Tools Covered</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {course.tools.map((t, i) => (
                <motion.span key={t}
                  className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                  viewport={{ once: true }}>
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* PROJECTS */}
          <motion.div className="rounded-2xl bg-card border border-border p-8 shadow-card" {...smoothReveal}>
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Projects Included</h2>
            </div>
            <ul className="space-y-2">
              {course.projects.map((p, i) => (
                <motion.li key={p} className="flex items-start gap-2 text-sm"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.12 }}
                  viewport={{ once: true }}>
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* PLACEMENT SUPPORT */}
      <motion.section className="container-px mx-auto max-w-7xl pb-20" {...smoothReveal}>
        <motion.div
          className="rounded-3xl bg-gradient-primary text-primary-foreground p-10 md:p-14 grid md:grid-cols-2 gap-6 items-center shadow-elegant"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Placement Support</h3>
            <p className="opacity-90 mt-2 max-w-xl">{course.placement}</p>
          </div>
          <div className="md:text-right">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Talk to a Counselor</Link>
            </Button>
          </div>
        </motion.div>
      </motion.section>
      {/* FREQUENTLY ASKED QUESTIONS (visible — matches FAQ schema) */}
      <motion.section className="container-px mx-auto max-w-4xl pb-20" {...smoothReveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          {course.title} Course in Hyderabad — Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {[
            {
              q: `Is the ${course.title} course at GloryTecks good for beginners?`,
              a: `Yes. The ${course.title} course at GloryTecks is designed for all levels — from complete beginners to experienced professionals. The curriculum starts with fundamentals and progressively covers advanced topics with hands-on, real-time projects.`,
            },
            {
              q: `Does the ${course.title} course provide placement assistance in Hyderabad?`,
              a: `Yes. GloryTecks provides 100% placement assistance for the ${course.title} course, including resume building, mock interviews, LinkedIn optimization, and referrals to hiring partners across Hyderabad and India.`,
            },
            {
              q: `How long is the ${course.title} course at GloryTecks Hyderabad?`,
              a: `The ${course.title} course at GloryTecks runs for ${course.duration}, with both weekday and weekend batches available for students and working professionals.`,
            },
            {
              q: `Is the ${course.title} course available online and offline?`,
              a: `Yes. GloryTecks offers the ${course.title} course in three formats — offline classroom training at the Ameerpet centre, live online training, and hybrid batches — with recorded session access for every learner.`,
            },
            {
              q: `What are the prerequisites and fees for the ${course.title} course?`,
              a: `Only basic computer knowledge is required to start. GloryTecks offers flexible fees with EMI options. Call +91 99080 99980 or visit the Ameerpet centre for the current fee structure, scholarships, and group discounts.`,
            },
          ].map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-foreground/80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.section>

      {/* RELATED COURSES (internal linking) */}
      <motion.section className="container-px mx-auto max-w-7xl pb-24" {...smoothReveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Related Courses in Hyderabad</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses
            .filter((c) => c.slug !== course.slug)
            .slice(0, 6)
            .map((c) => (
              <Link
                key={c.slug}
                to={`/courses/${c.slug}`}
                className="rounded-2xl bg-card border border-border p-5 shadow-card hover:border-primary/50 transition-smooth block"
              >
                <div className="text-xs text-primary mb-1">{c.category}</div>
                <div className="font-semibold">{c.title} Course in Hyderabad</div>
                <div className="text-sm text-muted-foreground mt-1">{c.tagline}</div>
                <span className="inline-flex items-center gap-1 text-sm text-primary mt-3">
                  View course <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
        </div>
      </motion.section>
    </>
  );
};

export default CourseDetail;