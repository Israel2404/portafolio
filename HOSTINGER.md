# Cómo publicar CV-ASTRA en Hostinger

Estas instrucciones son para el plan **Premium Web Hosting**. No necesitas Node.js, VPS, base de datos ni ningún servicio de pago extra.

---

## 1. Subir el sitio

### Opción A: administrador de archivos (la más fácil)

1. Entra a **hPanel**, ve a **Sitios web** y selecciona tu dominio. Después abre **Administrador de archivos**.
2. Abre la carpeta **`public_html`**.
   - Si quieres que el CV sea la página principal del dominio, la carpeta debe quedar vacía. Si ya tienes otro sitio, mejor usa una subcarpeta (opción C).
3. Haz clic en **Subir** y elige **`CV_ASTRA_Hostinger.zip`**.
4. Haz clic derecho sobre el ZIP y elige **Extraer**. Deja el destino en `public_html`.
5. Revisa que `index.html` quede **directamente dentro** de `public_html`, junto a las carpetas `css`, `js`, `data`, etc.
   - Si quedó en `public_html/CV-ASTRA/index.html`, entra a esa carpeta, selecciona todo, elige **Mover** y mándalo a `public_html`.
6. Borra el ZIP de `public_html`.
7. Abre tu dominio en el navegador. Si ves una versión vieja, recarga con **Ctrl + F5**.

### Opción B: FTP con FileZilla

1. En hPanel ve a **Archivos** y luego a **Cuentas FTP**. Copia el host, el usuario y el puerto 21, y crea o recupera la contraseña.
2. Conéctate desde FileZilla.
3. Extrae el ZIP en tu computadora y arrastra **el contenido** de la carpeta (no la carpeta) a `public_html`.

### Opción C: en una subcarpeta (ej. `lykosweb.com/cv`)

1. Dentro de `public_html` crea la carpeta `cv`.
2. Sube y extrae el ZIP **dentro de `cv`**.
3. Abre `https://lykosweb.com/cv/`. Como las rutas son relativas, no hay que modificar nada.

> Tu juego `TANKS` ya vive en `public_html/TANKS`. Si eliges la opción A, **no borres esa carpeta**: el CV y el juego pueden convivir.

---

## 2. Configurar un subdominio (ej. `cv.lykosweb.com`)

1. En hPanel ve a **Dominios** y luego a **Subdominios**.
2. Escribe `cv` y haz clic en **Crear**. Hostinger crea una carpeta, normalmente `public_html/cv`.
3. Sube y extrae el ZIP dentro de esa carpeta.
4. El subdominio puede tardar desde unos minutos hasta algunas horas en propagarse.

## 3. Activar HTTPS

1. Ve a **Seguridad** y luego a **SSL**, y comprueba que el certificado esté **Activo** para el dominio o subdominio.
2. Activa **Forzar HTTPS**, si está disponible, para que todos los visitantes usen la conexión segura.

---

## 4. Actualizar el contenido

| Quiero… | Archivo que edito o reemplazo |
|---|---|
| Cambiar textos, proyectos, habilidades o contacto | `data/portfolio.js` |
| Cambiar el CV | `docs/CV_Harvard.pdf` y `docs/CV_Harvard_ATS.pdf` |
| Cambiar la vista previa del CV | `assets/images/cv-page-1.webp` y `cv-page-2.webp` |
| Agregar capturas reales | Súbelas a `assets/projects/` y escribe su ruta en el campo `image` del proyecto |
| Cambiar colores | `css/themes.css` |

Para editar desde Hostinger, abre el **Administrador de archivos**, haz doble clic en el archivo, edítalo y guarda. Para ver el cambio, recarga la página con **Ctrl + F5**.

### Reemplazar el CV PDF

1. En el Administrador de archivos entra a `docs/`.
2. Sube tu nuevo PDF con **el mismo nombre**: `CV_Harvard.pdf`. Acepta reemplazar el archivo.
3. Si el navegador sigue mostrando el anterior, es la caché. Abre el enlace en una ventana de incógnito para comprobarlo.

### Agregar un proyecto nuevo

1. Abre `data/portfolio.js`.
2. Copia un bloque completo de la lista `projects`, desde `{` hasta `},`.
3. Pégalo debajo y cambia sus datos. El campo `id` debe ser único, sin espacios ni acentos.
4. Si tienes una captura, súbela a `assets/projects/` y escribe su ruta en `image`.
5. Guarda y recarga. El proyecto aparece automáticamente, y los filtros se actualizan solos.

---

## 5. Problemas comunes

| Problema | Solución |
|---|---|
| Aparece "403 Forbidden" o la página por defecto de Hostinger | `index.html` no está en la carpeta raíz del dominio. Muévelo a `public_html`. Si existe `default.php`, bórralo. |
| La página carga, pero sin estilos | Las carpetas `css/` y `js/` no se subieron o quedaron en otro nivel. Revisa que estén junto a `index.html`. |
| Los proyectos y habilidades salen vacíos | Hay un error de sintaxis en `data/portfolio.js` (falta una coma o una comilla). Abre la consola con F12 y busca el número de línea. |
| No se ve el cambio que hice | Es la caché. Recarga con Ctrl + F5 o abre la página en una ventana de incógnito. |
| El botón del CV da "404" | El PDF no se llama exactamente `CV_Harvard.pdf` o no está en `docs/`. Hostinger distingue mayúsculas de minúsculas. |
| El formulario no envía nada | Así está diseñado: abre la app de correo de quien te escribe (mailto). Así no necesitas backend ni servicios de pago. |
| Las fuentes se ven diferentes al abrir el archivo en mi PC | Es normal con `file://`. En Hostinger, o con un servidor local, se ven bien. |
| El sitio se ve "Inseguro" | Activa SSL y Forzar HTTPS (sección 3). |

---

## 6. Núcleo A.S.T.R.A (v3)

- El núcleo vive en `js/astra/astra-orb.js`, un solo archivo de unos 640 KB. Con la compresión de `.htaccess` se descarga mucho más ligero.
- El archivo `.htaccess` está oculto. En el Administrador de archivos activa **Mostrar archivos ocultos** para verlo. Si ya tenías un `.htaccess` en `public_html`, no lo reemplaces: copia sus líneas dentro del tuyo.
- Si cambias colores o velocidades del núcleo, recompila (ver `ASTRA_NUCLEO.md`) y sube **solo** `js/astra/astra-orb.js`.
- Si el núcleo no aparece y solo ves una imagen fija, el navegador no tiene WebGL o tiene la aceleración por hardware desactivada. Así está diseñado: la imagen es el respaldo.

## 7. Lista final antes de compartir el enlace

- [ ] La página abre con `https://`.
- [ ] Los botones "Descargar CV" y "Versión ATS" descargan los PDF.
- [ ] El cambio de tema claro/oscuro funciona y se recuerda al recargar.
- [ ] Probé el sitio en mi celular.
- [ ] Los enlaces de GitHub y del sitio web abren bien.
- [ ] Agregué mi LinkedIn en `data/portfolio.js` cuando lo creé.
- [ ] El núcleo A.S.T.R.A se anima en el inicio y los botones de estados funcionan en Proyectos.
