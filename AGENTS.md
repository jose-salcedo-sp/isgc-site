# Sitio de CSE: guía para agentes y programadores

Sitio de la carrera Computer Science and Engineering (CSE) de la Universidad Panamericana, campus Guadalajara. El nombre oficial de la carrera es Ingeniería en Sistemas y Gráficas Computacionales (ISGC). Next.js App Router, lint estricto con reglas anti-slop, Vitest y React Doctor.

Este archivo es la fuente única de reglas para cualquier agente: `CLAUDE.md` lo importa, y Cursor y Codex lo leen directamente.

## Documentos

| Archivo | Para qué |
| --- | --- |
| `docs/i18n.md` | Idiomas: rutas, proxy, diccionarios, enlaces y cómo agregar una página |
| `docs/movimiento.md` | Animaciones automáticas, cortina entre páginas, scroll suave, escenas de la portada y navbar |
| `docs/editar-contenido.md` | Qué archivos tocar para cambiar personas, avisos, proyectos, recursos, materias o textos |
| `Identidad Visual.md` / `Identidad Verbal.md` | Reglas de diseño y de redacción |
| `DESARROLLO-ISGC.md` | Historia de las decisiones de diseño y contenido |
| `REVIEW.md` | Criterios con los que se revisan los PRs |
| `.cursor/rules/` | Contrato de stack, anti sobreingeniería y SEO |

## Stack

Next.js 16 App Router (TypeScript estricto) · React 19 · React Compiler (solo en builds de producción) · Tailwind v4 · motion · three.js · Lenis · Vitest · Ultracite (oxlint + oxfmt + anti-slop).

## Comandos

| Para qué | Comando | Resultado esperado |
| --- | --- | --- |
| Servidor de desarrollo | `npm run dev` | Next en :3000 |
| Tipos | `npm run typecheck` | sin salida, código 0 |
| Lint y formato | `npm run check` / `npm run fix` | ultracite: 0 errores |
| Código muerto | `npm run deadcode` | reporte de knip (no está en `verify`) |
| Duplicados | `npm run dupes` | reporte de jscpd (no está en `verify`) |
| Pruebas | `npm run test` | todas pasan |
| Build | `npm run build` | código 0 |
| Validación completa | `npm run verify` | tipos + lint + pruebas + build, código 0 |
| Copia de materias | `node scripts/sync-course-translations.mjs` | reescribe `courses` en los tres diccionarios |
| Auditoría React | `npm run doctor` | reporte de react-doctor (80 o más en CI) |

## Estructura

```
src/
  app/[lang]/     rutas por idioma (es, en-GB, en-US); src/proxy.ts redirige las rutas sin idioma
  components/     UI, animación, escenas 3D; graph/ contiene el mapa curricular
  components/seo/ JSON-LD (componente local <JsonLd>)
  content/        enlaces, personas, avisos y proyectos (español + `en` por proyecto)
  data/           curriculum.json: plan oficial con materias, créditos y fuentes
  dictionaries/   todo el texto visible, un JSON por idioma
  lib/            i18n, metadatos, GPA, utilidades del plan y sus pruebas
scripts/          traducciones de materias y el script que las sincroniza
.githooks/        pre-commit: formatea lo que está en stage y actualiza siteLastModified
docs/             guías de sistemas internos (ver «Documentos»)
.cursor/rules/    reglas que Cursor inyecta en cada sesión
```

## Reglas globales

Cosas que aplican a cualquier cambio y que no son evidentes leyendo un solo archivo.

**Rutas e idiomas** (detalle en `docs/i18n.md`)

- Toda página va dentro de `src/app/[lang]/`. El layout raíz no dibuja `<html>`; lo hace `src/app/[lang]/layout.tsx`.
- El proxy no agrega idioma a rutas que contienen un punto: las trata como archivos.
- Ningún texto visible se escribe en un componente. Va en los tres diccionarios (`es`, `en-GB`, `en-US`), con las mismas claves y los arreglos en el mismo orden. Una clave que falte en inglés rompe el typecheck; una que sobre en inglés se ignora sin aviso.
- Todo enlace interno pasa por `localizedPath(locale, ruta)`. Sin eso, el proxy elige el idioma con el navegador y la persona puede cambiar de idioma al hacer clic.
- No edites `courses` en los diccionarios: lo regenera `scripts/sync-course-translations.mjs`.

**CSS global con efectos inesperados** (`src/app/globals.css`)

- Dentro de `.bg-tinto`, `text-grafito` y `text-piedra` se vuelven blancos y `text-dorado` se vuelve `#E2C58F`.
- `.rounded-card` (excepto en imágenes) impone su propia sombra fuera de las capas de Tailwind; una utilidad `shadow-*` en el mismo elemento no la reemplaza.
- Los `<a>` son `inline-block`. El reset de `a`, `button` e `input` vive en `@layer base`, así que las utilidades de color y peso de Tailwind sí aplican.
- Todo elemento con `id` tiene `scroll-margin-top: 104px` para que el navbar flotante no tape las anclas.
- El token `dorado` vale `#8B6427`, más oscuro que el dorado de marca `#B08D4F`, para pasar contraste AA en texto.

**Animación** (detalle en `docs/movimiento.md`)

- Todo `h2` y todo hijo directo de una `.grid` se anima al entrar en pantalla sin que nadie lo pida. `data-reveal="off"` lo desactiva.
- La cortina entre páginas captura los clics en enlaces internos y detiene su propagación: el `onClick` de un `<Link>` no se ejecuta. Para reaccionar a una navegación, escucha `usePathname()`.
- Un elemento con scroll propio necesita `data-lenis-prevent`.
- En las escenas con scroll de la portada, la altura está en CSS y los cortes en JS; se cambian juntos.
- Los colores del mapa curricular se leen de variables CSS y deben ser hexadecimales.

**Build y datos**

- React Compiler solo corre en producción. Un problema de memoización puede no verse en `npm run dev`; pruébalo con `npm run build && npm run start`.
- La portada, Avisos y Recursos se regeneran cada hora (`revalidate = 3600`); lo que dependa de la fecha puede ir hasta una hora atrasado.
- React Doctor penaliza los componentes muy grandes; por eso la página de Carrera está dividida en varios archivos.
- `next dev` vuelve a escribir el bloque final de este archivo. Haz commit de él junto con tu trabajo.

## SEO

- El origen canónico vive en `src/lib/site.ts` (`siteUrl` y datos de la organización). Sin `NEXT_PUBLIC_SITE_URL`, se usa `https://isgc-site.vercel.app`.
- Cada ruta exporta `generateMetadata` con `pageMetadata` o `projectMetadata` (`src/lib/page-metadata.ts`). El título se pinta como `<título> | CSE` (60 caracteres o menos) y la descripción mide entre 120 y 160 caracteres. La portada usa un título absoluto.
- Datos estructurados: siempre el componente local `<JsonLd>`. `src/app/[lang]/layout.tsx` emite `CollegeOrUniversity`; las páginas agregan Course, FAQPage y BreadcrumbList (`PageIntro` agrega la miga de pan). Lo que diga el JSON-LD debe coincidir con lo visible.
- Nada de etiquetas `<meta>` escritas a mano en JSX.
- `src/lib/seo.test.ts` lee las páginas como texto para revisar metadatos y cobertura del sitemap; no importes páginas en esa prueba.
- Los pasos para agregar una ruta están en `docs/i18n.md`. El contrato completo, en `.cursor/rules/03-seo.mdc`.

## Flujo de trabajo

Los PRs se revisan con `REVIEW.md`. El CI tiene que pasar `verify` y React Doctor (80 o más, sin errores nuevos).

El workflow `verify` corre `npm run fix` antes de `npm run verify`, así que el formato y el lint autocorregible nunca hacen fallar un PR. En `main`, después hace commit de lo que `fix` cambió con el mensaje `style: apply oxfmt formatting`; haz pull después de cada merge. Corre `npm run check` en local para ver lo que el CI habría reescrito.

`npm install` corre `npm run prepare`, que apunta Git a `.githooks/`. El pre-commit formatea los archivos en stage y, si hay una página, `sitemap.ts` o `site.ts` en stage, pone la fecha del día en `siteLastModified` (`src/lib/site.ts`).

## Estándares de Ultracite

El proyecto usa **Ultracite** con reglas **anti-slop** de oxlint. Corre `npm run fix` antes de hacer commit; casi todo se corrige solo, y `npm run check` muestra lo que queda.

Escribe código accesible, eficiente, con tipos correctos y fácil de mantener. Usa componentes de función, HTML semántico y `<Image>` de Next.js para imágenes. Nada de `console.log` en código de producción.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
