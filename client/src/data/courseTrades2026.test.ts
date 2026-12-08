import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { courseDetails } from "./courseDetails";
import { courseEnglish, courseDetailEnglish } from "./english";
import { COURSES, MODE_ONE, MODE_TWO, PUBLIC_COURSES } from "@/lib/courses";

const newCourses = [
  { slug: "restauracion-artesanal-de-muebles", affiliate: "https://go.hotmart.com/P108849843H", level: "war-mode", cover: "restauracion-muebles-card-v20261209.webp", hero: "restauracion-muebles-hero.webp" },
  { slug: "panaderia-desde-cero", affiliate: "https://go.hotmart.com/W108849881I", level: "start-smart", cover: "panaderia-banner-v20261209.webp", hero: "panaderia-banner-v20261209.webp" },
  { slug: "electricidad-automotriz-basica", affiliate: "https://go.hotmart.com/F108849925J", level: "war-mode", cover: "electricidad-automotriz-card.webp", hero: "electricidad-automotriz-hero.webp" },
] as const;

describe("December 2026 trade course release", () => {
  it("keeps product links, mode, translations and assets assigned to each course", () => {
    for (const item of newCourses) {
      const course = COURSES.find(candidate => candidate.slug === item.slug);
      const detail = courseDetails[item.slug];
      expect(COURSES.filter(candidate => candidate.slug === item.slug)).toHaveLength(1);
      expect(course?.officialUrl).toBe(item.affiliate);
      expect(course?.level).toBe(item.level);
      expect(course?.image).toBe(`/courses/${item.cover}`);
      expect(detail?.image).toBe(`/courses/${item.hero}`);
      expect(existsSync(resolve(process.cwd(), "public/courses", item.cover)) || existsSync(resolve(process.cwd(), "client/public/courses", item.cover))).toBe(true);
      expect(existsSync(resolve(process.cwd(), "public/courses", item.hero)) || existsSync(resolve(process.cwd(), "client/public/courses", item.hero))).toBe(true);
      expect(courseEnglish[item.slug]).toBeDefined();
      expect(courseDetailEnglish[item.slug]).toBeDefined();
      expect(MODE_ONE.includes(course!)).toBe(item.level === "start-smart");
      expect(MODE_TWO.includes(course!)).toBe(item.level === "war-mode");
    }
    expect(courseDetails["restauracion-artesanal-de-muebles"].videos).toContain("https://www.youtube-nocookie.com/embed/0gjvtAk7abY?rel=0&modestbranding=1&playsinline=1");
    expect(COURSES.find(course => course.slug === "electricidad-automotriz-basica")?.checkoutUrl).toBe("https://go.hotmart.com/F108849925J?ap=cd19");
  });

  it("orders the full catalogue with trades first and Digital Profit Lab fourth", () => {
    expect(PUBLIC_COURSES.slice(0, 4).map(course => course.slug)).toEqual([
      "restauracion-artesanal-de-muebles",
      "panaderia-desde-cero",
      "electricidad-automotriz-basica",
      "digital-profit-lab-academy",
    ]);
    expect(MODE_TWO.slice(0, 3).map(course => course.slug)).toEqual([
      "restauracion-artesanal-de-muebles",
      "electricidad-automotriz-basica",
      "digital-profit-lab-academy",
    ]);
  });
});
