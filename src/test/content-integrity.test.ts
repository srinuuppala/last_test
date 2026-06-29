import { describe, it, expect } from "vitest";
import { courses, findCourse } from "@/data/courses";
import { blogPosts, getPostContent, categoryBySlug, getRecommendedCourse } from "@/data/blog";
import { locationLandings, localities } from "@/data/locations";
import { comparisons } from "@/data/comparisons";

const unique = (arr: string[]) => new Set(arr).size === arr.length;

describe("content data integrity", () => {
  it("course slugs are unique", () => {
    expect(unique(courses.map((c) => c.slug))).toBe(true);
  });

  it("there are 600 blog posts across 12 categories", () => {
    expect(blogPosts.length).toBe(600);
    const cats = new Set(blogPosts.map((p) => p.categorySlug));
    expect(cats.size).toBe(12);
  });

  it("blog slugs are unique and every post generates real body content", () => {
    expect(unique(blogPosts.map((p) => p.slug))).toBe(true);
    for (const p of blogPosts) {
      const blocks = getPostContent(p);
      // Every article must produce a substantive, structured body.
      expect(blocks.length, `blog post "${p.slug}" needs content blocks`).toBeGreaterThan(6);
      const words = blocks
        .map((b) =>
          b.type === "paragraph"
            ? b.text.split(/\s+/).length
            : b.type === "list"
              ? b.items.join(" ").split(/\s+/).length
              : 0,
        )
        .reduce((a, c) => a + c, 0);
      expect(words, `blog post "${p.slug}" needs real prose`).toBeGreaterThan(120);
      // At least one H2 and a metadata description.
      expect(blocks.some((b) => b.type === "heading"), `"${p.slug}" needs headings`).toBe(true);
      expect((p.metaDescription || "").length, `"${p.slug}" needs a meta description`).toBeGreaterThan(40);
    }
  });

  it("every blog category maps to a real GloryTecks course", () => {
    for (const p of blogPosts) {
      expect(categoryBySlug(p.categorySlug), `"${p.slug}" has unknown category`).toBeTruthy();
      expect(getRecommendedCourse(p), `"${p.slug}" has no recommended course`).toBeTruthy();
    }
  });

  it("location landing slugs are unique and reference real courses + localities", () => {
    expect(unique(locationLandings.map((l) => l.slug))).toBe(true);
    for (const l of locationLandings) {
      expect(findCourse(l.courseSlug), `landing "${l.slug}" course missing`).toBeTruthy();
      expect(localities[l.localitySlug], `landing "${l.slug}" locality missing`).toBeTruthy();
    }
  });

  it("comparison slugs are unique and related courses exist", () => {
    expect(unique(comparisons.map((c) => c.slug))).toBe(true);
    for (const c of comparisons) {
      expect(c.faqs.length, `comparison "${c.slug}" needs FAQs`).toBeGreaterThan(0);
      for (const rc of c.relatedCourses) {
        expect(findCourse(rc.slug), `comparison "${c.slug}" links missing course "${rc.slug}"`).toBeTruthy();
      }
    }
  });
});
