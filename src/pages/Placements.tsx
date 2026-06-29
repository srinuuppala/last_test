import { Briefcase, TrendingUp, Users, Star, ArrowRight, Award } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHeader } from "./Courses";
import { useSEO } from "@/hooks/useSEO";

const smoothReveal = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true } };

const companies = ["Google","Amazon","Microsoft","Infosys","TCS","Wipro","Accenture","IBM","Oracle","Deloitte","Cognizant","HCL","Capgemini","Tech Mahindra","Adobe","Salesforce","ServiceNow","SAP","Flipkart","Zomato"];

const stories = [
  { name: "Priya S.", role: "Data Scientist", company: "Fintech MNC", pkg: "18 LPA", prev: "3.5 LPA", course: "Data Science", stars: 5 },
  { name: "Arjun M.", role: "Gen AI Developer", company: "AI Startup", pkg: "22 LPA", prev: "6 LPA", course: "Gen AI", stars: 5 },
  { name: "Neha R.", role: "Cloud Engineer", company: "Tier-1 IT", pkg: "12 LPA", prev: "4 LPA", course: "MLOps", stars: 5 },
  { name: "Karthik V.", role: "MLOps Engineer", company: "Global Bank", pkg: "19 LPA", prev: "5 LPA", course: "MLOps", stars: 5 },
  { name: "Sneha K.", role: "Data Analyst", company: "E-commerce Giant", pkg: "10 LPA", prev: "0 LPA", course: "Data Analytics", stars: 5 },
  { name: "Rahul P.", role: "Python Developer", company: "Product Startup", pkg: "14 LPA", prev: "2 LPA", course: "Python", stars: 5 },
];

const process = [
  { step: 1, title: "Resume Building", desc: "ATS-friendly resume crafted by our placement team with industry keywords." },
  { step: 2, title: "LinkedIn Optimization", desc: "Professional LinkedIn profile that attracts recruiters automatically." },
  { step: 3, title: "Mock Interviews", desc: "10+ mock interviews with real industry professionals before actual drives." },
  { step: 4, title: "Company Drives", desc: "Exclusive placement drives with 500+ hiring partners every month." },
  { step: 5, title: "Offer & Negotiation", desc: "Salary negotiation support and offer letter guidance from our team." },
];

const Placements = () => {
  useSEO({
    title: "Placements at GloryTecks | 95% Placement Rate | 500+ Hiring Partners in Hyderabad",
    description: "GloryTecks has a 95% placement rate with 3000+ students placed at Google, Amazon, Microsoft, Infosys, TCS, Wipro & 500+ hiring partners. Salary packages up to 22 LPA. 100% placement assistance for Data Science, AI, Python, Power BI, MLOps courses in Hyderabad.",
    canonical: "/placements",
    keywords: "GloryTecks placements, IT placement training Hyderabad, data science placement Hyderabad, AI job placement Hyderabad, 100% placement IT course Hyderabad, software training with placement Hyderabad, GloryTecks placement record, best placement institute Hyderabad, interview preparation Hyderabad",
    breadcrumbs: [{ name: "Placements", url: "/placements" }],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://glorytecks.com/placements#webpage",
      "url": "https://glorytecks.com/placements",
      "name": "Placements at GloryTecks — 95% Placement Rate | Hyderabad",
      "description": "GloryTecks placement record: 3000+ students placed, 95% placement rate, 500+ hiring partners, salary up to 22 LPA in Hyderabad.",
      "isPartOf": { "@id": "https://glorytecks.com/#website" }
    },
  });

  return (
    <>
      <PageHeader title="Placements at GloryTecks" subtitle="Real outcomes. Real careers. 95% placement rate across all flagship programs." />

      <section className="container-px mx-auto max-w-7xl py-14">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {[
            { icon: Users, v: "3000+", l: "Students Placed", sub: "Across all programs" },
            { icon: Briefcase, v: "500+", l: "Hiring Partners", sub: "Across India" },
            { icon: TrendingUp, v: "22 LPA", l: "Highest Package", sub: "Gen AI role" },
            { icon: Award, v: "95%", l: "Placement Rate", sub: "Across batches" },
          ].map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] text-center card-hover">
              <s.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text mb-1">{s.v}</div>
              <div className="text-sm font-semibold">{s.l}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Placement process */}
        <motion.div {...smoothReveal} className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Our Placement Process</h2>
          <p className="text-muted-foreground text-sm mb-8">A systematic, 5-step process to get you job-ready and placed.</p>
          <div className="grid sm:grid-cols-5 gap-4">
            {process.map((p, i) => (
              <div key={i} className="relative">
                <div className="rounded-xl bg-card border border-border p-5 text-center h-full">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-deep to-primary text-primary-foreground font-bold text-lg flex items-center justify-center mx-auto mb-3">{p.step}</div>
                  <div className="font-semibold text-sm mb-1">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.desc}</div>
                </div>
                {i < process.length - 1 && <ArrowRight className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hiring partners */}
        <motion.div {...smoothReveal} className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Our Hiring Partners</h2>
          <p className="text-muted-foreground text-sm mb-6">500+ companies actively recruit GloryTecks graduates.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {companies.map((c, i) => (
              <motion.div key={c} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} viewport={{ once: true }}
                className="h-16 rounded-xl bg-secondary border border-border flex items-center justify-center font-semibold text-xs card-hover text-center px-2">
                {c}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stories */}
        <motion.div {...smoothReveal}>
          <h2 className="text-2xl font-bold mb-2">Recent Success Stories</h2>
          <p className="text-muted-foreground text-sm mb-8">Real students, real packages, real companies.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stories.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-deep to-primary text-primary-foreground flex items-center justify-center text-xl font-bold flex-shrink-0">
                    {s.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.role} @ {s.company}</div>
                    <div className="flex mt-1">{[1,2,3,4,5].map(x => <Star key={x} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-border">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Course</div>
                    <div className="text-xs font-semibold">{s.course}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Before</div>
                    <div className="text-xs font-semibold text-muted-foreground">{s.prev}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Package</div>
                    <div className="text-sm font-bold text-primary">{s.pkg}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div {...smoothReveal} className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-3">Want to Be Our Next Success Story?</h3>
          <p className="text-muted-foreground mb-6">Book a free demo and talk to our placement team.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button variant="hero" size="lg" asChild><Link to="/contact">Book Free Demo <ArrowRight className="h-4 w-4 ml-1" /></Link></Button>
            <Button variant="outline" size="lg" asChild><Link to="/courses">Browse Courses</Link></Button>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Placements;
