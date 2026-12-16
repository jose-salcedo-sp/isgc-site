# Animación, scroll y navbar

Varias animaciones del sitio se aplican solas, sin que el componente las pida. Este documento explica cuáles son, cómo desactivarlas y qué piezas dependen unas de otras.

Toda la animación respeta `prefers-reduced-motion: reduce`. Con esa preferencia activa no hay revelados, cortina, scroll suave ni escenas con scroll; el contenido aparece en su estado final. El contenido nunca depende de JavaScript para ser visible.

## Revelados al hacer scroll (`src/components/site-motion.tsx`)

`SiteMotion` se monta una vez en el layout y, en cada cambio de ruta, recorre el `<main>` buscando qué animar.

**Lo que se anima sin pedirlo:**

- Todo `h2` sube desde detrás de su propia línea base (efecto `mask`).
- Todo hijo directo de un elemento con clase `.grid` aparece con un pequeño ascenso, escalonado. Se salta los hijos que ya contienen un `h2` o un `[data-reveal]`, para no animar dos veces.

Esto sorprende cuando agregas una cuadrícula y sus tarjetas empiezan a moverse. Para evitarlo, pon `data-reveal="off"` en el contenedor; también apaga a todos sus descendientes.

**Lo que se pide con atributos:**

| Atributo | Efecto |
| --- | --- |
| `data-reveal="mask"` | Sube desde detrás de su borde inferior |
| `data-reveal="wipe"` | Se descubre de izquierda a derecha |
| `data-reveal="line"` | Una regla que se dibuja desde la izquierda |
| `data-reveal="draw"` | Un grupo SVG cuyos trazos se dibujan en orden; sus `path` y `circle` necesitan `pathLength="1"` |
| `data-reveal="sweep"` | Sube mientras una franja dorada lo cruza |
| `data-reveal` con otro valor | Aparece y sube |
| `data-reveal="off"` | No anima ni a él ni a sus descendientes |
| `data-delay="0.2"` | Espera esos segundos antes de empezar |
| `data-follow` | En una lista, el elemento que cruza el centro de la pantalla se resalta (Oportunidades) |
| `data-count` | Un número entero cuenta desde cero la primera vez que se ve (Carrera) |
| `data-magnetic` | El elemento se inclina unos píxeles hacia el cursor; solo con mouse |
| `data-tilt` | El elemento gira un poco en 3D siguiendo el cursor; solo con mouse |

Un elemento que ya está en pantalla al cargar no se oculta: solo se animan los que todavía están abajo.

## Entradas al cargar (`data-intro`)

Las aperturas de página usan CSS, no JavaScript, para animarse en el primer pintado. `data-intro="0"` a `"3"` marca el orden; un `h1` con `data-intro` usa el efecto de máscara. Avisos (`.rail-y`) y Aspirantes (`.path-number`, `.path-line`) tienen sus propias aperturas en `src/app/globals.css`.

## La cortina entre páginas

Al pulsar un enlace interno, `SiteMotion` baja una cortina grafito con «CSE { }», navega con `router.push()` y la levanta al llegar.

**Esto intercepta los clics.** El listener escucha en fase de captura sobre `document` y llama a `stopPropagation()`. Un `onClick` en un `<Link>` de Next no se ejecuta cuando la cortina actúa. Si necesitas reaccionar a la navegación (cerrar un menú, medir un clic), escucha el cambio de `usePathname()`, como hace `site-header.tsx`.

La cortina no actúa en:

- clics con modificador (Cmd, Ctrl, Shift, Alt) o con botón distinto al izquierdo;
- enlaces con `target` distinto de `_self` o con `download`;
- enlaces a otro dominio;
- enlaces a la misma ruta (por ejemplo, anclas dentro de la página);
- movimiento reducido.

Si la ruta no cambia en 2,5 segundos, la cortina se levanta sola.

## Scroll suave (`src/components/smooth-scroll.tsx`)

Lenis suaviza la rueda del mouse y el trackpad. En pantallas táctiles el scroll sigue siendo nativo.

Lenis se queda con la rueda en toda la página. Cualquier elemento con scroll propio (un menú desplegable, una caja con `overflow: auto`, un canvas que hace zoom con la rueda) necesita `data-lenis-prevent`, o la rueda moverá la página en lugar del elemento.

## Escenas que dependen del scroll en la portada

Hay dos, y en las dos la altura vive en CSS y los cortes viven en JavaScript. Si cambias una parte sin la otra, la escena termina antes de tiempo o deja pantallas vacías.

**Hero con la tetera** (`render-hero.tsx`, `teapot-scene.ts`, `.render-hero` en `globals.css`):

- Con JavaScript, `render-hero.tsx` agrega `data-scrub` a la sección y el CSS la alarga a `190svh`. El contenido queda fijo mientras el scroll avanza.
- El progreso del scroll (0 a 1) mueve la tetera por sus etapas. Los cortes están en `applyStage()`: la malla aparece entre 0,08 y 0,3 y el barrido de la superficie va de 0,32 a 0,85.
- three.js se descarga 300 ms después de hidratar. Si WebGL no está disponible, el hero muestra solo el texto.

**Historia de la app** (`learning-story.tsx`, `home-motion.tsx`, `.build-story` en `globals.css`):

- Con JavaScript la sección mide `340svh` y el teléfono queda fijo.
- `home-motion.tsx` reparte el progreso en tres pasos: código de 0 a 0,33, wireframe de 0,33 a 0,66, app terminada de 0,66 a 1. También hay tres barras de progreso.
- Para agregar o quitar un paso hay que cambiar los textos en los diccionarios, los cortes en `home-motion.tsx`, el número de barras en `learning-story.tsx` y la altura en `globals.css`.

## Navbar flotante (`src/components/site-header.tsx`)

- Arriba de la página, la barra ocupa todo el ancho. Al bajar, se recorta en una pastilla flotante, se oculta al seguir bajando y reaparece al subir o al acercar el mouse al borde superior. Tras 3,5 segundos sin actividad también se oculta.
- La barra mide 88 px (108 px desde 1024 px de ancho; variable `--nav-h`) y flota encima del contenido sin reservar espacio. Por eso todo elemento con `id` tiene `scroll-margin-top: 104px`: sin eso, un ancla quedaría tapada por la barra.
- Los paneles de cada sección del menú siempre están en el DOM, aunque invisibles, para poder medir su altura antes de abrirlos.
- El menú se cierra al cambiar de ruta escuchando `usePathname()`, porque la cortina impide que el `onClick` del enlace llegue a ejecutarse.

## Mapa curricular (`src/components/graph/`)

El mapa se dibuja en un `<canvas>`. Sus colores se leen en tiempo de ejecución de variables CSS (`--graph-program`, `--graph-semester`, `--graph-course` en `globals.css`), y `graph-paint.ts` espera que esos colores de nodo sean hexadecimales. Si les pones `rgb()`, `color-mix()` o un nombre de color, `withAlpha()` no puede aplicarles transparencia y las zonas atenuadas del mapa salen con el color sólido.
