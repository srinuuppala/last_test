/**
 * CourseFAQSchema
 * Injects course-specific FAQ JSON-LD into <head> for rich snippet eligibility.
 * No UI rendered — purely a schema injection component.
 */
import { useEffect } from "react";

interface CourseFAQSchemaProps {
  courseTitle: string;
  courseSlug: string;
  duration: string;
}

export function CourseFAQSchema({ courseTitle, courseSlug, duration }: CourseFAQSchemaProps) {
  useEffect(() => {
    const faqs = [
      {
        q: `Is the ${courseTitle} course at GloryTecks good for beginners?`,
        a: `Yes! GloryTecks ${courseTitle} course is designed for all levels — from complete beginners to experienced professionals. Our structured curriculum starts from fundamentals and progressively covers advanced topics with hands-on projects.`,
      },
      {
        q: `Does GloryTecks ${courseTitle} course provide placement assistance in Hyderabad?`,
        a: `Yes. GloryTecks provides 100% placement assistance for the ${courseTitle} course. Our dedicated placement cell offers resume building, mock interviews, LinkedIn optimization, and access to 500+ hiring partners across Hyderabad and India.`,
      },
      {
        q: `How long is the ${courseTitle} course at GloryTecks Hyderabad?`,
        a: `The ${courseTitle} course at GloryTecks is ${duration}. We offer both weekday and weekend batches to suit freshers, students, and working professionals.`,
      },
      {
        q: `Is the ${courseTitle} course available online at GloryTecks?`,
        a: `Yes, GloryTecks offers the ${courseTitle} course in three formats: offline classroom training at Ameerpet Hyderabad, live online training, and hybrid batches. All students receive recorded session access.`,
      },
      {
        q: `What is the fee for ${courseTitle} course at GloryTecks Hyderabad?`,
        a: `GloryTecks offers flexible fee structures for the ${courseTitle} course with EMI options starting from ₹1,999/month. Contact us at +91 9908099980 or visit our Ameerpet center for the latest pricing, scholarships, and group discounts.`,
      },
    ];

    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(({ q, a }) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": a,
        },
      })),
    };

    const id = `course-faq-schema-${courseSlug}`;
    document.getElementById(id)?.remove();
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [courseTitle, courseSlug, duration]);

  return null;
}
