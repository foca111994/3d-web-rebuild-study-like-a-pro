# Vista previa al compartir cursos

Cada curso visible en el catálogo necesita una vista previa propia antes de publicarse:

1. Definir `catalog.title` y `catalog.description` en `client/src/lib/courses.ts`. La descripción debe explicar la skill con un copy breve y concreto, sin promesas de resultados.
2. Crear `client/public/social-previews/<slug>-red.jpg` a 1200 × 675 px. Usar una imagen relacionada con el curso y el logo oficial de Study Like a Pro. Esta portada social es independiente de la tarjeta del catálogo y del hero interior.
3. Ejecutar `npm run check` y `npm run build`. El build falla si falta el título, el copy o la miniatura social de un curso visible.
4. Probar el enlace compartido `https://studylikeapro.art/<slug>/?share=...` en una vista previa antes del despliegue. El HTML generado en `dist/<slug>/index.html` debe incluir `og:title`, `og:description`, `og:image` y sus equivalentes de Twitter. El botón de compartir agrega la frase «Una skill real para el mundo real» cuando el dispositivo ofrece el menú nativo.

Si se reemplaza una miniatura ya compartida, actualizar `SHARE_VERSION` en `client/src/components/ShareCourseButton.tsx` para ofrecer una URL nueva a las aplicaciones que guardan la vista previa en caché.
