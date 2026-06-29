import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock, Briefcase, TrendingUp, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { findCourse, courses } from "@/data/courses";
import { findLanding, localities, careerInfo, urlCourseToken, locationLandings } from "@/data/locations";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1 },
  viewport: { once: true },
};

type LandingT = NonNullable<ReturnType<typeof findLanding>>;
type CourseT = NonNullable<ReturnType<typeof findCourse>>;
type LocalityT = (typeof localities)[string];

const LocationCourse = () => {
  const { landingSlug } = useParams();
  const landing = findLanding(landingSlug || "");
  const course = landing ? findCourse(landing.courseSlug) : undefined;
  const loc = landing ? localities[landing.localitySlug] : undefined;

  if (!landing || !course || !loc) {
    return (
      <section className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-muted-foreground mt-3">This course/location page doesn't exist.</p>
        <Button asChild className="mt-6" variant="hero">
          <Link to="/courses">Browse Courses</Link>
        </Button>
      </section>
    );
  }

  // All hooks live in the inner view, called unconditionally (rules-of-hooks).
  return <LocationCourseView landing={landing} course={course} loc={loc} />;
};

const LocationCourseView = ({
  landing,
  course,
  loc,
}: {
  landing: LandingT;
  course: CourseT;
  loc: LocalityT;
}) => {
  const career = careerInfo[course.slug];
  const title = `${course.title} Course in ${loc.name}, Hyderabad | GloryTecks — ${course.duration}`;
  const description = `${course.title} training in ${loc.name}, Hyderabad at GloryTecks. ${course.tagline}. ${course.duration}, real-time projects, expert mentors and 100% placement support. Book a free demo.`;
  const canonical = `/${landing.slug}`;

  const faqs: [string, string][] = [
    [
      `Where can I learn ${course.title} in ${loc.name}, Hyderabad?`,
      `GloryTecks offers the ${course.title} course for learners in ${loc.name} through live online batches and classroom training at the Ameerpet centre, near ${loc.nearby}.`,
    ],
    [
      `What is the duration and fee of the ${course.title} course?`,
      `The ${course.title} course runs for ${course.duration} with flexible EMI-based fees. Call +91 99080 99980 for the current fee structure and any ${loc.name} batch offers.`,
    ],
    [
      `Does GloryTecks provide placement support for ${loc.name} students?`,
      `Yes. ${course.placement}`,
    ],
    [
      `Is the ${course.title} course suitable for beginners and working professionals in ${loc.name}?`,
      `Yes. The ${course.title} course starts from fundamentals and is designed for freshers, students and working professionals, with weekday, weekend and online batches.`,
    ],
  ];

  // Other localities offering the same course (internal links)
  const sameCourseElsewhere = locationLandings.filter(
    (l) => l.courseSlug === course.slug && l.slug !== landing.slug
  );
  // Other priority courses at this locality (internal links)
  const otherCoursesHere = locationLandings.filter(
    (l) => l.localitySlug === landing.localitySlug && l.courseSlug !== course.slug
  );

  useSEO({
    title,
    description,
    canonical,
    keywords: `${course.title.toLowerCase()} course ${loc.name.toLowerCase()}, ${course.title.toLowerCase()} training ${loc.name.toLowerCase()}, ${course.title.toLowerCase()} course hyderabad`,
    breadcrumbs: [
      { name: "Courses", url: "/courses" },
      { name: `${course.title} in ${loc.name}`, url: canonical },
    ],
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `${course.title} Course in ${loc.name}, Hyderabad`,
        description,
        url: `https://glorytecks.com${canonical}`,
        timeRequired: course.duration,
        inLanguage: "en-IN",
        teaches: course.modules,
        about: { "@type": "Thing", name: course.title },
        provider: {
          "@type": "EducationalOrganization",
          "@id": "https://glorytecks.com/#organization",
          name: "GloryTecks",
          url: "https://glorytecks.com",
          areaServed: { "@type": "Place", name: `${loc.name}, Hyderabad` },
        },
        hasCourseInstance: [
          { "@type": "CourseInstance", courseMode: "onsite", location: { "@type": "Place", name: `GloryTecks, Ameerpet, Hyderabad (serving ${loc.name})` }, courseWorkload: course.duration },
          { "@type": "CourseInstance", courseMode: "online", courseWorkload: course.duration },
        ],
        offers: {
          "@type": "Offer",
          category: "Paid",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `https://glorytecks.com${canonical}`,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  });

  return (
    <>
      <Breadcrumbs items={[{ name: "Courses", url: "/courses" }, { name: `${course.title} in ${loc.name}`, url: canonical }]} />
      {/* HERO */}
      <motion.section className="bg-gradient-hero" {...reveal}>
        <div className="container-px mx-auto max-w-7xl py-14 md:py-20 space-y-5">
          <div className="section-label inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {loc.name}, Hyderabad
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            {course.title} Course in {loc.name}, Hyderabad
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">{loc.intro}</p>
          <p className="text-foreground/80 max-w-3xl">
            {course.description} {loc.context}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">Book a Free Demo <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-green-500/50 text-green-400 hover:bg-green-500/10 hover:text-green-300">
              <a href={`https://wa.me/919908099980?text=Hi%2C%20I'm%20interested%20in%20the%20${encodeURIComponent(course.title)}%20course%20in%20${encodeURIComponent(loc.name)}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+919908099980"><Phone className="h-4 w-4" /> +91 99080 99980</a>
            </Button>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-muted-foreground pt-2">
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {course.duration}</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 100% placement support</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Online & classroom batches</span>
          </div>
        </div>
      </motion.section>

      {/* WHY LEARN HERE */}
      <motion.section className="container-px mx-auto max-w-7xl py-14" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Why learn {course.title} in {loc.name}?
        </h2>
        <p className="text-foreground/80 max-w-4xl">
          {loc.context} GloryTecks combines industry-experienced trainers, real-time projects and dedicated
          placement support so learners near {loc.nearby} become job-ready for Hyderabad's growing technology
          job market.
        </p>
      </motion.section>

      {/* CURRICULUM HIGHLIGHTS */}
      <motion.section className="container-px mx-auto max-w-7xl pb-4" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{course.title} Course Curriculum</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {course.modules.slice(0, 10).map((m, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-foreground/90">{m}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Tools covered: {course.tools.slice(0, 12).join(", ")}.
        </p>
        <div className="mt-5">
          <Button asChild variant="outline">
            <Link to={`/courses/${course.slug}`}>
              View full {course.title} syllabus <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </motion.section>

      {/* CAREER & SALARY */}
      {career && (
        <motion.section className="container-px mx-auto max-w-7xl py-14" {...reveal}>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {course.title} Career Opportunities & Salaries in Hyderabad
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <div className="flex items-center gap-2 font-semibold mb-3"><Briefcase className="h-5 w-5 text-primary" /> Job Roles</div>
              <ul className="space-y-2">
                {career.roles.map((r) => (
                  <li key={r} className="flex items-center gap-2 text-foreground/90">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 font-semibold mb-3"><TrendingUp className="h-5 w-5 text-primary" /> Salary Range (Hyderabad)</div>
              <div className="space-y-2 text-foreground/90">
                <div className="flex justify-between rounded-lg bg-card border border-border px-4 py-2"><span>Fresher (0–1 yr)</span><span className="font-semibold">{career.fresher}</span></div>
                <div className="flex justify-between rounded-lg bg-card border border-border px-4 py-2"><span>Mid-level (2–5 yr)</span><span className="font-semibold">{career.mid}</span></div>
                <div className="flex justify-between rounded-lg bg-card border border-border px-4 py-2"><span>Senior (6+ yr)</span><span className="font-semibold">{career.senior}</span></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Indicative ranges based on Hyderabad market trends; actual pay varies by skills and employer.</p>
            </div>
          </div>
        </motion.section>
      )}

      {/* FAQ */}
      <motion.section className="container-px mx-auto max-w-4xl py-12" {...reveal}>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          {course.title} Course in {loc.name} — FAQs
        </h2>
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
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

      {/* INTERNAL LINKS */}
      <motion.section className="container-px mx-auto max-w-7xl pb-20 space-y-8" {...reveal}>
        {sameCourseElsewhere.length > 0 && (
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-4">{course.title} Course in Other Areas of Hyderabad</h2>
            <div className="flex flex-wrap gap-3">
              {sameCourseElsewhere.map((l) => (
                <Link key={l.slug} to={`/${l.slug}`} className="text-sm rounded-full border border-border bg-card px-4 py-2 hover:border-primary/50 transition-smooth">
                  {course.title} in {localities[l.localitySlug].name}
                </Link>
              ))}
            </div>
          </div>
        )}
        {otherCoursesHere.length > 0 && (
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-4">Other Courses in {loc.name}, Hyderabad</h2>
            <div className="flex flex-wrap gap-3">
              {otherCoursesHere.map((l) => (
                <Link key={l.slug} to={`/${l.slug}`} className="text-sm rounded-full border border-border bg-card px-4 py-2 hover:border-primary/50 transition-smooth">
                  {findCourse(l.courseSlug)?.title} in {loc.name}
                </Link>
              ))}
            </div>
          </div>
        )}
        <div className="rounded-3xl bg-gradient-primary text-primary-foreground p-10 md:p-14 grid md:grid-cols-2 gap-6 items-center shadow-elegant">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Start your {course.title} journey in {loc.name}</h2>
            <p className="opacity-90 mt-2 max-w-xl">Book a free demo, talk to a counsellor, and get a personalized learning and placement roadmap.</p>
          </div>
          <div className="md:text-right">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Book a Free Demo</Link>
            </Button>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default LocationCourse;
