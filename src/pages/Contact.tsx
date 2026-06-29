import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import { trackLead } from "@/lib/analytics";

import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageCircle,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { PageHeader } from "./Courses";

const PHONE = "+91 9908099980";
const PHONE_RAW = "919908099980";
const EMAIL = "gloryteckss@gmail.com";

/* WEB3FORMS ACCESS KEY */
const ACCESS_KEY = "77553424-4092-4abf-a4ab-ca6fb83d794f";

const smoothReveal = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.2 },
  viewport: { once: true },
};

const expertCards = [
  {
    icon: MessageCircle,
    title: "WhatsApp Chat",
    value: PHONE,
    cta: "Chat Now",
    href: `https://wa.me/${PHONE_RAW}`,
    tint: "bg-[hsl(145_60%_15%)] border-[hsl(145_60%_25%)]",
    iconBg: "bg-[hsl(145_80%_45%)]",
    ctaColor: "text-[hsl(145_80%_60%)]",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: PHONE,
    cta: "Call Now",
    href: `tel:${PHONE_RAW}`,
    tint: "bg-[hsl(220_40%_15%)] border-[hsl(220_40%_25%)]",
    iconBg: "bg-[hsl(220_80%_55%)]",
    ctaColor: "text-[hsl(220_90%_70%)]",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: EMAIL,
    cta: "Send Mail",
    href: `mailto:${EMAIL}`,
    tint: "bg-[hsl(30_50%_15%)] border-[hsl(30_50%_25%)]",
    iconBg: "bg-[hsl(30_90%_55%)]",
    ctaColor: "text-[hsl(30_95%_65%)]",
  },
  {
    icon: CalendarCheck,
    title: "Schedule Demo",
    value: "Book a Free Demo Class",
    cta: "Book Now",
    href: `mailto:${EMAIL}?subject=Book a Free Demo Class`,
    tint: "bg-[hsl(10_50%_15%)] border-[hsl(10_50%_25%)]",
    iconBg: "bg-[hsl(10_85%_55%)]",
    ctaColor: "text-[hsl(10_95%_65%)]",
  },
];

const courseOptions = [
  "Data Science",
  "Generative AI",
  "Agentic AI",
  "Data Analytics",
  "Data Engineering",
  "MLOps",
  "Power BI",
  "SQL Server",
  "Python Programming",
];

const Contact = () => {
  useSEO({
    title: "Contact GloryTecks | Enroll in Data Science, AI, Python Courses in Hyderabad | Free Demo",
    description: "Contact GloryTecks to enroll in the best IT courses in Hyderabad. Data Science, Generative AI, Agentic AI, Python, Power BI, MLOps, Data Engineering courses at Ameerpet. Free counseling, flexible batches, 100% placement support. Call +91 9908099980 today.",
    canonical: "/contact",
    keywords: "contact GloryTecks, GloryTecks contact number, GloryTecks Hyderabad admission, enroll IT course Hyderabad, free demo IT course Hyderabad, GloryTecks Ameerpet address, data science course admission Hyderabad, AI course enroll Hyderabad",
    breadcrumbs: [{ name: "Contact", url: "/contact" }],
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": "https://glorytecks.com/contact#webpage",
      "url": "https://glorytecks.com/contact",
      "name": "Contact GloryTecks | Enroll in IT Courses Hyderabad",
      "isPartOf": { "@id": "https://glorytecks.com/#website" }
    },
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [hp, setHp] = useState(""); // honeypot — bots fill this; humans never see it
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: silently drop bot submissions without hitting the API.
    if (hp) {
      setForm({ name: "", email: "", phone: "", course: "", message: "" });
      return;
    }

    setLoading(true);

    const formData = {
      access_key: ACCESS_KEY,
      name: form.name,
      email: form.email,
      phone: form.phone,
      course: form.course,
      message: form.message,
      subject: `New enquiry from ${form.name}`,
    };

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (result.success) {
        trackLead("contact_form", { course: form.course || "general" });
        setForm({
          name: "",
          email: "",
          phone: "",
          course: "",
          message: "",
        });
        navigate("/thank-you");
        return;
      } else {
        toast({
          title: "Something went wrong",
          description: "Please try again.",
        });
      }
    } catch (error) {
      toast({
        title: "Network Error",
        description: "Please check your internet connection.",
      });
    }

    setLoading(false);
  };

  return (
    <>
      <PageHeader
        title="Contact GloryTecks"
        subtitle="Have questions? Talk to our counselors and find the perfect program for your career."
      />

      {/* TALK TO EXPERTS */}
      <motion.section
        className="container-px mx-auto max-w-7xl pt-14"
        {...smoothReveal}
      >
        <motion.div
          className="text-center max-w-2xl mx-auto mb-10"
          {...smoothReveal}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-4">
            Get in Touch
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold">
            Talk to Our{" "}
            <span className="text-primary">
              Experts
            </span>
          </h2>

          <p className="text-muted-foreground mt-3">
            Available 24/7 • Multiple Ways to Connect
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {expertCards.map((c, index) => (
            <motion.a
              key={c.title}
              href={c.href}
              target={
                c.href.startsWith("http")
                  ? "_blank"
                  : undefined
              }
              rel="noreferrer"
              className={`group rounded-2xl border ${c.tint} p-6 shadow-card`}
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
              viewport={{ once: true }}
            >
              <div
                className={`h-12 w-12 rounded-xl ${c.iconBg} text-white flex items-center justify-center mb-6`}
              >
                <c.icon className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-bold mb-2">
                {c.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 break-all">
                {c.value}
              </p>

              <span
                className={`inline-flex items-center gap-1.5 text-sm font-semibold ${c.ctaColor}`}
              >
                {c.cta}

                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* CONTACT FORM */}
      <motion.section
        className="container-px mx-auto max-w-7xl py-14 grid lg:grid-cols-3 gap-10"
        {...smoothReveal}
      >
        {/* FORM */}
        <motion.div
          className="lg:col-span-2 rounded-2xl bg-card border border-border p-8 shadow-card"
          {...smoothReveal}
        >
          <h2 className="text-2xl font-bold mb-6">
            Send us a message
          </h2>

          <form
            onSubmit={onSubmit}
            className="space-y-4"
          >
            {/* Honeypot — hidden from users & assistive tech; only bots fill it */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                required
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

              <Input
                required
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <Input
              required
              type="tel"
              pattern="[0-9]{10,15}"
              title="Enter a valid phone number (10-15 digits)"
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value.replace(/[^0-9+]/g, ""),
                })
              }
            />

            <select
              required
              value={form.course}
              onChange={(e) =>
                setForm({
                  ...form,
                  course: e.target.value,
                })
              }
              className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">
                Select Course *
              </option>

              {courseOptions.map((course) => (
                <option
                  key={course}
                  value={course}
                >
                  {course}
                </option>
              ))}
            </select>

            <Textarea
              required
              placeholder="How can we help? *"
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
            />

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full sm:w-auto"
              disabled={loading}
            >
              {loading
                ? "Sending..."
                : "Send Message"}

              <Send className="h-4 w-4 ml-2" />
            </Button>
          </form>
        </motion.div>

        {/* CONTACT INFO */}
        <motion.div
          className="space-y-4"
          {...smoothReveal}
        >
          {[
            {
              i: MapPin,
              t: "Address",
              v: "603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad – 500038",
            },
            {
              i: Phone,
              t: "Phone",
              v: PHONE,
            },
            {
              i: Mail,
              t: "Email",
              v: EMAIL,
            },
          ].map((c, index) => (
            <motion.div
              key={c.t}
              className="rounded-2xl bg-card border border-border p-6 shadow-card flex gap-4"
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
              viewport={{ once: true }}
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                <c.i className="h-5 w-5" />
              </div>

              <div>
                <div className="text-sm text-muted-foreground">
                  {c.t}
                </div>

                <div className="font-semibold break-all">
                  {c.v}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </>
  );
};

export default Contact;