import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { courseDetails } from "./courseDetails";
import { courseDetailEnglish, courseEnglish } from "./english";
import { COURSES, PUBLIC_COURSES, MODE_ONE, MODE_TWO, getCourseBySlug } from "@/lib/courses";

const expected = [
  {
    slug: "ploteo-decorativo-deco-wrap",
    mode: MODE_TWO,
    landing: "https://go.hotmart.com/U108849283A",
    final: "https://go.hotmart.com/U108849283A",
    image: "/courses/deco-wrap-cover.webp",
    detailImage: "/courses/deco-wrap-banner.webp",
  },
  {
    slug: "soy-barbero",
    mode: MODE_TWO,
    landing: "https://go.hotmart.com/C107732309U",
    final: "https://go.hotmart.com/C107732309U?ap=5fb6",
    image: "/courses/pexels-zvolskiy-1805600.webp",
    detailImage: "/courses/pexels-th2city-1813272.webp",
  },
  {
    slug: "japones-basico",
    mode: MODE_ONE,
    landing: "https://go.hotmart.com/S107732338D",
    final: "https://go.hotmart.com/S107732338D",
    image: "https://img.youtube.com/vi/pB_542j0gP4/hqdefault.jpg",
  },
  {
    slug: "digital-profit-lab-academy",
    mode: MODE_TWO,
    landing: "https://go.hotmart.com/E107732386E",
    final: "https://go.hotmart.com/E107732386E",
    image: "/courses/digital-profit-lab-v20260927.webp",
  },
];

const catalogCovers = [
  ["piezas-decorativas-en-cemento", "/courses/pexels-koolshooters-9736766.webp"],
  ["full-reposteria-desde-cero", "/courses/pexels-tuti-isnawati-2160809826-41764589.webp"],
  ["velas-artesanales-para-emprender", "/courses/pexels-vlada-karpovich-6755796.webp"],
  ["ploteo-decorativo-deco-wrap", "/courses/deco-wrap-cover.webp"],
  ["administracion-de-taller", "/courses/administracion-taller-v20260930.webp"],
  ["sistemas-de-seguridad-total", "/courses/pexels-tima-miroshnichenko-5860098.webp"],
  ["accesorios-en-resina", "/courses/pexels-cottonbro-4686938.webp"],
  ["el-rentable-negocio-de-la-sublimacion", "/courses/sublimacion-productor-portada-20261221.webp"],
  ["depilacion-profesional-con-cera", "/courses/pexels-n-voitkevich-5128227.webp"],
] as const;

const detailCovers = [
  ["administracion-de-taller", "/courses/administracion-taller-v20260930.webp"],
  ["sistemas-de-seguridad-total", "/courses/pexels-bybulatt-1243575272-38264272.webp"],
  ["accesorios-en-resina", "/courses/pexels-thirdman-7256190.webp"],
  ["el-rentable-negocio-de-la-sublimacion", "/courses/sublimacion-productor-banner-20261221.webp"],
  ["depilacion-profesional-con-cera", "/courses/pexels-john-giannis-tekeridis-21837-14256897.webp"],
  ["full-reposteria-desde-cero", "/courses/pexels-klayfe-873653.webp"],
  ["velas-artesanales-para-emprender", "/courses/pexels-yankrukov-7234520.webp"],
  ["ploteo-decorativo-deco-wrap", "/courses/deco-wrap-banner.webp"],
] as const;

describe("Batch 3 course integration", () => {
  it("registers every course in Courses and exactly one requested mode", () => {
    for (const item of expected) {
      const course = COURSES.find(candidate => candidate.slug === item.slug);
      expect(course).toBeDefined();
      expect(COURSES.filter(candidate => candidate.slug === item.slug)).toHaveLength(1);
      expect(MODE_ONE.some(candidate => candidate.slug === item.slug)).toBe(
        item.mode === MODE_ONE && !course?.hidden
      );
      expect(MODE_TWO.some(candidate => candidate.slug === item.slug)).toBe(
        item.mode === MODE_TWO && !course?.hidden
      );
    }
  });

  it("publishes the revalidated courses and replaces unavailable vehicle wrapping", () => {
    expect(PUBLIC_COURSES).toHaveLength(25);
    expect(COURSES.filter(course => course.hidden).map(course => course.slug)).toEqual(["japones-basico"]);
    expect(getCourseBySlug("japones-basico")).toBeUndefined();
    for (const slug of ["el-rentable-negocio-de-la-sublimacion", "soy-barbero", "digital-profit-lab-academy", "ploteo-decorativo-deco-wrap"]) {
      expect(getCourseBySlug(slug)).toBeDefined();
    }
    expect(getCourseBySlug("curso-profesional-de-wrapping-vehicular")).toBeUndefined();
    expect(courseDetails["curso-profesional-de-wrapping-vehicular"]).toBeUndefined();
    expect(courseEnglish["curso-profesional-de-wrapping-vehicular"]).toBeUndefined();
    expect(courseDetailEnglish["curso-profesional-de-wrapping-vehicular"]).toBeUndefined();
    expect(getCourseBySlug("el-rentable-negocio-de-la-sublimacion")?.officialUrl).toBe("https://go.hotmart.com/K105051193P");
  });

  it("keeps landing, final CTA, and preview assets tied to their own course", () => {
    for (const item of expected) {
      const course = COURSES.find(candidate => candidate.slug === item.slug);
      const detail = courseDetails[item.slug];
      expect(course?.officialUrl).toBe(item.landing);
      expect(course?.orderBumpUrl ?? course?.checkoutUrl ?? course?.officialUrl).toBe(item.final);
      expect(detail).toBeDefined();
      expect(courseEnglish[item.slug]).toBeDefined();
      expect(courseDetailEnglish[item.slug]).toBeDefined();

      if (item.image?.startsWith("/")) {
        expect(course?.image).toBe(item.image);
        expect(detail.image).toBe("detailImage" in item ? item.detailImage : item.image);
        const localAssetPaths = [
          resolve(process.cwd(), "public", item.image.slice(1)),
          resolve(process.cwd(), "client/public", item.image.slice(1)),
        ];
        expect(localAssetPaths.some(existsSync)).toBe(true);
      } else if (item.image) {
        expect(course?.image).toBe(item.image);
        expect(detail.image).toBe(item.image);
      } else {
        expect(course?.image).toBeUndefined();
        expect(detail.image).toBeUndefined();
      }
    }
  });

  it("keeps selected catalogue covers assigned to the correct course", () => {
    for (const [slug, image] of catalogCovers) {
      const course = COURSES.find(candidate => candidate.slug === slug);
      expect(course?.image).toBe(image);
      expect(existsSync(resolve(process.cwd(), "public", image.slice(1))) ||
        existsSync(resolve(process.cwd(), "client/public", image.slice(1)))).toBe(true);
    }
  });

  it("keeps selected in-course covers assigned to the correct course", () => {
    for (const [slug, image] of detailCovers) {
      expect(courseDetails[slug]?.image).toBe(image);
      expect(existsSync(resolve(process.cwd(), "public", image.slice(1))) ||
        existsSync(resolve(process.cwd(), "client/public", image.slice(1)))).toBe(true);
    }
  });

  it("keeps the workshop preview poster and fallback link attached to its own video", () => {
    const previews = courseDetails["administracion-de-taller"]?.previewVideos;
    expect(previews).toHaveLength(1);
    expect(previews?.[0]).toMatchObject({
      embedUrl: "https://drive.google.com/file/d/1w4-CBQPWeD77E_OTNgmIHURIOFKy4gZW/preview",
      openUrl: "https://drive.google.com/file/d/1w4-CBQPWeD77E_OTNgmIHURIOFKy4gZW/view",
      poster: "/courses/administracion-taller-v20260930.webp",
    });
  });

  it("keeps the resin tips video and reading guide together on the epoxy resin course", () => {
    const detail = courseDetails["resina-epoxica"];
    expect(detail?.previewVideos?.[0]).toMatchObject({
      embedUrl: "https://drive.google.com/file/d/1SV7j0x3hrw7zTOVdNF3ULVdzAPEXs-k4/preview",
      openUrl: "https://drive.google.com/file/d/1SV7j0x3hrw7zTOVdNF3ULVdzAPEXs-k4/view",
      poster: "/courses/resina-epoxica.webp",
    });
    expect(detail?.studyResource?.src).toBe("/pdfs/guia-mesas-resina.pdf");
    const pdfPath = resolve(process.cwd(), "client/public/pdfs/guia-mesas-resina.pdf");
    expect(existsSync(pdfPath)).toBe(true);
    expect(statSync(pdfPath).size).toBeLessThan(25 * 1024 * 1024);
  });

  it("assigns each new preview to its own course", () => {
    expect(courseDetails["ploteo-decorativo-deco-wrap"].videos).toEqual(["https://www.youtube-nocookie.com/embed/qvpUTrqaW14?rel=0&modestbranding=1&playsinline=1"]);
    expect(courseDetails["digital-profit-lab-academy"].videos).toEqual(["https://www.digitalprofitlabai.com/images/vsl-general.mp4"]);
    expect(COURSES.map(course => course.officialUrl)).not.toContain("https://go.hotmart.com/N104872993F");
  });
});
