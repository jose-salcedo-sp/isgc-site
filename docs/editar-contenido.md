# Editar contenido a mano

Guía por tarea: qué archivos tocar para cambiar algo del sitio sin romper otra cosa. Casi todo el texto existe tres veces, una por idioma (`src/dictionaries/es.json`, `en-GB.json` y `en-US.json`). Cuando esta guía dice «los tres diccionarios», el cambio va en los tres. Los detalles del sistema de idiomas están en `docs/i18n.md`.

Antes de publicar cualquier cambio corre `npm run verify`. Las pruebas detectan claves faltantes y metadatos fuera de rango, pero no detectan un texto que solo cambiaste en un idioma.

Reglas de redacción y diseño: `Identidad Verbal.md` e `Identidad Visual.md`. No publiques datos sin fuente, testimonios sin autorización ni fotos sin permiso.

## Personas: director y coordinador

Aparecen en la sección de dirección de la portada, en el pie de página y en el JSON-LD. Para cambiar a una persona o corregir sus datos:

1. **Nombre, correo y foto:** el arreglo `faculty` en `src/content/site-content.ts`. `photoPosition` ajusta el encuadre de la foto (por ejemplo `"center 20%"`).
2. **Foto:** el archivo va en `public/personas/`, con el nombre que diga `photo`.
3. **Cargo:** `faculty.<id>.role` en los tres diccionarios. El `<id>` es el mismo de `site-content.ts` (`bernardo`, `marcelo`).
4. **Correo de Coordinación:** además va en `coordinationEmail` dentro de `src/lib/site.ts`. De ahí lo leen el JSON-LD, Aspirantes, Avisos y el botón «Escribe a Coordinación» de Proyectos.
5. **Fuera del código:** `DESARROLLO-ISGC.md` y el `CLAUDE.md` de la carpeta del becario mencionan a las autoridades.

Si solo cambias el paso 1, el pie y la portada muestran el correo nuevo, pero el JSON-LD y los botones de contacto siguen con el anterior.

## Avisos

Cada aviso vive en dos lugares:

1. **Datos** en `homepageEvents`, dentro de `src/content/site-content.ts`:
   - `id`: clave que une los datos con el texto.
   - `published`: `false` lo oculta sin borrarlo.
   - `startsAt`: fecha del evento (`AAAA-MM-DD`); la cuenta regresiva se calcula con ella.
   - `expiresAt`: último día visible. El aviso desaparece al terminar ese día, hora de Guadalajara.
   - `pinned`: `true` lo pone primero.
   - `href`: enlace externo o `null`.
2. **Texto** en `events.<id>` de los tres diccionarios: `date` (fecha escrita, «5 de enero de 2026»), `title` y `text`.

Avisos, Recursos y la portada se regeneran cada hora (`revalidate = 3600`). Un aviso vencido puede seguir visible hasta una hora, y la cuenta regresiva puede ir una hora atrasada.

## Proyectos

Todo está en `src/content/projects.ts`. Cada proyecto tiene sus textos en español en el objeto y en inglés en su campo `en`; el inglés se comparte entre `en-GB` y `en-US`.

Para agregar uno:

1. Copia una entrada existente y cambia `slug` (en minúsculas, con guiones; será la URL `/proyectos/<slug>`).
2. Llena en español: `title`, `description`, `result`, `metaDescription` y, si el título es largo, `metaTitle`.
3. Llena `en` con lo mismo en inglés. Evita palabras que se escriben distinto en inglés británico y estadounidense.
4. En `team`, cada persona lleva `role` en español y `roleEn` en inglés.
5. Si tiene foto, guárdala en `public/proyectos/covers/` y llena `cover` (`src` y `alt` en español; `en.coverAlt` en inglés). Sin foto, el sitio genera una portada tinto con el título.
6. `projectUrl` y `githubUrl` son opcionales.

`npm run test` revisa que `metaDescription` mida entre 120 y 160 caracteres y que el título con « | CSE» no pase de 60, en los dos idiomas.

La portada destaca dos proyectos fijos, por `slug`, en `homeFeaturedProjectSlugs` de `src/app/[lang]/page.tsx`. Si renombras o borras uno de esos `slug`, el build falla con «Featured home project not found».

## Egresados (Hall of Fame)

El arreglo `alumni` de los tres diccionarios: `name`, `role`, `testimony` e `imageAlt`. Los tres arreglos deben tener las mismas personas en el mismo orden; ninguna prueba lo revisa. Cada testimonio necesita autorización y una fuente.

## Recursos y enlaces

**Un enlace de la lista de Recursos** vive en dos lugares:

1. `studentResources` en `src/content/site-content.ts`: `id`, `href` y `external: true` si sale del sitio. Los enlaces internos se escriben sin idioma (`/carrera#gpa`); el componente agrega `/es`, `/en-GB` o `/en-US`.
2. `resources.items` de los tres diccionarios, con el mismo `id`: `label`, `description` y `group` (`study`, `procedures` o `career`).

Si un `id` existe en `site-content.ts` pero no en el diccionario, el enlace no aparece. No hay error.

**Accesos frecuentes** (el recuadro de arriba en Recursos) son los `id` listados en `featuredIds`, dentro de `src/app/[lang]/recursos/page.tsx`. Esos enlaces no se repiten en la lista de abajo.

**Enlaces institucionales sueltos** (admisiones, becas, reglamentos, redes sociales, plan de estudios en PDF, formulario de faltas, agenda de Coordinación): el objeto `externalLinks` en `src/content/site-content.ts`.

## Materias del plan de estudios

El plan oficial vive en `src/data/curriculum.json`. Los diccionarios tienen una copia de nombres y descripciones que genera un script; no la edites a mano.

- **Corregir el nombre o la descripción en español:** `courses` en `curriculum.json`.
- **Corregir el inglés:** `scripts/course-translations.en-GB.json` y `scripts/course-translations.en-US.json`.
- Después de cualquiera de los dos, corre `node scripts/sync-course-translations.mjs` y luego `npm run fix`.

Agregar o quitar una materia es más delicado, porque el mapa curricular y la seriación dependen de `graph` en el mismo archivo:

1. Agrega la materia a `courses` (con `id`, `name`, `semester`, `credits`, `kind`, `areas` y `description`).
2. Agrega su nodo a `graph.nodes`.
3. Agrega una arista `includes` desde su semestre (`semester-N`) en `graph.edges`.
4. Si tiene seriación, agrega aristas `relates` de la materia previa a la siguiente (`a` es la previa y `b` la que sigue). Con ellas se ilumina la cadena al pasar el mouse en el plan por semestre.
5. Agrega su traducción en los dos archivos de `scripts/` y corre el script.

Los números «10 semestres» y «57 materias» de Carrera se calculan de `curriculum.json`; no hay que cambiarlos a mano.

## Especialidades

Hay dos listas distintas, y ninguna se lee de `curriculum.json`:

- **Carrera** muestra las siete especialidades vigentes desde `pages.carrera.specialtyList` de los tres diccionarios.
- **La portada** menciona solo dos, «Ciencia de datos» y «Efectos visuales», desde `specialties` de los tres diccionarios, en la frase «En el mapa curricular profundizas en…».

`specialties`, `electives`, `careerFields`, `glanceAreas` y `sources` de `curriculum.json` son referencia con fuentes; el sitio no los muestra. Si cambian las especialidades oficiales, actualiza `curriculum.json` como registro y los diccionarios para que se vea.

## Preguntas frecuentes

- **Aspirantes:** `faqs.aspirantes` de los tres diccionarios. También alimentan el JSON-LD `FAQPage`, así que lo que digan tiene que coincidir con lo que se ve.
- **Carrera:** `pages.carrera.admissionFaqs`, otra lista independiente.

## Menú

`nav.items` de los tres diccionarios. Cada elemento tiene `href` (sin idioma), `label` y `sections`, una lista de anclas de la misma página (`id` y `label`). Cada `id` debe existir como `id` de una sección en la página; si cambias uno de los dos lados, el enlace deja de funcionar sin aviso. Los tres diccionarios deben tener los mismos elementos en el mismo orden.

## Textos generales y metadatos

Todo lo demás está en los tres diccionarios, bajo `pages.<página>`. Cada página tiene `meta.title` (60 caracteres o menos con « | CSE») y `meta.description` (entre 120 y 160 caracteres). La página Recursos usa la clave `pages.alumnos`, por su nombre anterior.

La imagen para redes sociales (`src/app/[lang]/opengraph-image.tsx`) toma el título del hero de la portada (`pages.home.hero.title`, sin el punto final). La sigla «CSE», la línea «Universidad Panamericana · Guadalajara» y los colores están escritos en el propio archivo.

## Fecha del sitemap

No hace falta cambiarla. Al hacer commit de una página, el hook `.githooks/pre-commit` pone la fecha del día en `siteLastModified` (`src/lib/site.ts`). Todas las entradas del sitemap comparten esa fecha.
