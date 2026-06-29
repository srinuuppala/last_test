import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import {
  ArrowRight, Award, Briefcase, CheckCircle2, GraduationCap,
  Quote, Rocket, Users, Brain, Sparkles, BarChart3, LayoutDashboard,
  Database, Workflow, Bot, Star, Play, MapPin, Phone, Calendar,
  TrendingUp, Shield, Zap, Target, ChevronDown, ChevronRight,
  BookOpen, Clock, MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { blogHighlights } from "@/data/blog/highlights.generated";
import heroImg from "@/assets/hero.jpg";
import heroWebp from "@/assets/hero.webp";
import heroAvif from "@/assets/hero.avif";
import Picture from "@/components/Picture";
import DemoModal from "@/components/DemoModal";

/* ─── animation variants ─── */
const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true },
};

const stagger = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: i * 0.08 },
  viewport: { once: true },
});

/* ─── data ─── */
const stats = [
  { v: "3000+", l: "Students Trained", icon: Users },
  { v: "95%",   l: "Placement Rate",   icon: TrendingUp },
  { v: "500+",  l: "Hiring Partners",  icon: Briefcase },
  { v: "12+",   l: "Courses Offered",  icon: BookOpen },
];

const features = [
  { icon: GraduationCap, title: "Expert Trainers", desc: "10+ year industry professionals actively building real products — not just teachers." },
  { icon: Rocket,        title: "Real-time Projects", desc: "5+ production-grade capstone projects per course to build a job-winning portfolio." },
  { icon: Briefcase,     title: "100% Placement Support", desc: "Dedicated career cell, resume building, mock interviews & 500+ hiring partners." },
  { icon: Award,         title: "Industry Certifications", desc: "Globally recognized certificates that make your profile stand out to recruiters." },
  { icon: Zap,           title: "Live Doubt Sessions", desc: "Daily live sessions, recorded lectures & lifetime access to course material." },
  { icon: Shield,        title: "Small Batch Size", desc: "Max 15 students per batch for personal attention and better learning outcomes." },
];

const testimonials = [
  { name: "Pavan S.", role: "Data Scientist @ Fintech MNC", salary: "₹18 LPA", stars: 5, q: "GloryTecks completely transformed my career. The project-based curriculum and real industry mentors gave me confidence to crack top-company interviews within 3 months." },
  { name: "Sreedevi K.", role: "Gen AI Developer @ AI Startup", salary: "₹22 LPA", stars: 5, q: "The Generative AI course was phenomenal. RAG, LangChain, vector databases — all taught with hands-on projects. Got placed at an AI startup with a 22 LPA package!" },
  { name: "Abiram R.", role: "Cloud Engineer @ Global MNC", salary: "₹15 LPA", stars: 5, q: "Hands-on AWS labs, Docker, Kubernetes — everything was real-world focused. The placement team arranged 8 interviews and I landed an offer within the first week." },
  { name: "Krishna M.", role: "Data Analyst @ E-commerce Giant", salary: "₹12 LPA", stars: 5, q: "From zero Excel skills to a Data Analyst job in 4 months — GloryTecks made it possible. The Power BI and SQL training was top-notch." },
  { name: "Bhavana P.", role: "MLOps Engineer @ Tier-1 IT", salary: "₹19 LPA", stars: 5, q: "MLOps was exactly what companies wanted but nobody else was teaching. GloryTecks prepared me for exactly the right skills — Docker, Kubernetes, MLflow, CI/CD." },
  { name: "Ravi T.", role: "Python Developer @ Product Startup", salary: "₹14 LPA", stars: 5, q: "The trainers are genuinely working professionals. They bring real problems to class. After completing the Python course, I had a portfolio that impressed every interviewer." },
];

const companies = [
  "Google","Amazon","Microsoft","Infosys","TCS","Wipro",
  "Accenture","IBM","Oracle","Deloitte","Cognizant","HCL",
  "Capgemini","Tech Mahindra","Adobe","Salesforce","ServiceNow","SAP",
];

const courseIcons: Record<string, LucideIcon> = {
  "Generative AI": Sparkles, "Agentic AI": Bot, "MLOps": Workflow,
  "Data Science": BarChart3, "Data Analytics": LayoutDashboard,
  "Power BI": LayoutDashboard, "Data Engineering": Database,
  "Python Programming": Brain, "SQL Server": Database,
};

const trainers = [
  { name: "Rajesh Kumar", title: "Lead Data Science Trainer", exp: "12 Years", company: "Ex-Amazon", skills: ["Python", "ML", "Deep Learning"] },
  { name: "Priya Sharma", title: "Gen AI & LLM Expert", exp: "9 Years", company: "Ex-Microsoft", skills: ["LangChain", "RAG", "GPT"] },
  { name: "Arun Reddy", title: "Data Analytics Trainer", exp: "11 Years", company: "Ex-Deloitte", skills: ["Power BI", "SQL", "Tableau"] },
];

const roadmaps = [
  { course: "Data Science",       steps: ["Python & Statistics", "ML Algorithms", "Deep Learning", "NLP & Gen AI", "Projects & Placement"],         color: "from-blue-500/20 to-blue-600/5" },
  { course: "Generative AI",      steps: ["Python Basics", "LLM Fundamentals", "Prompt Engineering", "RAG & Agents", "Deployment"],                  color: "from-purple-500/20 to-purple-600/5" },
  { course: "Agentic AI",         steps: ["Python & LLMs", "Agent Frameworks", "Tool Use & Memory", "Multi-Agent Systems", "Production Deploy"],      color: "from-pink-500/20 to-pink-600/5" },
  { course: "Data Analytics",     steps: ["Excel & SQL", "Power BI", "Python Basics", "Dashboards", "Placement Ready"],                               color: "from-green-500/20 to-green-600/5" },
  { course: "Data Engineering",   steps: ["SQL & Python", "ETL Pipelines", "Apache Spark", "Cloud (AWS/Azure)", "Projects & Placement"],               color: "from-orange-500/20 to-orange-600/5" },
  { course: "MLOps",              steps: ["ML Basics", "Docker & Kubernetes", "CI/CD for ML", "MLflow & Monitoring", "Cloud Deployment"],              color: "from-cyan-500/20 to-cyan-600/5" },
  { course: "Power BI",           steps: ["Excel Basics", "Data Modeling", "DAX Formulas", "Reports & Dashboards", "Placement Ready"],                 color: "from-yellow-500/20 to-yellow-600/5" },
  { course: "SQL Server",         steps: ["SQL Basics", "Joins & Subqueries", "Stored Procedures", "Performance Tuning", "Projects & Placement"],      color: "from-red-500/20 to-red-600/5" },
  { course: "Python Programming", steps: ["Python Basics", "OOP Concepts", "Libraries (NumPy/Pandas)", "Web Scraping & APIs", "Projects & Placement"], color: "from-teal-500/20 to-teal-600/5" },
];

const faqs = [
  { q: "Who can join GloryTecks courses?", a: "Anyone from freshers to working professionals can join. We have batches designed for beginners, career switchers, and experienced professionals looking to upskill." },
  { q: "Do you provide placement assistance?", a: "Yes — 100% placement assistance. We have dedicated placement coordinators, conduct mock interviews, arrange company drives, and have 500+ hiring partners across India." },
  { q: "Are classes online or offline?", a: "Both! We offer live online classes via Zoom/Google Meet and in-person training at our Ameerpet, Hyderabad center. Recorded sessions are provided for all students." },
  { q: "What is the duration of the courses?", a: "Course durations range from 3 months (SQL Server, Power BI) to 6 months (Data Science). Flexible weekend and weekday batches are available." },
  { q: "Do I get a certificate after completion?", a: "Yes. You receive an industry-recognized GloryTecks completion certificate plus assistance in getting certifications from AWS, Google, Microsoft, and other platforms." },
  { q: "How much does it cost?", a: "Fee varies by course. We offer flexible EMI options starting from ₹1999/month, scholarship programs for deserving students, and corporate group discounts." },
];

const upcomingBatches = [
  { course: "Data Science",       date: "Jun 10, 2026", mode: "Online",  seats: 3 },
  { course: "Generative AI",      date: "Jun 12, 2026", mode: "Hybrid",  seats: 5 },
  { course: "Agentic AI",         date: "Jun 13, 2026", mode: "Online",  seats: 4 },
  { course: "Data Analytics",     date: "Jun 15, 2026", mode: "Online",  seats: 8 },
  { course: "Data Engineering",   date: "Jun 16, 2026", mode: "Hybrid",  seats: 6 },
  { course: "MLOps",              date: "Jun 17, 2026", mode: "Online",  seats: 5 },
  { course: "Power BI",           date: "Jun 18, 2026", mode: "Offline", seats: 7 },
  { course: "SQL Server",         date: "Jun 20, 2026", mode: "Online",  seats: 9 },
  { course: "Python Programming", date: "Jun 22, 2026", mode: "Hybrid",  seats: 6 },
];

/* ─── counter hook ─── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const steps = 60;
      const step = target / steps;
      const iv = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(iv); }
        else setCount(Math.floor(start));
      }, duration / steps);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return { count, ref };
}

function AnimatedStat({ value, label, icon: Icon }: { value: string; label: string; icon: LucideIcon }) {
  const num = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/\d/g, "");
  const { count, ref } = useCounter(num);
  return (
    <div ref={ref} className="text-center">
      <div className="flex items-center justify-center gap-1 mb-1">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="stat-number">{count}{suffix}</div>
      <div className="text-xs md:text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─── */
const Home = () => {
  const popular = courses.slice(0, 6);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoCourse, setDemoCourse] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeRoadmap, setActiveRoadmap] = useState(0);

  const openDemo = (course = "") => { setDemoCourse(course); setDemoOpen(true); };

  useSEO({
    title: "GloryTecks — Best IT Training Institute in Hyderabad | Data Science, AI, Python, Power BI Courses",
    description: "GloryTecks is Hyderabad's #1 IT training institute at Ameerpet. Enroll in Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, SQL Server & Data Engineering courses with 100% placement support. Real-time projects, expert mentors, free demo available!",
    canonical: "/",
    keywords: "best IT training institute Hyderabad, data science course Hyderabad, generative AI course Hyderabad, agentic AI course Hyderabad, python training Hyderabad, power BI training Hyderabad, MLOps course Hyderabad, data engineering Hyderabad, SQL server training Hyderabad, machine learning Hyderabad, Glorytecks, Glory Tecks, Glorytecks Ameerpet, top training institute Hyderabad, placement training Hyderabad, job oriented courses Hyderabad, courses for freshers Hyderabad",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://glorytecks.com/#webpage",
        "url": "https://glorytecks.com/",
        "name": "GloryTecks — Best IT Training Institute in Hyderabad",
        "description": "GloryTecks Hyderabad's top IT training institute offering Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, Data Engineering, Data Analytics, SQL Server courses with 100% placement.",
        "isPartOf": { "@id": "https://glorytecks.com/#website" },
        "about": { "@id": "https://glorytecks.com/#organization" },
        "breadcrumb": { "@id": "https://glorytecks.com/#breadcrumb" }
      }
    ],
  });

  return (
    <>
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} defaultCourse={demoCourse} />

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-hero min-h-[90vh] flex items-center">
        {/* Background particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-primary/5 animate-float"
              style={{ width: `${80 + i * 40}px`, height: `${80 + i * 40}px`, top: `${10 + i * 15}%`, left: `${5 + i * 15}%`, animationDelay: `${i * 0.7}s` }} />
          ))}
        </div>

        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* LEFT */}
          <motion.div className="space-y-7" {...reveal}>
            <div className="section-label">
              <MapPin className="h-3 w-3" /> Hyderabad's #1 IT Training Institute
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Launch Your{" "}
              <span className="gradient-text">Tech Career</span>{" "}
              with Hyderabad's Best Training
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Industry-aligned courses in Data Science, Gen AI, Python & Analytics — built
              for the <strong className="text-foreground">Hyderabad job market</strong>. Expert mentors, real projects, 100% placement.
            </p>

            <div className="flex flex-wrap gap-3">
              {["✅ 3000+ Students Placed", "⭐ 4.9/5 Google Rating", "🎓 100% Placement Support"].map(t => (
                <span key={t} className="text-xs bg-secondary border border-border px-3 py-1.5 rounded-full text-foreground/80">{t}</span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="hero" size="lg" onClick={() => openDemo()} className="animate-pulse-glow">
                <Calendar className="h-4 w-4" /> Book Free Demo
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/courses">
                  Explore Courses <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="text-muted-foreground">
                <a href="https://wa.me/919908099980" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 text-green-500" /> WhatsApp Us
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground pt-2">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No prior experience needed</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> EMI available</div>
            </div>
          </motion.div>

          {/* RIGHT — hero image */}
          <motion.div {...reveal} className="relative">
            <div className="absolute -inset-8 bg-gradient-primary opacity-15 blur-3xl rounded-full" />
            <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-elegant)]">
              <Picture avif={heroAvif} webp={heroWebp} fallback={heroImg} alt="GloryTecks IT training institute classroom at Ameerpet Hyderabad — Data Science, AI and Python courses" loading="eager" fetchPriority="high" width={1536} height={1024} className="w-full object-cover" />
              <div className="absolute bottom-4 left-4 glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-deep to-primary flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Average Salary Hike</div>
                  <div className="font-bold text-sm">3x — 5x <span className="text-primary">after course</span></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
          <ChevronDown className="h-5 w-5" />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════════ */}
      <motion.section className="container-px mx-auto max-w-7xl -mt-8 relative z-30" {...reveal}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-card rounded-2xl shadow-[var(--shadow-elegant)] border border-border p-6 md:p-8">
          {stats.map((s) => <AnimatedStat key={s.l} value={s.v} label={s.l} icon={s.icon} />)}
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════
          UPCOMING BATCHES TICKER
      ══════════════════════════════════════════ */}
      <div className="bg-primary/10 border-y border-primary/20 py-3 overflow-hidden ticker-wrap mt-12">
        <div className="flex gap-12 animate-ticker whitespace-nowrap">
          {[...upcomingBatches, ...upcomingBatches].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-sm">
              <span className="badge-success">NEW</span>
              <strong>{b.course}</strong> — {b.date} • {b.mode} • 
              <span className="text-primary font-semibold">{b.seats} seats left</span>
              <span className="text-muted-foreground mx-4">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          YOUTUBE VIDEO (autoplay, muted, loop)
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-4xl py-16">
        <div className="relative w-full rounded-2xl overflow-hidden border border-border shadow-2xl" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/aj1u0IiVZpI?autoplay=0&mute=1&loop=1&playlist=aj1u0IiVZpI&controls=0&modestbranding=1&rel=0"
            title="GloryTecks IT Training Institute Hyderabad — Introduction Video"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          POPULAR COURSES
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <motion.div className="flex items-end justify-between mb-10 flex-wrap gap-4" {...reveal}>
          <div>
            <div className="section-label"><BookOpen className="h-3 w-3" /> Our Courses</div>
            <h2 className="text-3xl md:text-4xl font-bold">Industry-Ready IT Courses in Hyderabad</h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Designed with hiring managers. Built for Hyderabad's job market.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/courses" className="flex items-center gap-2">View All Courses <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((c, i) => {
            const Icon = courseIcons[c.title] || GraduationCap;
            return (
              <motion.div key={c.slug} {...stagger(i)}>
                <div className="group rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] card-hover flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary-deep to-primary text-primary-foreground flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {c.duration}
                    </span>
                  </div>
                  <div className="text-xs text-primary font-medium mb-1">{c.category}</div>
                  <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{c.tagline}</p>

                  <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 flex-wrap">
                    <span className="badge-success">✓ 100% Placement</span>
                    <span className="text-xs text-muted-foreground">{c.modules.length}+ modules</span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button asChild variant="soft" size="sm" className="flex-1">
                      <Link to={`/courses/${c.slug}`}>View Details <ChevronRight className="h-3 w-3" /></Link>
                    </Button>
                    <Button size="sm" variant="hero" onClick={() => openDemo(c.title)}>
                      Free Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <motion.div className="text-center max-w-2xl mx-auto mb-14" {...reveal}>
            <div className="section-label"><Target className="h-3 w-3" /> Why GloryTecks</div>
            <h2 className="text-3xl md:text-4xl font-bold">Why GloryTecks is Hyderabad's Best IT Training Institute</h2>
            <p className="text-muted-foreground mt-3">
              We don't just teach — we transform careers with a proven system.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} {...stagger(i)}
                className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] card-hover flex gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LEARNING ROADMAPS
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <motion.div className="text-center max-w-2xl mx-auto mb-12" {...reveal}>
          <div className="section-label"><Workflow className="h-3 w-3" /> Learning Path</div>
          <h2 className="text-3xl md:text-4xl font-bold">Your Step-by-Step Roadmap</h2>
          <p className="text-muted-foreground mt-3">From zero to job-ready. Here's exactly what you'll learn.</p>
        </motion.div>
        <div className="flex gap-3 justify-center mb-8 flex-wrap">
          {roadmaps.map((r, i) => (
            <button key={i} onClick={() => setActiveRoadmap(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeRoadmap === i ? "bg-primary text-primary-foreground shadow-[var(--shadow-elegant)]" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              {r.course}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeRoadmap}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className={`rounded-2xl border border-border p-8 bg-gradient-to-br ${roadmaps[activeRoadmap].color} backdrop-blur`}>
            <div className="flex flex-wrap gap-3 justify-center">
              {roadmaps[activeRoadmap].steps.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-3">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                    <span className="text-sm font-medium">{step}</span>
                  </div>
                  {i < roadmaps[activeRoadmap].steps.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="hero" onClick={() => openDemo(roadmaps[activeRoadmap].course)}>
                Start This Roadmap — Free Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ══════════════════════════════════════════
          MEET OUR TRAINERS
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" {...reveal}>
            <div className="section-label"><Users className="h-3 w-3" /> Meet The Team</div>
            <h2 className="text-3xl md:text-4xl font-bold">Learn from Industry Experts</h2>
            <p className="text-muted-foreground mt-3">Not just academics — real professionals from top companies.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {trainers.map((t, i) => (
              <motion.div key={t.name} {...stagger(i)}
                className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] card-hover text-center">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary-deep to-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {t.name[0]}
                </div>
                <h3 className="font-bold text-lg">{t.name}</h3>
                <p className="text-sm text-primary font-medium mt-1">{t.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.company} • {t.exp} Experience</p>
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  {t.skills.map(s => (
                    <span key={s} className="text-xs bg-secondary border border-border px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PLACEMENTS / HIRING PARTNERS
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <motion.div className="text-center max-w-2xl mx-auto mb-10" {...reveal}>
          <div className="section-label"><Briefcase className="h-3 w-3" /> Placements</div>
          <h2 className="text-3xl md:text-4xl font-bold">GloryTecks Students Work At Top Companies</h2>
          <p className="text-muted-foreground mt-3">500+ companies actively hire GloryTecks graduates.</p>
        </motion.div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {companies.map((co, i) => (
            <motion.div key={co} {...stagger(i)}
              className="h-16 rounded-xl bg-secondary border border-border flex items-center justify-center text-secondary-foreground font-semibold text-xs card-hover">
              {co}
            </motion.div>
          ))}
        </div>
        <motion.div className="mt-8 text-center" {...reveal}>
          <Button asChild variant="outline">
            <Link to="/placements">View Placement Records <ArrowRight className="h-4 w-4 ml-1" /></Link>
          </Button>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" {...reveal}>
            <div className="section-label"><Star className="h-3 w-3" /> Student Stories</div>
            <h2 className="text-3xl md:text-4xl font-bold">Real Results. Real Careers.</h2>
            <p className="text-muted-foreground mt-3">Join 3000+ professionals who transformed their lives with GloryTecks.</p>
            <div className="flex items-center justify-center gap-2 mt-4">
              {[1,2,3,4,5].map(s => <Star key={s} className="h-5 w-5 fill-yellow-400 text-yellow-400" />)}
              <span className="font-bold ml-1">4.9/5</span>
              <span className="text-muted-foreground text-sm">from 500+ Google reviews</span>
            </div>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} {...stagger(i)}
                className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] card-hover flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map(s => <Star key={s} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <Quote className="h-6 w-6 text-primary mb-2 flex-shrink-0" />
                <p className="text-sm text-foreground/80 leading-relaxed flex-1">"{t.q}"</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-deep to-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                  <div className="badge-success text-xs">{t.salary}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="mt-10 text-center" {...reveal}>
            <a href="https://www.youtube.com/@glorytecks" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-3 bg-card border border-border rounded-2xl px-6 py-4 hover:border-primary/40 transition-all card-hover">
              <div className="h-12 w-12 rounded-full bg-red-600 flex items-center justify-center">
                <Play className="h-5 w-5 text-white fill-white ml-0.5" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Watch Student Testimonials</div>
                <div className="text-sm text-muted-foreground">50+ video success stories on YouTube</div>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LOCATION / MAP
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <motion.div className="grid lg:grid-cols-2 gap-10 items-center" {...reveal}>
          <div>
            <div className="section-label"><MapPin className="h-3 w-3" /> Visit Us</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Best Data Science Training in<br />
              <span className="gradient-text">Ameerpet, Hyderabad</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Located at <strong className="text-foreground">Ameerpet</strong> — Hyderabad's IT training hub. Easily accessible from all areas of Hyderabad.
              Just 2 minutes walk from Ameerpet Metro Station.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm">603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad – 500038</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+919908099980" className="text-sm hover:text-primary transition-colors">+91 9908099980</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm">Mon–Sat: 8AM – 9PM | Sunday: 9AM – 5PM</span>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Button variant="hero" onClick={() => openDemo()}>Book Free Demo</Button>
              <Button asChild variant="outline">
                <a href="https://maps.app.goo.gl/oCUrDQA4QUp22E8B6" target="_blank" rel="noreferrer">
                  Get Directions <ArrowRight className="h-4 w-4 ml-1" />
                </a>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-card)] h-[350px]">
            <iframe
              title="GloryTecks Location — Ameerpet Hyderabad"
              src="https://maps.google.com/maps?q=17.436744359022256,78.44500145445313&z=17&output=embed"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          FAQS
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-4xl">
          <motion.div className="text-center mb-12" {...reveal}>
            <div className="section-label">FAQs</div>
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions — GloryTecks IT Courses Hyderabad</h2>
            <p className="text-muted-foreground mt-3">Everything you want to know before enrolling.</p>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} {...stagger(i)}
                className="rounded-2xl bg-card border border-border overflow-hidden shadow-[var(--shadow-card)]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4">
                  <span className="font-semibold text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-primary flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          UPCOMING BATCHES
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-16">
        <motion.div className="text-center mb-10" {...reveal}>
          <div className="section-label"><Calendar className="h-3 w-3" /> Upcoming Batches</div>
          <h2 className="text-3xl font-bold">Enroll Before Seats Fill Up</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingBatches.map((b, i) => (
            <motion.div key={i} {...stagger(i)}
              className="rounded-2xl bg-card border border-border p-5 shadow-[var(--shadow-card)] card-hover">
              <div className="text-primary font-bold mb-1">{b.course}</div>
              <div className="text-sm text-muted-foreground mb-1">{b.date}</div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs bg-secondary px-2 py-1 rounded-full">{b.mode}</span>
                <span className="badge-success">{b.seats} seats left</span>
              </div>
              <Button className="w-full mt-3" size="sm" variant="hero" onClick={() => openDemo(b.course)}>
                Reserve Seat
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          BLOG PREVIEW
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <motion.div className="flex items-end justify-between mb-10 flex-wrap gap-4" {...reveal}>
            <div>
              <div className="section-label"><BookOpen className="h-3 w-3" /> Free Resources</div>
              <h2 className="text-3xl md:text-4xl font-bold">Latest Tech Career Guides</h2>
              <p className="text-muted-foreground mt-2">Free articles to help you navigate your IT career journey.</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/blog">View All Articles <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {blogHighlights.slice(0, 3).map((post, i) => (
              <motion.div key={post.slug} {...stagger(i)}>
                <Link to={`/blog/${post.slug}`} className="group rounded-2xl bg-card border border-border p-5 shadow-[var(--shadow-card)] card-hover block h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full">{post.category}</span>
                    <span className="text-xs text-muted-foreground">{post.readTime} read</span>
                  </div>
                  <h3 className="font-bold leading-snug group-hover:text-primary transition-colors line-clamp-3">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
                  <div className="mt-4 text-xs text-primary font-medium flex items-center gap-1">Read article <ArrowRight className="h-3 w-3" /></div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <motion.div
          className="rounded-3xl bg-gradient-to-br from-primary-deep via-primary to-primary-glow text-primary-foreground p-10 md:p-16 text-center shadow-[var(--shadow-elegant)] relative overflow-hidden"
          {...reveal}
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="relative">
            <div className="section-label bg-white/20 border-white/30 text-white mx-auto w-fit mb-4">
              🎓 Limited Seats Available
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Ready to Launch Your Tech Career?
            </h2>
            <p className="max-w-xl mx-auto opacity-90 mb-8 text-lg">
              Join 3000+ students who got placed at top companies after training at GloryTecks Hyderabad.
              Book your free demo class today — no commitment required.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" className="font-bold" onClick={() => openDemo()}>
                <Calendar className="h-5 w-5 mr-2" /> Book Free Demo Class
              </Button>
              <Button asChild size="lg" className="bg-white/10 border border-white/30 text-white hover:bg-white/20">
                <a href="https://wa.me/919908099980" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5 mr-2 text-green-400" /> WhatsApp Us Now
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm opacity-75">
              📞 Call: +91 9908099980 | 📍 Ameerpet, Hyderabad | ⏰ Mon–Sat 8AM–9PM
            </p>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          SEO RICH-TEXT SECTION — Keywords for crawlers, readable for users
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-4xl py-16 border-t border-border">
        <motion.div {...reveal} className="prose prose-sm max-w-none text-muted-foreground space-y-4">
          <h2 className="text-xl font-bold text-foreground">Best IT Training Institute in Hyderabad — GloryTecks</h2>
          <p>
            GloryTecks is Hyderabad's most trusted IT training institute, located at Ameerpet — the hub of software
            coaching centers in Telangana. We specialize in job-oriented, industry-aligned courses for freshers,
            graduates, BTech students, and working professionals looking to upskill or switch careers into high-demand
            technology roles.
          </p>
          <h3 className="text-base font-semibold text-foreground">Top Courses at GloryTecks Hyderabad</h3>
          <p>
            Our flagship programs include the{" "}
            <Link to="/courses/data-science" className="text-primary hover:underline font-medium">Data Science course in Hyderabad</Link>,{" "}
            <Link to="/courses/gen-ai" className="text-primary hover:underline font-medium">Generative AI course in Hyderabad</Link>,{" "}
            <Link to="/courses/agentic-ai" className="text-primary hover:underline font-medium">Agentic AI course in Hyderabad</Link>,{" "}
            <Link to="/courses/python-programming" className="text-primary hover:underline font-medium">Python programming course in Hyderabad</Link>,{" "}
            <Link to="/courses/power-bi" className="text-primary hover:underline font-medium">Power BI course in Hyderabad</Link>,{" "}
            <Link to="/courses/mlops" className="text-primary hover:underline font-medium">MLOps course in Hyderabad</Link>,{" "}
            <Link to="/courses/data-engineering" className="text-primary hover:underline font-medium">Data Engineering course in Hyderabad</Link>,{" "}
            <Link to="/courses/data-analytics" className="text-primary hover:underline font-medium">Data Analytics course in Hyderabad</Link>, and{" "}
            <Link to="/courses/sql-server" className="text-primary hover:underline font-medium">SQL Server course in Hyderabad</Link>.
            All programs are available in both online and offline (classroom) formats with weekend and weekday batches.
          </p>
          <h3 className="text-base font-semibold text-foreground">Why Students Choose GloryTecks Near Ameerpet &amp; Kukatpally</h3>
          <p>
            Students searching for the best software training institute near Hyderabad, coaching center near Ameerpet Metro,
            or job-oriented courses for freshers consistently choose GloryTecks for our 4.9/5 rating, 95% placement rate,
            and 3000+ successful alumni placed at companies including Google, Amazon, Microsoft, Infosys, TCS, Wipro,
            Deloitte, and 500+ other hiring partners. Our courses come with real-time projects, industry certifications,
            mock interviews, resume building, and dedicated placement drives.
          </p>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          VISIBLE FAQ SECTION (matches FAQPage schema in index.html)
      ══════════════════════════════════════════ */}
      <section className="container-px mx-auto max-w-4xl py-16 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          Frequently Asked Questions — GloryTecks Hyderabad
        </h2>
        <div className="space-y-3">
          {[
            ["What is GloryTecks and where is it located?", "GloryTecks is an IT training institute located at 603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad - 500038. We offer Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, Data Engineering, Data Analytics and SQL Server training with placement support."],
            ["Which courses does GloryTecks offer in Hyderabad?", "GloryTecks offers Data Science, Generative AI, Agentic AI, Python programming, Power BI, MLOps, Data Engineering, Data Analytics, Machine Learning and SQL Server courses in Hyderabad, in both online and classroom formats."],
            ["Does GloryTecks provide placement assistance?", "Yes. GloryTecks provides 100% placement assistance including dedicated career counsellors, ATS-friendly resume building, LinkedIn optimization, mock interviews and referrals to hiring partners across Hyderabad."],
            ["Does GloryTecks offer online training?", "Yes. GloryTecks offers live online classes, recorded session access and in-person classroom training at the Ameerpet centre, with weekend and weekday batches for students and working professionals."],
            ["What is the fee structure at GloryTecks?", "GloryTecks offers flexible fees with EMI options. Course fees vary by program — call +91 99080 99980 or visit the Ameerpet centre for the latest fee structure, scholarships and discounts."],
            ["Are GloryTecks courses suitable for freshers and working professionals?", "Yes. Courses are open to freshers, graduates, BTech and degree students, and working professionals. Specialized batches are designed for beginners, career switchers and experienced professionals."],
            ["Does GloryTecks offer certification courses?", "Yes. GloryTecks issues course-completion certificates and helps students prepare for global certifications from AWS, Google and Microsoft in Data Science, AI, Python, Power BI and MLOps."],
            ["How do I book a free demo at GloryTecks?", "Call or WhatsApp +91 99080 99980, or use the contact form on the website to book a free demo class for any GloryTecks course in Hyderabad."],
          ].map(([q, a], i) => (
            <details
              key={i}
              className="rounded-xl bg-card border border-border p-4 group"
            >
              <summary className="font-semibold text-foreground cursor-pointer list-none flex items-center justify-between">
                {q}
                <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="text-muted-foreground mt-3 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;