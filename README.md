# Sitio de CSE

Sitio de la carrera Computer Science and Engineering (CSE) de la Universidad Panamericana, campus Guadalajara. El nombre oficial de la carrera es Ingeniería en Sistemas y Gráficas Computacionales (ISGC). El sitio atiende a aspirantes, alumnos y egresados en español (`/es`), inglés británico (`/en-GB`) e inglés estadounidense (`/en-US`).

## Stack

Next.js 16 App Router · React 19 · React Compiler · Tailwind v4 · motion · three.js · Lenis · Vitest · Ultracite · React Doctor

## Para empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Validaciones

| Comando | Para qué |
| --- | --- |
| `npm run verify` | tipos + lint + pruebas + build |
| `npm run doctor` | revisión de React Doctor (80 o más para aprobar los PRs) |
| `npm run deadcode` | código sin usar con knip |
| `npm run dupes` | código duplicado con jscpd |

## CI

- **verify** corre en cada PR y en cada push a `main`. Primero aplica `npm run fix`, así que el formato nunca hace fallar un PR; en `main` hace commit de esas correcciones.
- **React Doctor** revisa el proyecto completo en los PRs y en cada push a `main`. El mínimo de 80 solo se exige en los PRs.

Los PRs a `main` necesitan la aprobación del dueño del código (ver `.github/CODEOWNERS`).

## SEO

Metadatos, sitemap, robots y JSON-LD viven en `src/app/`, con las constantes compartidas en `src/lib/site.ts`. La URL de producción se define con `NEXT_PUBLIC_SITE_URL`; sin ella, el sitio usa `https://isgc-site.vercel.app`, también en desarrollo local. `GOOGLE_SITE_VERIFICATION` es opcional. El sitemap y robots se sirven en `/sitemap.xml` y `/robots.txt`. `src/lib/seo.test.ts` revisa los metadatos y la cobertura del sitemap; córrelo con `npm run test -- src/lib/seo.test.ts` después de cambiar metadatos de alguna ruta.

## Animación, 3D y scroll

motion anima el sitio, three.js dibuja la tetera de la portada y el visor 3D opcional de los proyectos, y Lenis suaviza la rueda del mouse. Varias animaciones se aplican solas; antes de tocar componentes visuales, lee `docs/movimiento.md`.

## Documentación

- `AGENTS.md`: reglas globales, comandos y estructura. Léelo antes de cambiar código.
- `docs/i18n.md`: sistema de idiomas.
- `docs/movimiento.md`: animación, scroll y navbar.
- `docs/editar-contenido.md`: qué archivos tocar para cambiar contenido a mano.
- `Identidad Visual.md` e `Identidad Verbal.md`: diseño y redacción.
- `DESARROLLO-ISGC.md`: historia de las decisiones.
