import { Link, useLocation } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { findLegalDoc, type LegalDoc } from "@/data/legal";

const Legal = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "").replace(/\/$/, "");
  const doc = findLegalDoc(slug);

  if (!doc) {
    return (
      <section className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-muted-foreground mt-3">This page doesn't exist.</p>
        <Button asChild className="mt-6" variant="hero">
          <Link to="/">Back to Home</Link>
        </Button>
      </section>
    );
  }
  return <LegalView doc={doc} />;
};

const LegalView = ({ doc }: { doc: LegalDoc }) => {
  const canonical = `/${doc.slug}`;
  const updatedLabel = new Date(doc.updated).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useSEO({
    title: doc.metaTitle,
    description: doc.metaDescription,
    canonical,
    breadcrumbs: [{ name: doc.title, url: canonical }],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `https://glorytecks.com${canonical}#webpage`,
      name: doc.title,
      description: doc.metaDescription,
      url: `https://glorytecks.com${canonical}`,
      dateModified: doc.updated,
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://glorytecks.com/#website" },
      publisher: { "@id": "https://glorytecks.com/#organization" },
    },
  });

  return (
    <>
      <Breadcrumbs items={[{ name: doc.title, url: canonical }]} />
      <article className="container-px mx-auto max-w-3xl py-10 md:py-14">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{doc.title}</h1>
          <p className="text-sm text-muted-foreground mt-2">Last updated: {updatedLabel}</p>
          <p className="mt-4 text-muted-foreground leading-relaxed">{doc.intro}</p>
        </header>

        <div className="space-y-8">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-bold mb-3">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-3">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground">
          <p>
            Looking for something else? Visit our{" "}
            <Link to="/courses" className="text-primary hover:underline">
              courses
            </Link>{" "}
            or{" "}
            <Link to="/contact" className="text-primary hover:underline">
              contact us
            </Link>
            .
          </p>
        </footer>
      </article>
    </>
  );
};

export default Legal;
