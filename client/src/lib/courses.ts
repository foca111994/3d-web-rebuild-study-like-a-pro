/*
 * Canonical course catalogue.
 * Every published course belongs to COURSES and exactly one learning level.
 */

export type CourseLevel = "start-smart" | "war-mode";

export type Course = {
  number: string;
  level: CourseLevel;
  category: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  officialUrl: string;
  checkoutUrl?: string;
  orderBumpUrl?: string;
  status: string;
  /** Temporarily removed from the public catalog and direct course routes. */
  hidden?: boolean;
  image?: string;
  catalog: {
    title: string;
    category: string;
    description: string;
  };
  featured?: boolean;
};

export const COURSES: Course[] = [
  {
    number: "01",
    level: "war-mode",
    category: "Negocios & hobbies",
    title: "El Rentable Negocio de la Sublimación",
    slug: "el-rentable-negocio-de-la-sublimacion",
    description: "Sublimación, equipos y pasos claros para arrancar con más criterio.",
    longDescription: "Aprendé a crear, personalizar y vender productos con una ruta más clara para convertir la sublimación en un negocio real. La formación mezcla sublimación, equipos, diseño y marketing digital en una ruta paso a paso.",
    officialUrl: "https://go.hotmart.com/K105051193P",
    status: "Curso disponible",
    image: "/courses/sublimacion-productor-portada-20261221.webp",
    catalog: { title: "El Rentable Negocio de la Sublimación", category: "Negocios · Hobbies", description: "Entendé la sublimación desde la técnica y su potencial como línea de productos y servicios." },
  },
  {
    number: "02",
    level: "war-mode",
    category: "Oficios / skills",
    title: "Carpintería y Muebles de Melamina",
    slug: "carpinteria-y-muebles-de-melamina",
    description: "De los fundamentos al mueble terminado: aprender haciendo.",
    longDescription: "Una formación para entender el oficio, ganar seguridad y construir con más criterio: medición, herramientas, madera, melamina y proyectos reales.",
    officialUrl: "https://go.hotmart.com/U105088163T?ap=74a2",
    status: "Curso disponible",
    image: "/courses/carpinteria.webp",
    catalog: { title: "Carpintería y Muebles de Melamina", category: "Oficios · Skills", description: "De los fundamentos al mueble terminado: una ruta clara para aprender haciendo." },
  },
  {
    number: "03",
    level: "start-smart",
    category: "Manualidades & creatividad",
    title: "Academia del Macramé",
    slug: "academia-del-macrame",
    description: "Nudos, proyectos y práctica guiada para transformar inspiración en resultado.",
    longDescription: "De la inspiración al resultado: nudos, proyectos y práctica guiada en un solo lugar. Un espacio para aprender haciendo y convertir una idea manual en una skill concreta.",
    officialUrl: "https://go.hotmart.com/B104803495T?ap=8974",
    status: "Curso disponible",
    image: "/courses/academia-del-macrame-user-reference.jpg",
    catalog: { title: "Academia del Macramé", category: "Manualidades · Creatividad", description: "Nudos, proyectos y práctica guiada para transformar inspiración en resultados." },
    featured: true,
  },
  {
    number: "04",
    level: "start-smart",
    category: "Hobbies",
    title: "Curso Coctelería de Autor Online",
    slug: "curso-cocteleria-de-autor-online",
    description: "Técnica, creatividad y una mirada más profesional del bar.",
    longDescription: "Aprendé a crear cócteles con una base más sólida, entendiendo sabores, combinaciones y recursos para desarrollar tu propio estilo.",
    officialUrl: "https://go.hotmart.com/U105038331X?dp=1",
    status: "Ver disponibilidad",
    image: "/courses/cocteleria.webp",
    catalog: { title: "Curso Coctelería de Autor Online", category: "Hobbies", description: "Aprendé sabores, combinaciones y recursos para desarrollar tu propio estilo." },
  },
  {
    number: "05",
    level: "war-mode",
    category: "Automotor",
    title: "Car Detailing Pro",
    slug: "car-detailing",
    description: "Interiores, pulido y ópticas. Paso a paso, sin tecnicismos raros.",
    longDescription: "Aprendé a restaurar interiores, pulir pintura, recuperar ópticas y usar productos y máquinas de detailing con criterio. Una ruta práctica para mejorar autos, subir su valor o empezar un servicio con base real.",
    officialUrl: "https://go.hotmart.com/R104881712P?ap=7e05",
    status: "Curso disponible",
    image: "/courses/car-detailing.webp",
    catalog: { title: "Car Detailing", category: "Automotor", description: "Interiores, pulido, ópticas y más: paso a paso y sin tecnicismos innecesarios." },
    featured: true,
  },
  {
    number: "06",
    level: "war-mode",
    category: "Automotor",
    title: "Mecánica de Motos VIP",
    slug: "mecanica-de-motos-vip",
    description: "Mantenimiento, diagnóstico y motor para entender una moto de verdad.",
    longDescription: "Una formación pensada para pasar de tener una idea general a entender cómo funciona una moto y cómo trabajarla con más seguridad: mantenimiento básico, diagnóstico y motor.",
    officialUrl: "https://go.hotmart.com/O104962434L",
    status: "Ver disponibilidad",
    image: "/courses/pexels-mickhaupt-11890953.webp",
    catalog: { title: "Mecánica de Motos VIP", category: "Automotor", description: "Del mantenimiento básico al diagnóstico y motor: entendé tu moto de verdad." },
    featured: true,
  },
  {
    number: "07",
    level: "start-smart",
    category: "Música & voz",
    title: "Aprenda a Cantar con Adrián Lozano",
    slug: "aprenda-a-cantar-con-adrian-lozano",
    description: "Técnica vocal para empezar a entrenar la voz con más orden y menos caos.",
    longDescription: "Una introducción práctica para entender qué ajustar, cómo entrenar y cómo empezar a trabajar la voz con más orden. La información pública del curso queda conectada al catálogo oficial mientras completamos la ficha original.",
    officialUrl: "https://go.hotmart.com/H104958164K?ap=3273",
    status: "Ver disponibilidad",
    image: "/courses/canto.webp",
    catalog: { title: "Aprenda a Cantar con Adrián Lozano", category: "Música", description: "Entrená tu voz con una ruta práctica para ganar técnica, control y confianza al cantar." },
    featured: true,
  },
  {
    number: "08",
    level: "start-smart",
    category: "Negocios / estética",
    title: "Master en miradas: Todo sobre cejas y pestañas",
    slug: "master-en-miradas-todo-sobre-cejas-y-pestanas",
    description: "De la técnica de belleza a una habilidad con potencial de ingresos.",
    longDescription: "Una ruta ordenada para aprender técnicas de cejas y pestañas desde cero, practicar con criterio y empezar a construir un servicio propio.",
    officialUrl: "https://go.hotmart.com/W104803503H",
    status: "Curso disponible",
    image: "/courses/miradas.webp",
    catalog: { title: "Master en miradas", category: "Negocios · Estética", description: "Cejas y pestañas: de la técnica a una práctica profesional que puedas cobrar." },
  },
  {
    number: "09",
    level: "start-smart",
    category: "Oficios / skills",
    title: "Tu Negocio de Jabones Artesanales",
    slug: "tu-negocio-de-jabones-artesanales",
    description: "Una ruta clara para crear, presentar y vender jabones con más criterio.",
    longDescription: "Aprendé a crear, presentar y vender jabones artesanales con una guía más ordenada y aterrizada. La información pública del curso queda conectada al catálogo oficial mientras completamos la ficha original.",
    officialUrl: "https://go.hotmart.com/F104947873X",
    status: "Ver disponibilidad",
    image: "/courses/jabones.webp",
    catalog: { title: "Tu Negocio de Jabones Artesanales", category: "Manualidades · Creatividad", description: "Aprendé a crear jabones artesanales y convertí el proceso en una propuesta propia." },
    featured: true,
  },
  {
    number: "10",
    level: "war-mode",
    category: "Decoración / oficios",
    title: "Ploteo Decorativo: Instalación, Técnica y Negocio",
    slug: "ploteo-decorativo-deco-wrap",
    description: "Aprendé a revestir muebles y espacios con vinilo decorativo.",
    longDescription: "De una mesa a una pared: aprendé a preparar superficies, colocar vinilo decorativo y resolver bordes y terminaciones con práctica sobre proyectos reales. DecoWrap organiza técnica, instalación y criterios para ofrecer este servicio.",
    officialUrl: "https://go.hotmart.com/U108849283A",
    status: "Curso disponible",
    image: "/courses/deco-wrap-cover.webp",
    catalog: { title: "DecoWrap · Ploteo Decorativo", category: "Decoración · Oficios", description: "Vinilo para muebles, paredes y ambientes: técnica, instalación y aplicación profesional." },
  },
  {
    number: "11",
    level: "war-mode",
    category: "Automotor / negocios",
    title: "Administración de Taller",
    slug: "administracion-de-taller",
    description: "Clientes, costos, proveedores y procesos para administrar el negocio detrás del taller.",
    longDescription: "Saber reparar vehículos no significa automáticamente saber administrar un taller. Esta formación pone el foco en la operación del negocio: finanzas, presupuestos, clientes, proveedores, equipo y herramientas de gestión.",
    officialUrl: "https://go.hotmart.com/E106993767F",
    status: "Curso disponible",
    image: "/courses/administracion-taller-v20260930.webp",
    catalog: { title: "Administración de Taller", category: "Automotor · Negocios", description: "Ordená la gestión del taller con más control sobre clientes, costos, equipo y procesos." },
  },
  {
    number: "12",
    level: "war-mode",
    category: "Automotor / especialización",
    title: "Sistemas de Seguridad Total",
    slug: "sistemas-de-seguridad-total",
    description: "Formación técnica para profundizar en sistemas de seguridad automotriz.",
    longDescription: "Una especialización de siete módulos para estudiar sistemas de seguridad automotriz con una ruta técnica estructurada. Pensada para quienes quieren sumar criterio profesional y ampliar sus capacidades dentro del sector automotor.",
    officialUrl: "https://go.hotmart.com/D106993769O",
    checkoutUrl: "https://go.hotmart.com/D106993769O?ap=2bad",
    status: "Curso disponible",
    image: "/courses/pexels-tima-miroshnichenko-5860098.webp",
    catalog: { title: "Sistemas de Seguridad Total", category: "Automotor · Especialización", description: "Una ruta técnica de siete módulos sobre seguridad automotriz." },
  },
  {
    number: "13",
    level: "war-mode",
    category: "Oficios / skills",
    title: "Plomería Profesional",
    slug: "plomeria-profesional",
    description: "Fundamentos, instalación y reparación en una formación práctica de 59 clases.",
    longDescription: "Una ruta práctica para avanzar desde los fundamentos de plomería hasta instalaciones, reparaciones y procedimientos más profesionales. Incluye 59 clases, cerca de 17 horas de contenido original y certificación.",
    officialUrl: "https://go.hotmart.com/U107095157L?ap=e91c",
    status: "Curso disponible",
    image: "/courses/plomeria-profesional.webp",
    catalog: { title: "Plomería Profesional", category: "Oficios · Skills", description: "Aprendé plomería desde las bases hasta procedimientos de aplicación profesional." },
  },
  {
    number: "14",
    level: "start-smart",
    category: "Manualidades & creatividad",
    title: "Resina Epóxica",
    slug: "resina-epoxica",
    description: "Una entrada práctica para crear productos, superficies y proyectos con resina.",
    longDescription: "Aprendé a trabajar con resina epóxica desde cero y empezá a aplicarla en objetos, superficies y proyectos propios. Una skill visual y práctica para entender materiales, preparación, mezcla y terminaciones.",
    officialUrl: "https://go.hotmart.com/O105088058Y?ap=8534",
    status: "Curso disponible",
    image: "/courses/resina-epoxica.webp",
    catalog: { title: "Resina Epóxica", category: "Manualidades · Creatividad", description: "Empezá desde cero y convertí la resina en proyectos concretos." },
  },
  {
    number: "15",
    level: "war-mode",
    category: "Estética / servicios",
    title: "Depilación Profesional con Cera",
    slug: "depilacion-profesional-con-cera",
    description: "Método, higiene y técnica para trabajar distintas zonas y tipos de piel.",
    longDescription: "No alcanza con calentar cera y aplicarla. La diferencia profesional está en saber qué usar, cómo aplicarlo, sobre qué piel y con qué protocolo. La formación reúne dos sistemas de depilación, práctica sobre modelos reales y criterios de higiene y seguridad.",
    officialUrl: "https://go.hotmart.com/J104803489M",
    status: "Curso disponible",
    image: "/courses/pexels-n-voitkevich-5128227.webp",
    catalog: { title: "Depilación Profesional con Cera", category: "Estética · Servicios", description: "Aprendé depilación con método, higiene y aplicación profesional." },
  },
  {
    number: "27",
    level: "start-smart",
    category: "Música / producción",
    title: "Beat Pro",
    slug: "beat-pro",
    description: "Ritmo, compás y groove para darle estructura a tus ideas musicales.",
    longDescription: "Tenés ideas, abrís el proyecto y el beat no termina de caminar. Beat Pro propone empezar por la base: entender el pulso, las subdivisiones y el compás, y llevarlos a ejercicios y proyectos propios. Una ruta online para músicos y productores que quieren crear con más criterio, desde cero y a su ritmo.",
    officialUrl: "https://go.hotmart.com/P109241664N",
    status: "Ver disponibilidad",
    image: "/courses/beat-pro-card.webp",
    catalog: { title: "Beat Pro", category: "Música · Producción", description: "Dale pulso a tus ideas: aprendé ritmo, compás y groove para crear beats con más intención." },
  },
  {
    number: "16",
    level: "start-smart",
    category: "Manualidades & creatividad",
    title: "Accesorios en Resina para Emprender",
    slug: "accesorios-en-resina",
    description: "Materiales, proceso y práctica para convertir resina en accesorios concretos.",
    longDescription: "No necesitás empezar con un taller enorme. Esta formación propone una entrada práctica para entender la resina, crear accesorios reales y mejorar cada pieza con un proceso más ordenado.",
    officialUrl: "https://go.hotmart.com/E104803410I",
    orderBumpUrl: "https://go.hotmart.com/E104803410I?ap=12f7",
    status: "Curso disponible",
    image: "/courses/pexels-cottonbro-4686938.webp",
    catalog: { title: "Accesorios en Resina para Emprender", category: "Manualidades · Creatividad", description: "Una ruta inicial para crear accesorios con resina y desarrollar productos propios." },
  },
  {
    number: "17",
    level: "start-smart",
    category: "Manualidades & decoración",
    title: "Piezas Decorativas en Cemento",
    slug: "piezas-decorativas-en-cemento",
    description: "Del material a la terminación: creá objetos decorativos con un método claro.",
    longDescription: "Pasá de guardar referencias a entender cómo se construye una pieza. El curso organiza materiales, preparación, moldes y terminaciones para llevar una idea visual a un objeto real.",
    officialUrl: "https://go.hotmart.com/I104803402L",
    orderBumpUrl: "https://go.hotmart.com/I104803402L?ap=81f2",
    status: "Curso disponible",
    image: "/courses/pexels-koolshooters-9736766.webp",
    catalog: { title: "Piezas Decorativas en Cemento", category: "Manualidades · Decoración", description: "Aprendé a crear piezas de cemento desde cero, con atención al proceso y los acabados." },
  },
  {
    number: "18",
    level: "start-smart",
    category: "Gastronomía & emprendimiento",
    title: "Full Repostería desde Cero",
    slug: "full-reposteria-desde-cero",
    description: "Técnicas, recetas y ejecución para aprender repostería con más estructura.",
    longDescription: "Probar recetas sueltas no es lo mismo que aprender repostería. Esta formación ordena las bases, las preparaciones y la ejecución para que puedas entender lo que hacés y repetir mejores resultados.",
    officialUrl: "https://go.hotmart.com/H107130583U",
    orderBumpUrl: "https://go.hotmart.com/H107130583U?ap=1e1c",
    status: "Curso disponible",
    image: "/courses/pexels-tuti-isnawati-2160809826-41764589.webp",
    catalog: { title: "Full Repostería desde Cero", category: "Gastronomía · Emprendimiento", description: "Una puerta de entrada ordenada a técnicas y productos de repostería." },
  },
  {
    number: "19",
    level: "start-smart",
    category: "Manualidades & emprendimiento",
    title: "Velas Artesanales para Emprender",
    slug: "velas-artesanales-para-emprender",
    description: "Materiales, temperatura, aroma y acabado para crear velas con criterio.",
    longDescription: "Una vela puede parecer simple hasta que intentás controlar materiales, temperatura, aroma y resultado. Esta formación reúne esas variables en una ruta práctica para crear distintos tipos de velas y productos propios.",
    officialUrl: "https://go.hotmart.com/R104803400E",
    orderBumpUrl: "https://go.hotmart.com/R104803400E?ap=ec9e",
    status: "Curso disponible",
    image: "/courses/pexels-vlada-karpovich-6755796.webp",
    catalog: { title: "Velas Artesanales para Emprender", category: "Manualidades · Emprendimiento", description: "Aprendé el proceso detrás de una vela y convertí la práctica en productos propios." },
  },
  {
    number: "20",
    level: "war-mode",
    category: "Oficios / especialización",
    title: "Aprende Costura Industrial",
    slug: "aprende-costura-industrial",
    description: "Confección, patronaje y método para construir prendas con una mirada profesional.",
    longDescription: "No se trata solamente de usar una máquina. Es una ruta estructurada para pasar de coser piezas aisladas a comprender patronaje, confección y construcción de prendas con una progresión técnica más profunda.",
    officialUrl: "https://go.hotmart.com/S107732244J?dp=1",
    orderBumpUrl: "https://go.hotmart.com/S107732244J?ap=e714",
    status: "Curso disponible",
    image: "/courses/costura-industrial-user-reference.jpg",
    catalog: { title: "Aprende Costura Industrial", category: "Oficios · Especialización", description: "Una formación técnica para comprender y producir prendas con método." },
  },
  {
    number: "21",
    level: "war-mode",
    category: "Oficios / skills",
    title: "Soy Barbero",
    slug: "soy-barbero",
    description: "Técnica de barbería, práctica y mirada profesional desde los fundamentos.",
    longDescription: "De un corte prolijo a un servicio profesional hay técnica, práctica y atención al detalle. Soy Barbero reúne fundamentos y trabajo con cortes para quienes empiezan y para quienes buscan mejorar su ejecución y construir una práctica más profesional.",
    officialUrl: "https://go.hotmart.com/C107732309U",
    orderBumpUrl: "https://go.hotmart.com/C107732309U?ap=5fb6",
    status: "Curso disponible",
    image: "/courses/pexels-zvolskiy-1805600.webp",
    catalog: { title: "Soy Barbero", category: "Oficios · Skills", description: "Una formación de barbería que conecta técnica, práctica y desarrollo profesional." },
  },
  {
    number: "22",
    level: "start-smart",
    category: "Idiomas",
    title: "Japonés Básico",
    slug: "japones-basico",
    hidden: true,
    description: "Empezá a entender el idioma japonés y sus sistemas de escritura con una ruta ordenada.",
    longDescription: "El japonés deja de parecer un muro de símbolos cuando empezás a entender cómo está construido. Esta formación presenta sus sistemas de escritura, lecciones para principiantes y contenidos culturales en un recorrido pensado para empezar desde cero.",
    officialUrl: "https://go.hotmart.com/S107732338D",
    status: "Curso disponible",
    image: "https://img.youtube.com/vi/pB_542j0gP4/hqdefault.jpg",
    catalog: { title: "Japonés Básico", category: "Idiomas", description: "Una entrada guiada al japonés: escritura, idioma y cultura desde las bases." },
  },
  {
    number: "23",
    level: "war-mode",
    category: "IA / negocios digitales",
    title: "Digital Profit Lab Academy",
    slug: "digital-profit-lab-academy",
    description: "Aplicá IA a la creación, el marketing y la operación de proyectos digitales.",
    longDescription: "Aprender una herramienta puede durar meses; integrar IA en tu forma de trabajar puede acompañar muchos proyectos. Digital Profit Lab Academy recorre flujos de trabajo con IA para crear productos digitales, contenido y sitios, y para apoyar marketing, automatización y productividad.",
    officialUrl: "https://go.hotmart.com/E107732386E",
    status: "Curso disponible",
    image: "/courses/digital-profit-lab-v20260927.webp",
    catalog: { title: "Digital Profit Lab Academy", category: "IA · Negocios digitales", description: "IA aplicada a workflows profesionales, productos digitales, marketing y operaciones." },
  },
  {
    number: "24",
    level: "war-mode",
    category: "Oficios / restauración",
    title: "Restauración Artesanal de Muebles",
    slug: "restauracion-artesanal-de-muebles",
    description: "Conocé materiales, técnicas y procesos para recuperar muebles con criterio.",
    longDescription: "Un recorrido por la madera y la restauración artesanal para comprender materiales, reconocer problemas y trabajar en la recuperación de muebles. La formación del Instituto Superior ISE organiza el aprendizaje en cuatro módulos online, a tu ritmo.",
    officialUrl: "https://go.hotmart.com/P108849843H",
    status: "Curso disponible",
    image: "/courses/restauracion-artesanal-de-muebles-user-reference.jpg",
    catalog: { title: "Restauración Artesanal de Muebles", category: "Oficios · Restauración", description: "Una ruta para comprender materiales y recuperar muebles con práctica artesanal." },
  },
  {
    number: "25",
    level: "start-smart",
    category: "Gastronomía / oficios",
    title: "Panadería desde cero",
    slug: "panaderia-desde-cero",
    description: "Empezá con ingredientes, higiene y técnicas esenciales de panadería.",
    longDescription: "Aprendé las bases de la panadería desde casa: organización del área de trabajo, harinas, levaduras, amasado y fermentación. Una introducción práctica que también plantea cómo transformar lo aprendido en un pequeño emprendimiento.",
    officialUrl: "https://go.hotmart.com/W108849881I",
    status: "Curso disponible",
    image: "/courses/panaderia-desde-cero-user-reference.jpg",
    catalog: { title: "Panadería desde cero", category: "Gastronomía · Oficios", description: "Ingredientes, amasado y fermentación para aprender el oficio desde las bases." },
  },
  {
    number: "26",
    level: "war-mode",
    category: "Automotor / oficios",
    title: "Curso de Electricidad Automotriz Básica",
    slug: "electricidad-automotriz-basica",
    description: "Entendé circuitos, mediciones y fundamentos eléctricos del vehículo.",
    longDescription: "Una base técnica para comprender la electricidad automotriz y avanzar hacia el diagnóstico: magnitudes, circuitos, multímetro, ley de Ohm y relés. El programa de Automotriz En Video presenta estos temas como fundamentos para trabajar con vehículos actuales.",
    officialUrl: "https://go.hotmart.com/F108849925J",
    checkoutUrl: "https://go.hotmart.com/F108849925J?ap=cd19",
    status: "Curso disponible",
    image: "/courses/electricidad-automotriz-card.webp",
    catalog: { title: "Electricidad Automotriz Básica", category: "Automotor · Oficios", description: "Circuitos, multímetro y mediciones para construir una base de diagnóstico." },
  },
];

// Keep the editorial priority shared by the full catalogue and both mode rails.
const FEATURED_ORDER = ["aprende-costura-industrial", "restauracion-artesanal-de-muebles", "panaderia-desde-cero", "electricidad-automotriz-basica", "el-rentable-negocio-de-la-sublimacion", "digital-profit-lab-academy"];
export const PUBLIC_COURSES = COURSES.filter((course) => !course.hidden).sort((a, b) => {
  const priority = (slug: string) => {
    const index = FEATURED_ORDER.indexOf(slug);
    return index === -1 ? FEATURED_ORDER.length : index;
  };
  return priority(a.slug) - priority(b.slug);
});

export const MODE_ONE = PUBLIC_COURSES.filter((course) => course.level === "start-smart");
const NINJA_ORDER = [
  "el-rentable-negocio-de-la-sublimacion",
  "aprende-costura-industrial",
  "restauracion-artesanal-de-muebles",
  "digital-profit-lab-academy",
  "car-detailing",
  "electricidad-automotriz-basica",
];
export const MODE_TWO = PUBLIC_COURSES
  .filter((course) => course.level === "war-mode")
  .sort((a, b) => {
    const aIndex = NINJA_ORDER.indexOf(a.slug);
    const bIndex = NINJA_ORDER.indexOf(b.slug);
    const aPriority = aIndex === -1 ? NINJA_ORDER.length : aIndex;
    const bPriority = bIndex === -1 ? NINJA_ORDER.length : bIndex;
    return aPriority - bPriority;
  });

export function getCourseBySlug(slug: string) {
  return PUBLIC_COURSES.find((course) => course.slug === slug);
}
