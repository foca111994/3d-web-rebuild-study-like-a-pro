import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ContactLinks } from "@/components/InstagramLink";
import { MODE_ONE, MODE_TWO, type Course } from "@/lib/courses";
import { courseEnglish } from "@/data/english";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import ShareCourseButton from "@/components/ShareCourseButton";
import CourseCover from "@/components/CourseCover";

function ModeRow({ course, index, language }: { course: Course; index: number; language: Language }) {
  const localized = language === "en" ? courseEnglish[course.slug] : course;
  return (
    <article className={`mode-course-row${course.slug === "el-rentable-negocio-de-la-sublimacion" ? " mode-course-row--sublimation" : ""}`}>
      <span className="mode-course-number">{String(index + 1).padStart(2, "0")}</span>
      {course.image ? <CourseCover className={course.slug === "el-rentable-negocio-de-la-sublimacion" ? "course-cover-frame--sublimation" : ""} src={course.slug === "el-rentable-negocio-de-la-sublimacion" ? "/courses/sublimacion-productor-card-horizontal.webp" : course.image} alt={language === "en" ? `Cover of ${localized.title}` : `Portada de ${localized.title}`} loading={index < 2 ? "eager" : "lazy"} /> : <div className="mode-course-image-placeholder" role="img" aria-label={language === "en" ? "Official course preview unavailable" : "Vista previa oficial no disponible"}><span>{language === "en" ? "Official preview pending" : "Vista previa oficial pendiente"}</span></div>}
      <div>
        <span className="mode-course-category">{localized.category}</span>
        <h2>{localized.title}</h2>
        <p>{localized.longDescription}</p>
        <div className="mode-course-actions"><a href={`/${course.slug}`}>{language === "en" ? "View course" : "Ver curso"} <ArrowUpRight size={17} /></a><ShareCourseButton title={localized.title} slug={course.slug} /></div>
      </div>
    </article>
  );
}

export function StartSmartCourses() {
  return <ModeCoursesPage mode="start" courses={MODE_ONE} />;
}

export function NinjaCourses() {
  return <ModeCoursesPage mode="ninja" courses={MODE_TWO} />;
}

function ModeCoursesPage({ mode, courses }: { mode: "start" | "ninja"; courses: Course[] }) {
  const { language } = useLanguage();
  const start = mode === "start";
  return (
    <main className={`mode-courses-page mode-courses-page--${mode}`}>
      <header className="mode-courses-header">
        <a href="/" className="mode-courses-brand" aria-label={language === "en" ? "Back to home" : "Volver al inicio"}><img src="/brand/study-like-a-pro-sky.png" alt="Study Like a Pro" /><span>/ {start ? "Start Smart" : "Ninja Mode"}</span></a>
        <a href="/pilot-3d"><ArrowLeft size={16} /> Skills?</a>
      </header>
      <section className="mode-courses-hero">
        <div>
          <p>{start ? (language === "en" ? "03 / Mode 1" : "03 / Modo 1") : (language === "en" ? "04 / Expert mode" : "04 / Modo experto")}</p>
          <h1>{start ? (language === "en" ? <>Start<br /><em>Smart.</em></> : <>Empezá<br /><em>Pro.</em></>) : <><strong className="ninja-word">Ninja</strong><br /><em>Mode.</em></>}</h1>
          <span>{start ? "Start Smart" : (language === "en" ? "Level up" : "Subí de nivel")}</span>
        </div>
        <img src={start ? "/art/start-smart-computer-student.webp" : "/art/ninja-mode.webp"} alt={start ? "Personaje Start Smart" : "Personaje Ninja Mode"} />
      </section>
      <section className="mode-courses-intro"><p>{start ? (language === "en" ? `${courses.length} routes to begin a new skill with clarity and put it into practice.` : `${courses.length} rutas para empezar una nueva skill con claridad y llevarla a la práctica.`) : (language === "en" ? `${courses.length} routes to go deeper, practise and master a skill with better judgment.` : `${courses.length} rutas para profundizar, practicar y dominar una skill con más criterio.`)}</p><span>{String(courses.length).padStart(2, "0")} {language === "en" ? "selected courses" : "cursos seleccionados"}</span></section>
      <section className="mode-courses-list">{courses.map((course, index) => <ModeRow course={course} index={index} language={language} key={course.slug} />)}</section>
      <footer className="mode-courses-footer"><span>Study Like a Pro · {start ? "Start Smart" : "Ninja Mode"}</span><ContactLinks /><a href="/pilot-3d">{language === "en" ? "Back to inventory" : "Volver al inventario"}</a></footer>
    </main>
  );
}
