# Portafolio web: Pedro Israel García García

Este es mi portafolio profesional y CV digital, desarrollado para el **Proyecto U3 de Desarrollo de Aplicaciones Web (ITESI)**. Funciona como carta de presentación técnica ante reclutadores: muestra quién soy, mis proyectos reales con su arquitectura y sus retos, mis habilidades por área, mi trayectoria y un formulario de contacto.

- **Sitio publicado (GitHub Pages):** https://israel2404.github.io/portafolio/ *(cambia la dirección si tu repositorio tiene otro nombre)*
- **Copia en mi dominio:** https://lykosweb.com

![Inicio del portafolio](docs/capturas/01-inicio.webp)

## Secciones

| Sección | Qué incluye |
|---|---|
| Inicio (hero) | Nombre, especialización, propuesta de valor en dos líneas, botones para descargar el CV en PDF, ir a contacto y ver GitHub. Núcleo animado de A.S.T.R.A |
| Proyectos | 9 proyectos con imagen, problema que resuelven, *badges* de tecnologías, enlace a la demo y al código, y filtros por tipo y área. Cada uno tiene una ventana de detalle; A.S.T.R.A y TANKS incluyen **arquitectura, retos técnicos y métricas** |
| Habilidades | Clasificadas por área (lenguajes, web, bases de datos, servidores y redes, seguridad, IA, electrónica, herramientas e idiomas), **sin barras de porcentaje**. Cada una dice en qué proyecto la usé |
| Formación y trayectoria | ITESI, bachillerato técnico, reconocimientos, cursos y una línea del tiempo interactiva |
| Contacto | Formulario con **validación en JavaScript** y enlaces a GitHub, correo y sitio web |

| Proyecto destacado | Detalle con arquitectura | Celular |
|---|---|---|
| ![Proyecto destacado](docs/capturas/02-proyecto-destacado.webp) | ![Arquitectura y retos](docs/capturas/04-detalle-arquitectura.webp) | ![Versión móvil](docs/capturas/07-movil.webp) |

| Proyectos | Habilidades | Contacto |
|---|---|---|
| ![Proyectos](docs/capturas/03-proyectos.webp) | ![Habilidades](docs/capturas/05-habilidades.webp) | ![Contacto](docs/capturas/06-contacto.webp) |

## Tecnologías

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `article` y `footer`.
- **CSS3:** variables, Grid, Flexbox, tema claro y oscuro, y diseño responsivo para celular, tablet y escritorio.
- **JavaScript ES6 sin frameworks:** filtros, ventana modal accesible, navegación, validación del formulario y animaciones al hacer scroll.
- **Three.js y GLSL:** el núcleo de mi proyecto A.S.T.R.A, portado de su código original, con *postprocessing* (bloom).
- **Rendimiento:** imágenes en **WebP**, fuentes locales `woff2`, carga diferida de imágenes y pausa de animaciones fuera de pantalla.
- **Accesibilidad:** textos `alt`, navegación con teclado, foco visible y respeto a "reducir movimiento".
- **Datos centralizados:** todo el contenido vive en `data/portfolio.js`.

## Cómo verlo en tu computadora

Abre `index.html` con doble clic, o en la carpeta del proyecto ejecuta `python -m http.server 8000` y entra a `http://localhost:8000`.

## Estructura

```
CV-ASTRA/
├── index.html            Página principal: estructura y secciones
├── favicon.svg           Icono de la pestaña
├── .htaccess             Compresión (Hostinger)
├── ASTRA_NUCLEO.md       Cómo funciona y se configura el núcleo A.S.T.R.A
├── robots.txt
├── css/
│   ├── main.css          Diseño de componentes: paneles HUD, botones, secciones
│   ├── themes.css        Colores del tema oscuro y del tema claro
│   ├── animations.css    Animaciones; respeta "reducir movimiento"
│   └── responsive.css    Adaptación a celular, tablet y monitores grandes
├── js/
│   ├── main.js           Pinta los datos en la página e inicia todo
│   ├── themes.js         Cambio de tema, que se guarda en localStorage
│   ├── astra-core.js     Partículas ambientales del fondo (Canvas 2D)
│   ├── astra-ui.js       Monta el núcleo A.S.T.R.A y su panel de estados
│   ├── astra/astra-orb.js  Núcleo ORIGINAL de A.S.T.R.A (Three.js, compilado)
│   ├── astra/src/        Código fuente del núcleo (ver ASTRA_NUCLEO.md)
│   ├── projects.js       Habilidades, proyectos, filtros y ventana de detalles
│   ├── navigation.js     Menú móvil, sección activa y barra de progreso
│   └── animations.js     Arranque, apariciones al hacer scroll y línea del tiempo
├── data/
│   └── portfolio.js      ← TODA TU INFORMACIÓN ESTÁ AQUÍ
├── docs/                 CV en PDF y capturas para este README
│   ├── CV_Harvard.pdf        CV formal que se descarga desde el sitio
│   └── CV_Harvard_ATS.pdf    Versión sobria para portales de empleo
└── assets/
    ├── fonts/            Inter, Space Grotesk e IBM Plex Mono (woff2)
    ├── images/           Vista previa del CV e imagen para compartir (og-image)
    ├── icons/
    └── projects/         Aquí van tus capturas reales de proyectos
```

## Cómo actualizar tu información

Toda la información se edita en **`data/portfolio.js`**. No hace falta tocar el HTML. Para editarlo:

1. Ábrelo con VS Code o con el editor de archivos de Hostinger.
2. Cambia los textos que están entre comillas.
3. Guarda el archivo y recarga la página.

Ten cuidado con estas partes de la sintaxis:

- Cada texto va entre comillas `"..."`.
- Entre un elemento y otro va una coma `,`.
- Los corchetes `[ ]` son listas y las llaves `{ }` son objetos.

Si la página se queda vacía después de editar, casi siempre falta una coma o una comilla. Para encontrar el error, abre la consola del navegador con F12.

### Agregar un proyecto

Copia uno de los bloques de la lista `projects`, pégalo y cambia sus datos:

```js
{
  id: "mi-proyecto",               // sin espacios ni acentos
  featured: false,                  // true = tarjeta grande (solo uno)
  name: "Nombre",
  subtitle: "Qué es en pocas palabras",
  type: "academico",                // personal | academico | equipo
  area: ["web"],                    // web, ia, infra, sec, db, juegos, 3d
  status: "Publicado",
  year: "2027",
  art: "server",                    // dibujo: orb, tank, books, console, moto, wave, server, radar, flow
  image: "assets/projects/mi-proyecto.webp",   // captura real (opcional)
  link: "https://...",              // demo (opcional)
  repo: "https://github.com/...",   // repositorio (opcional)
  stack: ["PHP", "MySQL"],
  summary: "Descripción corta",
  problem: "Qué problema resuelve",
  role: "Qué hiciste tú",
  features: ["Funcionalidad 1", "Funcionalidad 2"],
  results: ["Resultado real"]
},
```

Si escribes una ruta en `image`, la tarjeta muestra tu captura real. Si la dejas vacía (`""`), muestra el dibujo conceptual, y la página aclara que es una ilustración. Usa capturas en formato `.webp` o `.jpg` de unos 1200 px de ancho.

### Otros cambios frecuentes

| Quiero cambiar… | Dónde |
|---|---|
| Correo, GitHub o LinkedIn | `contact` en `data/portfolio.js` |
| Textos de "Sobre mí" | `profile.about` |
| Una habilidad | `skills` (no lleva porcentajes; `level` solo si está confirmado) |
| Experiencia o reconocimientos | `experience` |
| Línea del tiempo | `timeline` (`kind`: formacion, logro, trabajo, proyecto, meta) |
| Cursos | `courses` (puedes llenar `org` y `year`) |
| Colores | `css/themes.css` |

### Reemplazar el CV en PDF

1. Sustituye `docs/CV_Harvard.pdf`, y si cambió, también `docs/CV_Harvard_ATS.pdf`. Usa los mismos nombres de archivo.
2. Regenera la vista previa: exporta las páginas 1 y 2 de tu CV como imagen, de unos 1240 px de ancho, y guárdalas como `assets/images/cv-page-1.webp` y `cv-page-2.webp`.

## Probar en tu computadora

- **Opción rápida:** abre `index.html` con doble clic. Todo funciona, aunque el navegador puede no cargar las fuentes personalizadas con `file://` y usar las del sistema. En Hostinger sí se cargan.
- **Opción exacta:** en la carpeta del proyecto ejecuta `python -m http.server 8000` y abre `http://localhost:8000`. También puedes usar la extensión **Live Server** de VS Code.

## Accesibilidad y rendimiento

- Se puede navegar con el teclado: hay un enlace para saltar al contenido, los botones tienen foco visible y el modal se cierra con Esc y no deja salir el foco.
- Respeta la opción **"reducir movimiento"** del sistema: se quitan las animaciones y el arranque.
- En equipos modestos y celulares baja la cantidad de partículas. Los canvas se pausan cuando no se ven.
- El sitio no guarda datos personales. Solo usa `localStorage` para el tema y `sessionStorage` para no repetir el arranque.
- El teléfono **no** se publica en el sitio; solo aparece en el PDF.

## Novedades v3: núcleo original de A.S.T.R.A

- El núcleo 2D anterior se reemplazó por el motor gráfico real de la app de escritorio. Es un port directo de `Orbe.tsx` a JavaScript sin React, con los mismos shaders, estados y bloom.
- El proyecto destacado tiene un panel con los 7 estados y una demostración automática, que sigue la misma secuencia que el video.
- La ventana de A.S.T.R.A muestra el núcleo en vivo y libera la memoria al cerrarse.
- La documentación completa está en **ASTRA_NUCLEO.md**.
- El sitio sigue siendo estático. Para editar el núcleo hay que recompilarlo con `_build/`, pero esa carpeta **no** se sube a Hostinger.
