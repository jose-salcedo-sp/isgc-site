# ISGC · Dirección de desarrollo web

Dirección editorial y técnica · 7 septiembre 2026 · Implementación en curso. Última revisión: 15 de diciembre de 2026.

Las secciones 1 a 5 registran la propuesta inicial. Las secciones posteriores la sustituyen cuando se contradicen; la §8 resume lo que cambió después de octubre. Para reglas vigentes de diseño y redacción, consulta `Identidad Visual.md` e `Identidad Verbal.md`.

**Objetivo:** una puerta de entrada a la carrera y una herramienta cotidiana para su comunidad, con igual prioridad para aspirantes y alumnos. Identidad académica contemporánea, cálida y rigurosa; fotografía real, proyectos explicados y navegación directa.

## 1. Referentes y decisión

Investigación realizada por dos subagentes GPT‑5.6 Luna, esfuerzo medium, y revisada antes de elaborar esta propuesta.

| Referente oficial | Patrón observado | Aplicación a ISGC |
| --- | --- | --- |
| [MIT EECS](https://engineering.mit.edu/department/electrical-engineering-computer-science) y [Stanford CS](https://www.cs.stanford.edu/academics-overview/academics-bachelors-program) | Formación conectada con investigación y proyectos | Mostrar resultados del aprendizaje junto al programa |
| [CMU, recursos de alumnos](https://csd.cs.cmu.edu/academics/current-student-resources/undergraduate) | Herramientas, asesoría y requisitos agrupados | Centro de alumnos con tareas frecuentes al inicio |
| [Oxford CS](https://www.cs.ox.ac.uk/admissions/undergraduate/courses/home.html) | Explica cómo se aprende y orienta hacia admisiones | Conectar laboratorios, docentes y experiencias concretas |
| [ETH, Computer Science](https://inf.ethz.ch/studies/bachelor.html) | Progresión curricular y documentos localizables | Plan de estudios antes de información secundaria |
| [Imperial Computing](https://www.imperial.ac.uk/study/courses/undergraduate/computing-beng/) | Fundamentos, proyectos y orientación de ingreso | Resolver dudas y facilitar el siguiente paso |

**Síntesis de diseño:** jerarquía legible, tareas visibles y evidencia auténtica pueden facilitar comprensión e interés. Son inferencias; las fuentes no demuestran mayor atención o conversión. Adoptamos un sitio de varias páginas con portada breve. Descartamos las áreas sugeridas por un informe como “especialidades” sin respaldo local y cualquier propuesta que relegue a los alumnos al final.

## 2. Paleta y dirección visual

Se conservan los dos tonos solicitados del mockup; su equivalencia con el manual de marca deberá confirmarse.

| Color       | HEX       | Función                                 |
| ----------- | --------- | --------------------------------------- |
| Tinto       | `#8A1538` | Acción principal, enlaces, identidad    |
| Dorado      | `#B08D4F` | Detalles, numeración, acentos puntuales |
| Marfil      | `#F7F4EE` | Fondo predominante, calidez             |
| Blanco      | `#FFFFFF` | Superficies y texto sobre tinto         |
| Grafito     | `#262326` | Texto principal y pie de página         |
| Gris piedra | `#625D59` | Texto secundario                        |

En código, el token `dorado` vale `#8B6427` desde el PR #15: el `#B08D4F` original tiene un contraste de 3,1:1 sobre blanco y no alcanza AA para texto. `#B08D4F` sigue en la selección de texto y en la imagen OG.

Fondos claros dominantes; tinto concentrado en jerarquía y dorado escaso. Texto grafito sobre dorado; evitar dorado como texto pequeño sobre blanco. Verificar contrastes de todas las combinaciones y estados antes de publicar.

Tipografía propuesta (sustituida por Satoshi en la §6): Source Sans 3 para navegación y lectura; Source Serif 4 solo en títulos editoriales. Cuerpo de 16–18 px, líneas de 60–70 caracteres. Retícula máxima de 1200 px, 12 columnas en escritorio y una columna en móvil; márgenes de 20–24 px. Espaciado generoso, bordes discretos y radios de 8 px. Fotografías de alumnos trabajando, laboratorios y resultados con pies informativos. Sin gradientes protagonistas, carruseles automáticos ni hexágonos decorativos repetidos. Usar el logo blanco sobre tinto; solicitar original vectorial antes de ampliarlo.

## 3. Layout final

**Encabezado persistente:** marca UP + ISGC y campus; navegación «Avisos», «Carrera», «Proyectos», «Egresados», «Recursos»; acción «Admisiones». En móvil, «Recursos» permanece visible junto al menú. Sin selector obligatorio de audiencia.

**Portada, en este orden:**

1. **Hero editorial 55/45.** Nombre oficial, descriptor Computer Science and Engineering, una frase de propósito y foto real de un proyecto con contexto. Acciones «Conoce la carrera» y «Soy alumno», de igual visibilidad. Altura moderada para anticipar el siguiente bloque.
2. **Actualidad útil.** Un aviso vigente, próximo evento y accesos a UP4U, Tu Ruta Ideal y directorio. Fechas explícitas; ocultar avisos vencidos. El alumno resuelve tareas sin recorrer la narrativa de admisión.
3. **Qué aprenderás y construirás.** Tres capacidades respaldadas por el plan y dos proyectos destacados: problema, solución, autores y aprendizaje. Enlaces al plan y Media Lab.
4. **Tu formación.** Resumen de progresión académica, plan oficial descargable y especialidades vigentes; CTA «Explora el plan de estudios». Requisitos y semestres completos en la página de carrera.
5. **Personas y oportunidades.** Dos docentes con áreas de trabajo, una experiencia de egresado y enlace a prácticas. Testimonios identificados y autorizados; empresas solo con relación comprobada.
6. **Vida ISGC.** Tres noticias o eventos recientes y una imagen de campus. Evitar repetir el aviso prioritario.
7. **Siguiente paso.** Dos bloques equivalentes: aspirantes → admisiones, becas y contacto; alumnos → coordinación, trámites y recursos. FAQ breve por audiencia. Pie con reglamentos, privacidad, redes y datos institucionales.

**Mapa de páginas y contenido:**

| Ruta | Contenido y prioridad |
| --- | --- |
| `/carrera` | Perfil, cómo se aprende, equipo académico, plan por semestre, especialidades, doble carrera, campo profesional y FAQ de ingreso |
| `/hall-of-fame` | Egresados destacados y sus testimonios; cada perfil se publica con autorización |
| `/aspirantes` | Proceso oficial de admisión, becas/financiamiento, visita y contacto de Admisiones |
| `/recursos` (antes `/alumnos`, que ahora redirige) | Avisos → accesos frecuentes → recursos agrupados en estudio, trámites y desarrollo profesional; filtro local por nombre |
| `/proyectos` | Proyectos actuales y Media Lab; ficha con problema, proceso, resultado, fecha y equipo; historia en archivo |
| `/avisos` | Noticias, eventos y convocatorias vigentes |
| `/oportunidades` | Prácticas y empleo, orientación CV/LinkedIn/GitHub, portales; vacantes propias solo si existe responsable |

En Recursos se conservan Office 365, GPA Calculator, pagos, Tesorería, LeetCode, reglamentos, kardex y servicios escolares. En móvil: texto antes de imagen, listas verticales y acordeones solo para contenido secundario; sin navegación horizontal obligatoria ni plan oculto en pestañas.

## 4. Voz de ISGC

**Rigurosa, cercana y orientada a las personas.** La [identidad UP](https://www.up.edu.mx/sobre-la-universidad-fundamentos-y-valores/) vincula rigor científico, formación integral, humanismo cristiano, responsabilidad y servicio. Traducir esos principios en decisiones, experiencias y consecuencias humanas de la tecnología.

Hablar de «tú» para orientar y de «nosotros» para compromisos institucionales. Frases breves, verbos concretos y tecnicismos explicados. Patrón de copy: **qué haces + cómo lo aprendes + para qué sirve**. Aspirantes necesitan contexto; alumnos, acción, fecha y responsable. Evitar superioridad sin evidencia, promesas de empleo y clichés sobre “revolucionar el futuro”.

Ejemplo aspirantes: «Aprende a diseñar software y sistemas computacionales con rigor técnico y responsabilidad hacia las personas». Ejemplo operativo: «Consulta los requisitos y fechas de tu trámite en Servicios Escolares». CTAs específicos: «Consulta el plan», «Contacta a Coordinación», «Revisa las becas».

## 5. Desarrollo y operación

**Base:** Next.js con App Router y TypeScript; contenido renderizado en servidor, componentes cliente únicamente para menú, búsqueda local y acordeones. Tailwind CSS con tokens semánticos de color, tipografía y espacio. Contenido estable en archivos estructurados; imágenes optimizadas, metadatos por ruta y enlaces descriptivos. Referencias: [Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components) y [Tailwind](https://tailwindcss.com/docs/theme).

**Backend:** no necesario para la primera versión si las actualizaciones pasan por desarrollo. Enlazar admisiones y servicios existentes. Incorporar Supabase únicamente si Coordinación necesita editar noticias, eventos y vacantes sin desarrollador: panel editorial con acceso restringido, borrador/publicación y caducidad; lectura pública solo de lo publicado. [Supabase Auth](https://supabase.com/docs/guides/auth) serviría para el acceso editorial; los permisos deberán limitarse por rol. El centro de alumnos puede ser público: uso interno no implica crear cuentas ni replicar UP4U.

**Antes de desarrollar:** validar nombre, plan vigente, especialidades y doble carrera con Coordinación; las fuentes [UP institucional](https://www.up.edu.mx/educacion-facultad-de-ingenieria-oferta-academica-licenciatura-ingenieria-en-sistemas-y-graficas-computacionales/) y [CSE Guadalajara](https://movil.up.edu.mx/gdl/ingenieria-en-sistemas-y-graficas-computacionales) no deben mezclarse sin revisión. Confirmar becas, contactos, enlaces y derechos de imágenes. No asumir vigentes las cifras ni requisitos del mockup; proyectos de 2013–2015 deben presentarse como históricos.

**Criterios de entrega futura:** tareas frecuentes a un clic desde Alumnos; plan y admisiones a máximo dos desde portada; revisión móvil a 360/390 px y escritorio, teclado y foco visible; objetivo WCAG 2.2 AA y carga inicial ligera. Cada contenido operativo tendrá responsable y fecha de revisión. Medir por separado acceso a herramientas y clics a admisiones/plan; validar comprensión con alumnos y aspirantes antes del lanzamiento.

## 6. Dirección visual actualizada · balance 70/30

La dirección vigente conserva una base institucional y profesional, con acentos juveniles inspirados en interfaces de videojuegos. El 70/30 expresa una intención visual, no una cuota de elementos.

- Mantener Satoshi para lectura y títulos con mayor peso. Monoespaciada solo en etiquetas técnicas pequeñas.
- Conservar tinto, marfil y grafito, con dorado puntual. Radios de 8 px en acciones y filas, 16 px en tarjetas (`rounded-card`), y acciones claras para ambas audiencias.
- Concentrar retículas, geometría tridimensional, numeración y respuestas breves al hover/foco en exploración y proyectos. Respetar movimiento reducido.
- Hero compacto con nombre de carrera principal y eslogan secundario. Usar una ilustración vectorial identificable como tal mientras no existan fotografías propias verificadas.
- No presentar ejemplos como proyectos actuales, ni distribuciones de materias sin validar como un plan oficial. Los eventos pendientes de confirmación permanecen sin publicar; el filtro de caducidad se evalúa en servidor en cada solicitud.
- Pendientes editoriales: plan oficial descargable, fotografías propias, validación institucional de enlaces y oferta académica, testimonios autorizados y noticias verificadas.

### Ajuste visual vigente · tarjetas flotantes

Las zonas que agrupan contenido en cards se presentan como tarjetas separadas sobre el fondo común, con sombras suaves. Las secciones estructurales conservan su ancho completo. Las superficies rellenas no llevan trazos de borde; los contornos se reservan para controles huecos. Se eliminan eyebrows, microetiquetas, chips y numeraciones decorativas. Fechas, autoría y contexto histórico permanecen como texto normal. Esta dirección sustituye las etiquetas técnicas y esquinas marcadas de la iteración anterior.

## 7. Rama `fix/arreglos-visuales` · octubre 2026

Esta dirección sustituye al ajuste de tarjetas flotantes: menos cards, más tipografía, reglas y bandas de color. Cada página tiene una apertura y una animación propias.

**Cambios mayores**

- La carrera se presenta como **Computer Science and Engineering (CSE)** en textos, metadatos, JSON-LD e imagen OG. Siguen diciendo ISGC el dominio, el archivo del logo y las cuentas de redes sociales.
- **Se eliminó `/comunidad`.** El equipo académico vive en la sección Comunidad de la home y `/comunidad` redirige de forma permanente a `/#comunidad` (`next.config.ts`).
- **Contacto de Coordinación:** `malvarezg@up.edu.mx`, con agenda de citas y formulario de justificación de faltas en Recursos.
- **Media Lab** pasa a ser «Archivo histórico». También se quitó «Campo profesional» de Carrera, pero el PR #24 la restauró.
- **Links:** el reset de `a`, `button` e `input` vive ahora en `@layer base`, así que las clases de Tailwind de color y peso sí aplican.
- **Navbar:** es flotante, con paneles por sección y fondo tinto oscuro (`#5D1028`).
- **Home:** tetera de Utah en 3D, historia en scroll y las 57 materias en movimiento.

**Dependencias nuevas**

- `three` y `@types/three`: al fusionarse esta rama, solo para la tetera del hero. Pesa unos 150 KB comprimido y se descarga aparte, después de que la página es interactiva. Desde el PR #29 también carga el visor 3D opcional de los proyectos.
- `lenis`: smooth scroll en escritorio. En móvil el scroll táctil sigue siendo nativo.

La rama se fusionó completa en el PR #23.

## 8. Cambios posteriores · octubre a diciembre 2026

- **#24:** vuelve la sección «Campo profesional» a Carrera.
- **#25:** Oportunidades regresa a la barra de navegación. Los avisos llevan enlace propio, los fijados van primero y la cuenta regresiva se calcula en el servidor. Carrera gana especialidades descritas y una sección de doble carrera.
- **#26 y #27:** la sección de dirección en la portada y el pie muestran a Bernardo Moya de la Mora (director) y a Marcelo Alvarez (coordinador) con sus correos.
- **#28:** la superficie de la tetera aparece con un corte que sube desde la base, y el selector del navbar pasa a ser una pastilla.
- **#29:** Proyectos es una cuadrícula renderizada en servidor con fichas estáticas en `/proyectos/[slug]`, generadas desde `src/content/projects.ts`. Cada ficha entra al sitemap en los tres idiomas.
- **#30:** el contenido de ejemplo se sustituye por datos de fuentes públicas de la UP: 13 proyectos reales, siete especialidades vigentes en Guadalajara, preguntas de admisión, tres perfiles en Egresados y dos avisos. Las fotos del director y del coordinador reemplazan los avatares con iniciales.
- **#31:** el nombre del coordinador queda como Marcelo Alvarez Garza.

**Pendiente al 15 de diciembre de 2026:** la sección de doble carrera en Carrera sigue con texto Lorem ipsum en los tres idiomas.

**Proyectos en inglés (diciembre 2026):** cada proyecto de `src/content/projects.ts` lleva su texto en inglés en `en`, compartido por `en-GB` y `en-US`; `getProject()` y `getProjectsByYear()` lo devuelven en el idioma de la página. Los textos del visor 3D y de la galería viven en `pages.proyectos.media` de los diccionarios. Es una solución provisional: los proyectos se moverán después a una fuente dinámica.
