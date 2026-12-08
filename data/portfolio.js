/* =====================================================================
   PORTFOLIO DATA — Toda tu información vive aquí.
   Para actualizar el sitio solo edita este archivo (no hace falta tocar
   el HTML). Se usa un .js en lugar de .json para que el sitio funcione
   también al abrir index.html directo desde la carpeta (sin servidor).
   ===================================================================== */
window.PORTFOLIO = {

  /* ---------- DATOS GENERALES ---------- */
  profile: {
    name: "Pedro Israel García García",
    shortName: "Israel García",
    role: "Estudiante de Ingeniería en Informática",
    focus: ["Desarrollo web", "Servidores e infraestructura", "Ciberseguridad"],
    location: "Irapuato, Guanajuato, México",
    intro: "Desarrollo sistemas web con PHP, MySQL y JavaScript, administro servidores Windows y Linux, y los llevo hasta producción con seguridad (Nmap, Wireshark).",
    // Párrafos de la sección "Sobre mí"
    about: [
      "Soy estudiante de 7.º semestre de Ingeniería en Informática en el Instituto Tecnológico Superior de Irapuato (ITESI). Durante la carrera me he enfocado en tres áreas: desarrollo web, administración de servidores y redes, y ciberseguridad.",
      "He desarrollado sistemas web con PHP y MySQL, páginas interactivas en 3D con Three.js y un videojuego multijugador en tiempo real con WebSocket. Fuera de clase construyo A.S.T.R.A, mi propio asistente de inteligencia artificial en Python, que corre en un servidor doméstico al que accedo desde cualquier lugar.",
      "Antes de la universidad me formé como Técnico en Mantenimiento Industrial, donde fui el mejor alumno de mi grupo de 4.º a 6.º semestre. Esa formación me dejó disciplina práctica y conocimientos de electrónica e instalaciones eléctricas.",
      "Busco una residencia profesional, prácticas o un puesto junior en desarrollo web, infraestructura de TI o ciberseguridad, donde pueda aportar desde el primer día y seguir creciendo."
    ],
    // Lo que puede aportar (tarjetas de "Sobre mí")
    value: [
      { k: "De punta a punta", v: "Base de datos, backend, interfaz, despliegue y manuales: no me quedo en “funciona en mi compu”." },
      { k: "Infraestructura", v: "Windows Server con Active Directory y DNS, Ubuntu Server, virtualización y redes." },
      { k: "Iniciativa propia", v: "Proyectos personales fuera de calificación, como A.S.T.R.A y Reto TANKS!." },
      { k: "Seguridad desde el inicio", v: "Análisis con Nmap y Wireshark y fundamentos de ISO/IEC 27001 aplicados a lo que desarrollo." }
    ],
    interests: ["Desarrollo web full stack", "Administración de servidores", "Ciberseguridad y auditoría", "Interfaces interactivas y 3D", "Inteligencia artificial aplicada", "Electrónica y microcontroladores"],
    goal: "A corto plazo: residencia o puesto junior en TI. A mediano plazo: unir desarrollo con infraestructura o seguridad (DevOps o seguridad de aplicaciones). A largo plazo: crear mi propia empresa de tecnología."
  },

  /* ---------- CONTACTO (solo datos públicos) ----------
     Deja "" en lo que no quieras mostrar. El teléfono NO se publica en
     el sitio (solo va en el PDF), para evitar spam. */
  contact: {
    email: "garciagpi24@gmail.com",
    github: "https://github.com/Israel2404",
    linkedin: "",                       // Pega aquí tu URL de LinkedIn cuando lo tengas
    website: "https://lykosweb.com",
    city: "Irapuato, Gto."
  },

  /* ---------- DOCUMENTOS ---------- */
  documents: {
    cv: "docs/CV_Harvard.pdf",
    cvAts: "docs/CV_Harvard_ATS.pdf"
  },

  /* ---------- FORMACIÓN ---------- */
  education: [
    {
      title: "Ingeniería en Informática",
      school: "Instituto Tecnológico Superior de Irapuato (ITESI)",
      period: "2023 – Actualidad",
      status: "7.º semestre",
      grad: "Egreso estimado: 2027",
      details: [
        "Enfoque en desarrollo web, administración de servidores, redes y ciberseguridad.",
        "Auditoría informática con visita de campo al C5i de Silao, Guanajuato."
      ],
      subjects: ["Desarrollo de Aplicaciones Web", "Administración de Servidores", "Tópicos de Bases de Datos", "Seguridad Informática", "Auditoría en Informática", "Auditoría en Telecomunicaciones", "Inteligencia de Negocios", "Programación en Ambiente Cliente-Servidor", "Desarrollo de Aplicaciones Móviles", "Taller de Investigación"]
    },
    {
      title: "Bachillerato Técnico en Mantenimiento Industrial",
      school: "Preparatoria",
      period: "2020 – 2023",
      status: "Concluido",
      grad: "Técnico en Mantenimiento Industrial",
      details: [
        "Mejor alumno del grupo de 4.º a 6.º semestre.",
        "Reconocimiento en 6.º semestre por uno de los mejores promedios.",
        "Proyecto de titulación: cálculo de un sistema de aire acondicionado para una sucursal de Farmacia Guadalajara."
      ],
      subjects: []
    }
  ],
  courses: [
    { name: "Cómputo Básico", org: "", year: "" },
    { name: "Administrador de Bases de Datos", org: "", year: "" },
    { name: "Curso de Cisco", org: "", year: "" }
  ],

  /* ---------- HABILIDADES ----------
     cat = categoría (debe existir en skillCategories).
     used = proyectos donde la usaste (texto libre). Sin porcentajes. */
  skillCategories: [
    { id: "prog", label: "Programación" },
    { id: "web", label: "Desarrollo web" },
    { id: "db", label: "Bases de datos y datos" },
    { id: "infra", label: "Servidores y redes" },
    { id: "sec", label: "Ciberseguridad" },
    { id: "ai", label: "Inteligencia artificial" },
    { id: "hw", label: "Electrónica" },
    { id: "tools", label: "Herramientas" },
    { id: "lang", label: "Idiomas" }
  ],
  skills: [
    { name: "JavaScript", tag: "JS", cat: "prog", desc: "Lógica de interfaces, juegos en Canvas y comunicación en tiempo real.", used: ["Reto TANKS!", "Librería Spring", "Landing 3D MotoGP"] },
    { name: "PHP", tag: "PHP", cat: "prog", desc: "Backend de sistemas web con sesiones, CRUD y exportación de reportes.", used: ["Librería Spring"] },
    { name: "Python", tag: "PY", cat: "prog", desc: "Bots, automatización y APIs con Flask.", used: ["A.S.T.R.A", "API CRUD en Flask"] },
    { name: "C#", tag: "C#", cat: "prog", desc: "Implementaciones matemáticas y aplicación móvil con .NET MAUI.", used: ["Prácticas de programación", "Agenda .NET MAUI"] },
    { name: "VB.NET", tag: "VB", cat: "prog", desc: "Interfaz de escritorio que ejecuta paquetes SSIS y genera reportes en Excel.", used: ["Proyecto de Inteligencia de Negocios"] },
    { name: "SQL", tag: "SQL", cat: "prog", desc: "Consultas con JOIN, GROUP BY, CTE y pruebas de integridad.", used: ["Librería Spring", "Bases de datos académicas"] },

    { name: "HTML5 y CSS3", tag: "</>", cat: "web", desc: "Maquetación semántica, diseño responsivo y temas claro/oscuro.", used: ["Todos los proyectos web", "Este portafolio"] },
    { name: "Three.js", tag: "3D", cat: "web", desc: "Escenas 3D con modelos .glb en el navegador.", used: ["Landing 3D MotoGP"] },
    { name: "GSAP y Anime.js", tag: "ANI", cat: "web", desc: "Animaciones de interfaz y transiciones.", used: ["Landing 3D MotoGP"] },
    { name: "WebSocket", tag: "WS", cat: "web", desc: "Comunicación en tiempo real entre jugadores y salas.", used: ["Reto TANKS!"] },
    { name: "Flask", tag: "FL", cat: "web", desc: "API con operaciones CRUD sobre MySQL.", used: ["API CRUD en Flask"] },
    { name: "AJAX y Chart.js", tag: "AJX", cat: "web", desc: "Formularios sin recarga y dashboards con gráficas.", used: ["Librería Spring"] },
    { name: "PWA", tag: "PWA", cat: "web", desc: "Aplicación web instalable con interfaz de asistente.", used: ["Valentina"] },

    { name: "MySQL", tag: "MY", cat: "db", desc: "Modelado y administración de bases de datos relacionales.", used: ["Librería Spring", "API CRUD en Flask"] },
    { name: "SQL Server", tag: "MS", cat: "db", desc: "Bases de datos de ejemplo (Northwind) y procesos ETL.", used: ["Práctica SSIS"] },
    { name: "SSIS (ETL)", tag: "ETL", cat: "db", desc: "Flujos de integración con división condicional hacia varios destinos.", used: ["Práctica SSIS", "Proyecto de Inteligencia de Negocios"] },

    { name: "Windows Server 2022", tag: "WS22", cat: "infra", desc: "Active Directory, DNS, GPO y controlador de dominio de respaldo.", used: ["Infraestructura con Windows Server"] },
    { name: "Ubuntu Server / Linux", tag: "LNX", cat: "infra", desc: "Máquinas virtuales, entorno gráfico y servicio NFS.", used: ["Prácticas de servidores"] },
    { name: "VirtualBox", tag: "VM", cat: "infra", desc: "Laboratorios con varias máquinas virtuales en red.", used: ["Prácticas de servidores"] },
    { name: "Redes (Packet Tracer, GNS3)", tag: "NET", cat: "infra", desc: "VLAN, OSPF, ACL e IPv6 en simuladores.", used: ["Laboratorios de redes"] },
    { name: "Tailscale", tag: "VPN", cat: "infra", desc: "Red privada para acceder a un servidor doméstico desde fuera.", used: ["A.S.T.R.A"] },

    { name: "Nmap / Zenmap", tag: "NMP", cat: "sec", desc: "Escaneo de puertos y servicios en un ejercicio de hacking ético.", used: ["Parcial de Firewalls"] },
    { name: "Wireshark", tag: "WSK", cat: "sec", desc: "Captura y análisis de tráfico de red.", used: ["Parcial de Firewalls"] },
    { name: "ISO/IEC 27001", tag: "ISO", cat: "sec", desc: "Fundamentos de sistemas de gestión de seguridad de la información.", used: ["Exposición ISO 27001", "Auditoría informática"] },

    { name: "API de Groq (LLM)", tag: "LLM", cat: "ai", desc: "Integración de un modelo de lenguaje como cerebro de un asistente.", used: ["A.S.T.R.A", "Valentina"] },
    { name: "Bots de Telegram", tag: "BOT", cat: "ai", desc: "Interfaz conversacional para enviar órdenes al asistente.", used: ["A.S.T.R.A"] },

    { name: "Microcontroladores", tag: "MCU", cat: "hw", desc: "Control de velocidad de motores, sensores y servomotores.", used: ["Proyectos personales de electrónica"] },
    { name: "Instalaciones eléctricas", tag: "ELC", cat: "hw", desc: "Instalaciones eléctricas residenciales y tablero de práctica.", used: ["Formación técnica"] },

    { name: "Git y GitHub", tag: "GIT", cat: "tools", desc: "Control de versiones y trabajo en equipo con commits programados.", used: ["Retro 360 Store", "A.S.T.R.A"] },
    { name: "Hostinger, Netlify y FTP", tag: "DEP", cat: "tools", desc: "Publicación de sitios en hosting compartido y plataformas estáticas.", used: ["Reto TANKS!", "Librería Spring", "Valentina"] },
    { name: "Canva y Photoshop", tag: "DSN", cat: "tools", desc: "Presentaciones técnicas y recursos gráficos.", used: ["Exposiciones en equipo"] },

    { name: "Español", tag: "ES", cat: "lang", desc: "Lengua materna.", used: [], level: "Nativo" },
    { name: "Inglés", tag: "EN", cat: "lang", desc: "Exposición técnica en equipo presentada en inglés.", used: ["Exposición en inglés"], level: "B1 (autoevaluado)" }
  ],

  /* ---------- PROYECTOS ----------
     type: "personal" | "academico" | "equipo"
     area: se usa para los filtros.
     art: ilustración conceptual (no es una captura real).
     Para agregar capturas reales: pon la imagen en assets/projects/ y
     escribe su ruta en "image". */
  projects: [
    {
      id: "astra", featured: true,
      name: "A.S.T.R.A", subtitle: "Asistente personal de inteligencia artificial",
      type: "personal", area: ["ia", "infra"], status: "En desarrollo", year: "2026",
      art: "orb", image: "", link: "https://lykosweb.com/astra/", repo: "",
      stack: ["Python", "API de Groq", "Telegram Bot API", "Tailscale", "Git/GitHub", "Windows 10"],
      summary: "Asistente tipo JARVIS que recibe órdenes desde Telegram, piensa con un modelo de lenguaje y corre en un servidor doméstico accesible desde cualquier lugar.",
      problem: "Controlar mis equipos, aplicaciones y proyectos aunque no esté frente a mi computadora, con un asistente propio y escalable.",
      role: "Proyecto individual: diseño, programación, configuración del servidor y de la red.",
      features: [
        "Bot de Telegram en Python conectado a un modelo de lenguaje mediante la API de Groq.",
        "Servidor doméstico con una PC reutilizada que inicia el asistente automáticamente al encender.",
        "Red privada con Tailscale entre el servidor, la laptop y el celular.",
        "Repositorio privado en GitHub para sincronizar el código entre equipos."
      ],
      results: [
        "Fases 1 y 2 funcionando: el asistente responde por Telegram y arranca solo en el servidor.",
        "Arquitectura por fases planeada: control del celular, memoria, Google Calendar y Gmail, HUD de escritorio y confirmación con contraseña para órdenes peligrosas."
      ],
      note: "Inspira la identidad visual de este portafolio.",
      arquitectura: [
        "Celular o laptop → Telegram → bot en Python que corre en el servidor doméstico.",
        "El bot envía la orden a un modelo de lenguaje por la API de Groq y responde por el mismo chat.",
        "Servidor: PC HP reutilizada con Windows 10; A.S.T.R.A arranca sola al iniciar sesión.",
        "Red privada Tailscale entre el servidor, la laptop y el celular para usarlo fuera de casa.",
        "Código en un repositorio privado de GitHub, sincronizado entre la laptop y el servidor."
      ],
      retos: [
        { reto: "Las claves de Gemini daban error 401 y el bot no respondía.", solucion: "Cambié el “cerebro” a la API de Groq, que funcionó de inmediato." },
        { reto: "La laptop no puede quedarse encendida en casa.", solucion: "Reutilicé una PC antigua como servidor y la actualicé a Windows 10 22H2." },
        { reto: "Acceder al asistente desde fuera de casa sin abrir puertos del módem.", solucion: "Configuré una red privada con Tailscale entre los tres equipos." }
      ],
      metricas: ["3 equipos conectados en la red privada", "Fases 1 y 2 completadas y funcionando", "Arranque automático sin intervención manual"]
    },
    {
      id: "tanks", featured: false,
      name: "Reto TANKS!", subtitle: "Videojuego multijugador en red",
      type: "personal", area: ["web", "juegos"], status: "Publicado", year: "2026",
      art: "tank", image: "assets/projects/tanks/portada.webp", link: "https://lykosweb.com/TANKS", repo: "",
      stack: ["HTML5 Canvas", "JavaScript", "WebSocket", "Hostinger"],
      summary: "Juego de tanques en el navegador que pasó de prototipo escolar a multijugador en tiempo real con salas.",
      problem: "El prototipo original solo permitía jugar en una computadora; el reto era convertirlo en un juego en red.",
      role: "Desarrollo del modo multijugador, de los tanques y de la publicación.",
      features: [
        "Multijugador en tiempo real con salas mediante WebSocket.",
        "Tanques seleccionables con habilidades propias: TM-02 Black Phantom (láser y bombas sónicas) y Night Raven.",
        "Juego dibujado con Canvas y JavaScript sin frameworks."
      ],
      results: [
        "Publicado en lykosweb.com/TANKS.",
        "Diagnostiqué fallas de conexión a las salas entre distintas redes (internet doméstico y datos móviles)."
      ],
      arquitectura: [
        "Cliente: HTML5 Canvas y JavaScript sin frameworks (dibujo, física y controles).",
        "Comunicación en tiempo real por WebSocket entre los jugadores de una sala.",
        "Publicado como sitio estático en hosting compartido (Hostinger), sin VPS."
      ],
      retos: [
        { reto: "Desde el internet de casa no se conectaba a las salas, con datos móviles sí.", solucion: "Aislé el problema comparando redes y busqué como respaldo un relay gratuito (Cloudflare Workers)." },
        { reto: "El hosting no permite servidores propios ni acceso root.", solucion: "Diseñé la solución para no pagar infraestructura extra." }
      ],
      metricas: ["2 tanques nuevos con habilidades propias", "Multijugador por salas en tiempo real"]
    },
    {
      id: "spring", featured: false,
      name: "Librería Spring", subtitle: "Sistema web de gestión de biblioteca",
      type: "academico", area: ["web", "db"], status: "Publicado", year: "2026",
      art: "books", image: "assets/projects/libreria/portada.webp", link: "", repo: "",
      stack: ["PHP", "MySQL", "JavaScript (AJAX)", "Chart.js", "FileZilla (FTP)"],
      summary: "Sistema para administrar préstamos y reservaciones de libros, con reportes y panel de indicadores.",
      problem: "Llevar el control de libros, préstamos y reservaciones de una biblioteca sin registros manuales.",
      role: "Desarrollo del sistema, despliegue y documentación.",
      features: [
        "Reservaciones, límites de préstamo e historial de actividad.",
        "Exportación de reportes a CSV y PDF.",
        "Dashboard con gráficas y alertas; formularios con AJAX.",
        "Versión anterior reestructurada con patrón MVC e inicio de sesión por sesiones."
      ],
      results: [
        "Publicado en un servidor por FTP.",
        "Manual de usuario y manual técnico.",
        "Ejercicio controlado de ataque de seguridad documentado."
      ]
    },
    {
      id: "retro360", featured: false,
      name: "Retro 360 Store", subtitle: "Tienda web de videojuegos de Xbox 360",
      type: "equipo", area: ["web"], status: "Proyecto final", year: "2026",
      art: "console", image: "assets/projects/retro360/portada.webp", link: "https://lykosweb.com/xbox360/", repo: "",
      stack: ["HTML", "CSS", "JavaScript", "Git/GitHub", "Hostinger"],
      summary: "Tienda en línea con un selector de portadas de la A a la Z inspirado en la interfaz de la consola.",
      problem: "Proyecto final de Desarrollo de Aplicaciones Web: una tienda web completa, documentada y publicada.",
      role: "Integrante del Equipo 3 (grupo 7.º A).",
      features: [
        "Selector de portadas en orden alfabético con estética de Xbox 360.",
        "Control de versiones en GitHub con commits programados (lunes, miércoles y viernes).",
        "Entregas por avances según la planeación del equipo."
      ],
      results: ["Publicado en lykosweb.com/xbox360."]
    },
    {
      id: "motogp", featured: false,
      name: "Landing 3D MotoGP", subtitle: "Página interactiva en 3D",
      type: "academico", area: ["web", "3d"], status: "Publicado", year: "2026",
      art: "moto", image: "assets/projects/motogp/portada.webp", video: "assets/projects/motogp/recorrido.mp4", link: "https://lykosweb.com/motogp/", repo: "",
      stack: ["Three.js", "Anime.js", "GSAP", "HTML", "CSS", "JavaScript"],
      summary: "Landing page con modelos 3D de motocicletas, animaciones y vistas tipo SPA.",
      problem: "Actividad integradora: crear una página interactiva en 3D con animaciones obligatorias en Anime.js.",
      role: "Desarrollo individual.",
      features: [
        "Modelos 3D (.glb) de motocicletas en el navegador con Three.js.",
        "Animaciones con Anime.js y GSAP.",
        "Proyecto reorganizado en index.html + assets/ para publicarlo."
      ],
      results: ["Publicado en Hostinger."]
    },
    {
      id: "valentina", featured: false,
      name: "Valentina", subtitle: "Asistente personal como app web (PWA)",
      type: "personal", area: ["ia", "web"], status: "Publicado", year: "2026",
      art: "wave", image: "", link: "", repo: "",
      stack: ["PWA", "JavaScript", "API de Groq", "Netlify"],
      summary: "Primera versión de mi asistente: una app web instalable con estética tipo JARVIS.",
      problem: "Tener un asistente con IA accesible desde el celular como una app.",
      role: "Proyecto individual.",
      features: ["Aplicación web progresiva instalable.", "Respuestas con un modelo de lenguaje mediante la API de Groq."],
      results: ["Publicada en Netlify.", "Antecedente directo de A.S.T.R.A."]
    },
    {
      id: "winserver", featured: false,
      name: "Infraestructura Windows Server", subtitle: "Dominio, DNS y servidor de respaldo",
      type: "academico", area: ["infra"], status: "Práctica concluida", year: "2026",
      art: "server", image: "", link: "", repo: "",
      stack: ["Windows Server 2022", "Active Directory", "DNS", "GPO", "VirtualBox", "Windows 10"],
      summary: "Laboratorio de infraestructura con dominio propio, políticas de grupo y un segundo controlador de respaldo.",
      problem: "Administrar usuarios y equipos de una red de forma centralizada y con respaldo.",
      role: "Instalación y configuración en máquinas virtuales.",
      features: [
        "Dominio con Active Directory y DNS, con cliente Windows 10 unido.",
        "Unidades organizativas y políticas de grupo (GPO).",
        "Controlador de dominio adicional como servidor de respaldo (práctica “Cabeza de Puente”).",
        "Servicio NFS para compartir archivos entre Windows y Linux."
      ],
      results: ["Prácticas documentadas con evidencias para Administración de Servidores."]
    },
    {
      id: "security", featured: false,
      name: "Análisis de red y hacking ético", subtitle: "Nmap, Zenmap y Wireshark",
      type: "academico", area: ["sec"], status: "Práctica concluida", year: "2026",
      art: "radar", image: "", link: "", repo: "",
      stack: ["Nmap", "Zenmap", "Wireshark", "ISO/IEC 27001"],
      summary: "Escaneo de servicios y análisis de tráfico dentro de un ejercicio de hacking ético.",
      problem: "Identificar servicios expuestos y entender el tráfico de una red para evaluar su seguridad.",
      role: "Ejecución del escaneo, análisis y ensayo.",
      features: ["Escaneo de puertos y servicios con Nmap/Zenmap.", "Captura y análisis de tráfico con Wireshark.", "Ensayo sobre hacking ético."],
      results: ["Entregado como parcial de Firewalls / ISO 27001."]
    },
    {
      id: "ssis", featured: false,
      name: "ETL con SSIS", subtitle: "Integración de datos entre dos equipos",
      type: "equipo", area: ["db"], status: "Práctica concluida", year: "2026",
      art: "flow", image: "", link: "", repo: "",
      stack: ["SSIS", "SQL Server", "MySQL", "Excel", "VB.NET"],
      summary: "Flujo de datos con división condicional que envía información de Northwind a tres destinos en otro equipo de la red.",
      problem: "Distribuir datos de ventas a distintos sistemas según condiciones.",
      role: "Trabajo en equipo con dos computadoras en red.",
      features: [
        "División condicional de Order Details hacia SQL Server, MySQL y Excel remotos.",
        "Proyecto relacionado: interfaz en VB.NET que ejecuta el paquete con dtexec y genera un Excel por sucursal."
      ],
      results: ["Prácticas de Inteligencia de Negocios entregadas."]
    }
  ],

  /* ---------- EXPERIENCIA ---------- */
  experience: [
    { group: "Experiencia laboral", items: [
      { title: "Marisquería El Cata", sub: "Empleado", period: "2025 – 2026", text: "Servicio y atención a clientes mientras cursaba 6.º semestre." },
      { title: "Depósito Corona", sub: "Empleo temporal de verano", period: "2024", text: "Apoyo en las operaciones del depósito durante las vacaciones universitarias." },
      { title: "Mueblería Dormimundo · Autolavado y serigrafía", sub: "Primeros empleos", period: "2019 – 2020", text: "Reparto de publicidad y apoyo en lavado de autos y serigrafía durante la secundaria." }
    ]},
    { group: "Reconocimientos", items: [
      { title: "Mejor alumno del grupo", sub: "Bachillerato técnico", period: "4.º – 6.º semestre", text: "Mejor alumno de su grupo durante tres semestres consecutivos." },
      { title: "Reconocimiento por promedio", sub: "Bachillerato técnico", period: "6.º semestre", text: "Reconocimiento por tener uno de los mejores promedios." }
    ]},
    { group: "Actividades académicas", items: [
      { title: "Auditoría informática en el C5i de Silao", sub: "Visita de campo", period: "ITESI", text: "Revisión de un centro de monitoreo como parte de Auditoría en Informática." },
      { title: "Investigación: el factor humano en la ciberseguridad", sub: "Taller de Investigación", period: "ITESI", text: "Proyecto de investigación sobre la prevención del phishing." },
      { title: "Exposiciones técnicas en equipo", sub: "ITESI", period: "2026", text: "ISO/IEC 27001, costo de la calidad en sistemas de información y una exposición en inglés." }
    ]}
  ],

  /* ---------- TRAYECTORIA ---------- */
  timeline: [
    { year: "2019 – 2020", kind: "trabajo", title: "Primeros empleos", text: "Reparto de publicidad para Mueblería Dormimundo y apoyo en un negocio de autolavado y serigrafía." },
    { year: "2020", kind: "formacion", title: "Bachillerato técnico", text: "Inicio de la formación como Técnico en Mantenimiento Industrial." },
    { year: "2021 – 2023", kind: "logro", title: "Mejor alumno de 4.º a 6.º semestre", text: "Reconocimiento por uno de los mejores promedios. Construí un brazo hidráulico y, como proyecto de titulación, calculé un sistema de aire acondicionado." },
    { year: "2023", kind: "formacion", title: "Ingreso al ITESI", text: "Inicio de Ingeniería en Informática." },
    { year: "2024", kind: "trabajo", title: "Trabajo de verano", text: "Empleo temporal en un depósito Corona durante las vacaciones." },
    { year: "2025 – 2026", kind: "trabajo", title: "Estudio y trabajo", text: "Trabajo en Marisquería El Cata en paralelo con el 6.º semestre." },
    { year: "2026", kind: "proyecto", title: "Proyectos publicados", text: "Librería Spring, landing 3D de MotoGP, Retro 360 Store y Reto TANKS!, además de prácticas con Windows Server, SSIS, Nmap y Wireshark." },
    { year: "2026", kind: "proyecto", title: "Nace A.S.T.R.A", text: "Mi asistente de IA propio pasa de Valentina (PWA) a un servidor doméstico con acceso remoto." },
    { year: "2027", kind: "meta", title: "Egreso", text: "Concluir Ingeniería en Informática e iniciar mi carrera profesional." },
    { year: "Futuro", kind: "meta", title: "Mi propia empresa", text: "Emprender en tecnología. El giro todavía está por definirse." }
  ]
};
