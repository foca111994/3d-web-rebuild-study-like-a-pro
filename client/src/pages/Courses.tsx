import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { ContactLinks } from "@/components/InstagramLink";
import { courses } from "@/data/courses";
import { courseEnglish } from "@/data/english";
import { useLanguage } from "@/contexts/LanguageContext";
import ShareCourseButton from "@/components/ShareCourseButton";
import CourseCover from "@/components/CourseCover";

const categories = ["Todos", ...Array.from(new Set(courses.map((course) => course.category)))];

export default function Courses() {
  const { language } = useLanguage();
  const [category, setCategory] = useState("Todos");
  const visible = useMemo(() => category === "Todos" ? courses : courses.filter((course) => course.category === category), [category]);

  return (
    <main className="courses-page">
      <header className="resources-header">
        <a href="/" className="resources-brand" aria-label={language === "en" ? "Back to home" : "Volver al inicio"}><img src="/brand/study-like-a-pro-sky.png" alt="Study Like a Pro" /><span>/ Courses</span></a>
        <a href="/pilot-3d" className="resources-back"><ArrowLeft size={16} /> Skills?</a>
      </header>

      <section className="courses-hero">
        <p className="resources-eyebrow">02 / {language === "en" ? "Skills to use" : "Skills para hacer"}</p>
        <h1>Cursos<br /><em>Courses.</em></h1>
        <div><p>{language === "en" ? "Learn a useful skill through a clear, practical and direct route." : "Aprendé una skill útil con una ruta clara, práctica y directa."}</p><span>{courses.length} {language === "en" ? "courses · One library" : "cursos · Una sola biblioteca"}</span></div>
      </section>

      <nav className="courses-filter" aria-label={language === "en" ? "Filter courses by category" : "Filtrar cursos por categoría"}>
        {categories.map((item) => {
          const translatedCategory = courses.find((course) => course.category === item);
          const english = translatedCategory ? courseEnglish[translatedCategory.slug]?.category : "All";
          return <button type="button" className={category === item ? "is-active" : ""} onClick={() => setCategory(item)} key={item}>{language === "en" ? english : item}</button>;
        })}
      </nav>

      <section className="courses-list" aria-label={language === "en" ? "All courses" : "Todos los cursos"}>
        {visible.map((course, index) => {
          const localized = language === "en" ? courseEnglish[course.slug] : course;
          const imageClass = course.slug === "el-rentable-negocio-de-la-sublimacion"
            ? " course-catalog-card--sublimation"
            : course.slug === "car-detailing"
              ? " course-catalog-card--car-detailing"
              : "";
          return (
          <article className={`course-catalog-card${imageClass}`} key={course.id}>
            <div className="course-catalog-number">{String(courses.indexOf(course) + 1).padStart(2, "0")}</div>
            {course.image ? <CourseCover className={course.slug === "el-rentable-negocio-de-la-sublimacion" ? "course-cover-frame--sublimation" : ""} src={course.slug === "el-rentable-negocio-de-la-sublimacion" ? "/courses/sublimacion-productor-card-horizontal.webp" : course.image} alt={language === "en" ? `Cover of ${localized.title}` : `Portada de ${localized.title}`} loading={index < 2 ? "eager" : "lazy"} /> : <div className="course-catalog-image-placeholder" role="img" aria-label={language === "en" ? "Official course preview unavailable" : "Vista previa oficial no disponible"}><span>{language === "en" ? "Official preview pending" : "Vista previa oficial pendiente"}</span></div>}
            <div className="course-catalog-copy">
              <span>{localized.category}</span>
              <h2>{localized.title}</h2>
              <p>{localized.description}</p>
              <div className="course-card-actions"><a href={`/${course.slug}`}>{language === "en" ? "View course" : "Ver curso"} <ArrowUpRight size={17} /></a><ShareCourseButton title={localized.title} slug={course.slug} /></div>
            </div>
          </article>
          );
        })}
      </section>

      <footer className="courses-footer"><span>Study Like a Pro · Courses</span><ContactLinks /><a href="/pilot-3d">{language === "en" ? "Back to inventory" : "Volver al inventario"}</a></footer>
    </main>
  );
}
