import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { courses } from "@/data/courses";
import { blogHighlights } from "@/data/blog/highlights.generated";
import { locationLandings, localities } from "@/data/locations";
import { comparisons } from "@/data/comparisons";
import { findCourse } from "@/data/courses";

const Footer = () => (
  <footer className="mt-20 border-t border-border bg-gradient-soft">
    {/* CTA strip */}
    <div className="bg-primary/10 border-b border-primary/20">
      <div className="container-px mx-auto max-w-7xl py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm font-medium">
          🎓 <strong>Free Demo Available</strong> — Talk to our counselor today
        </div>
        <div className="flex items-center gap-3">
          <a href="tel:+919908099980" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
            <Phone className="h-3.5 w-3.5" /> +91 9908099980
          </a>
          <a href="https://wa.me/919908099980" target="_blank" rel="noreferrer"
            className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors">
            WhatsApp Now
          </a>
        </div>
      </div>
    </div>

    <div className="container-px mx-auto max-w-7xl py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
      {/* Brand */}
      <div className="lg:col-span-2 space-y-4">
        <Logo />
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
          Hyderabad's #1 IT training institute at Ameerpet. Industry-ready courses in Data Science, Gen AI, Python &
          Analytics with 100% placement support.
        </p>
        <div className="flex gap-2">
          {[
            { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61589860342695", label: "Facebook" },
            { Icon: Instagram, href: "https://www.instagram.com/glorytecks/", label: "Instagram" },
            { Icon: Linkedin, href: "https://www.linkedin.com/company/glorytecks/", label: "LinkedIn" },
            { Icon: Twitter, href: "https://x.com/glorytecks", label: "Twitter" },
            { Icon: Youtube, href: "https://www.youtube.com/@glorytecks", label: "YouTube" },
          ].map(({ Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
              className="h-9 w-9 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex">
            {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-sm">★</span>)}
          </div>
          <span className="text-sm font-semibold">4.9/5</span>
          <span className="text-xs text-muted-foreground">Google Reviews</span>
        </div>
      </div>

      {/* Courses */}
      <div>
        <h4 className="text-sm font-bold mb-4">IT Courses in Hyderabad</h4>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {courses.map(c => (
            <li key={c.slug}>
              <Link to={`/courses/${c.slug}`} className="hover:text-primary transition-colors flex items-center gap-1 group">
                <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                {c.title} Course Hyderabad
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick links + Blog */}
      <div>
        <h4 className="text-sm font-bold mb-4">Quick Links</h4>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {[["Home", "/"], ["About Us", "/about"], ["Placements", "/placements"], ["Blog & Guides", "/blog"], ["Contact Us", "/contact"], ["IT Training in Hyderabad", "/training-in-hyderabad"], ["Our Entities", "/entities"]].map(([l, h]) => (
            <li key={h}><Link to={h} className="hover:text-primary transition-colors">{l}</Link></li>
          ))}
        </ul>
        <h4 className="text-sm font-bold mt-6 mb-3">Latest Blogs</h4>
        <ul className="space-y-2 text-xs text-muted-foreground">
          {blogHighlights.slice(0, 3).map(p => (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`} className="hover:text-primary transition-colors line-clamp-2 leading-snug">{p.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="text-sm font-bold mb-4">Contact Us</h4>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <span>603, Annapurna Block, Aditya Enclave, Ameerpet, Hyderabad – 500038</span>
          </li>
          <li className="flex gap-2">
            <Phone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <a href="tel:+919908099980" className="hover:text-primary transition-colors">+91 9908099980</a>
          </li>
          <li className="flex gap-2">
            <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <a href="mailto:gloryteckss@gmail.com" className="hover:text-primary transition-colors">gloryteckss@gmail.com</a>
          </li>
        </ul>
        <div className="mt-4 p-3 rounded-xl bg-card border border-border text-xs text-muted-foreground">
          <strong className="text-foreground block mb-1">Training Hours</strong>
          Mon–Sat: 8AM – 9PM<br />Sunday: 9AM – 5PM
        </div>
      </div>
    </div>

    {/* Popular course locations (internal linking for local SEO) */}
    <div className="border-t border-border">
      <div className="container-px mx-auto max-w-7xl py-6">
        <h4 className="text-sm font-bold mb-3">Popular Courses by Location in Hyderabad</h4>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          {locationLandings.map((l) => (
            <Link key={l.slug} to={`/${l.slug}`} className="hover:text-primary transition-colors">
              {findCourse(l.courseSlug)?.title} in {localities[l.localitySlug].name}
            </Link>
          ))}
        </div>
      </div>
    </div>

    {/* Popular comparisons (internal linking) */}
    <div className="border-t border-border">
      <div className="container-px mx-auto max-w-7xl py-6">
        <h4 className="text-sm font-bold mb-3">
          <Link to="/compare" className="hover:text-primary transition-colors">Popular Comparisons →</Link>
        </h4>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          {comparisons.map((c) => (
            <Link key={c.slug} to={`/compare/${c.slug}`} className="hover:text-primary transition-colors">
              {c.itemA} vs {c.itemB}
            </Link>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-border">
      <div className="container-px mx-auto max-w-7xl py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} GloryTecks IT Training Institute Hyderabad. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-primary">Terms of Service</Link>
          <Link to="/refund-policy" className="hover:text-primary">Refund Policy</Link>
          <Link to="/cookie-policy" className="hover:text-primary">Cookie Policy</Link>
          <Link to="/disclaimer" className="hover:text-primary">Disclaimer</Link>
          <Link to="/editorial-policy" className="hover:text-primary">Editorial Policy</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
