# Núcleo A.S.T.R.A en el portafolio (v3)

En la v3, el núcleo 2D (anillos planos alrededor de un punto) se cambió por **el núcleo original de A.S.T.R.A**. El código se portó directamente de la app de escritorio, del archivo `desktop/src/orbe/Orbe.tsx`, y no es una reconstrucción hecha a ojo.

## Qué se portó y qué cambió

| Original (app de escritorio) | Portafolio |
|---|---|
| React + @react-three/fiber | JavaScript sin React (un módulo por grupo de capas) |
| `three` 0.187.0 | La misma versión |
| `@react-three/postprocessing` → Bloom | `postprocessing` 6.39.6 → `BloomEffect` con los mismos valores |
| Shaders GLSL de cada capa | **Copiados sin cambios** |
| `estados.ts` (PARAMS y RITMO) | **Copiados sin cambios**, en `AstraConfig.js` |
| Semillas aleatorias (31, 7, 91) | Las mismas, así que salen la misma forma de filamentos, el mismo polvo y los mismos nodos |
| Bridge, SSE, Telegram, servidor HP, voz | **No se incluyen.** El portafolio no se conecta a nada |
| Audio real (ecualizador, membrana) | En 0, igual que en la app cuando no hay voz. Al hablar se usa la palpitación de estado original |
| Encuadre del HUD (deja espacio para textos) | Encuadre propio: el orbe, los anillos y la base caben en cualquier contenedor sin deformarse |

Capas, en el mismo orden de dibujo que el original: halo, pared interior del vidrio, polvo (600 motas), plasma, retícula, giroscopio con estelas, filamentos (100), corona, núcleo y vidrio exterior. Después van las ondas, la red de conexiones, el barrido direccional, el anillo de 144 marcas, la órbita con satélite, los arcos de ejecución y la base holográfica.

## Archivos

```
js/
├── astra-ui.js            Monta el núcleo en la página y maneja el panel de estados
└── astra/
    ├── astra-orb.js       ← ARCHIVO COMPILADO que usa el sitio (no se edita a mano)
    └── src/               Código fuente legible
        ├── AstraConfig.js        Colores, estados, PARAMS, RITMO, bloom, calidad y secuencia de demo
        ├── AstraStateMachine.js  Interpolación suave entre estados (latido, respiración, onda)
        ├── AstraCore.js          Renderizador, cámara, bloom, bucle, pausa y liberación de memoria
        ├── AstraSphere.js        Vidrio, pared interior, halo, plasma, retícula, corona, núcleo
        ├── AstraParticles.js     Polvo, filamentos, giroscopio
        ├── AstraConnections.js   Red neuronal (pensando/ejecutando)
        ├── AstraOrbitalRings.js  Anillo de marcas, órbita, arcos, ondas, barrido direccional
        ├── AstraHologram.js      Plataforma holográfica
        ├── AstraDemo.js          Demostración automática
        ├── index.js              Expone window.AstraOrb
        └── shaders/              glsl.js (ruido simplex, saturación) y helpers.js
_build/                    Herramienta para recompilar (no se sube a Hostinger)
```

La iluminación (reflejos, fresnel, cáustica) va dentro de los shaders del vidrio, igual que en el original. Por eso no hay un `AstraLighting.js` aparte.

## Cómo usarlo desde JavaScript

```js
const orbe = AstraOrb.crear(elemento, { estado: "standby" }); // null si no hay WebGL
orbe.setState("thinking");   // standby, listening, thinking, executing, speaking, alert, offline
orbe.pause(); orbe.resume(); orbe.start();
orbe.reset();                // vuelve a "en espera" sin transición
orbe.resize();               // se llama solo con ResizeObserver
orbe.destroy();              // libera la memoria gráfica
```

La demostración automática se crea así:

```js
const demo = new AstraOrb.Demo(orbe, { onChange: (info) => {} });
demo.play();
demo.pause();
demo.reset();
demo.manual("alert");
```

## Cambiar colores, velocidad o calidad

Todo está en `js/astra/src/AstraConfig.js`:

- `COLORES`: carmesí, rubí, perla, cromo y titanio.
- `PARAMS`: cómo se ve cada estado (brillo, velocidad, flujo, saturación…).
- `RITMO`: qué tan rápido pasa cada valor de un estado a otro.
- `BLOOM`: intensidad del resplandor.
- `CALIDAD`: resolución máxima y cantidad de filamentos (alta, media o baja).
- `DEMO`: orden y duración de cada estado en la demostración. Está basado en el video de 27.4 s.

Después de editar, recompila:

```bash
cd _build
npm install      # solo la primera vez
npm run build    # genera js/astra/astra-orb.js
```

Luego sube **solo** `js/astra/astra-orb.js` a Hostinger, en la misma ruta.

## Dónde aparece

- **Inicio:** el núcleo queda siempre en "En espera".
- **Proyecto destacado:** tiene el panel con los 7 estados, Demostración, Pausar, Reiniciar, Volver a En espera y un indicador del estado actual.
- **Ventana "Ver proyecto completo" de A.S.T.R.A:** el núcleo recorre la demostración y se destruye al cerrar la ventana.

## Rendimiento

- Usa `requestAnimationFrame` con *delta time*, así que la velocidad es la misma a 30, 60 o 144 Hz.
- Se pausa cuando sale de la pantalla (IntersectionObserver) y cuando la pestaña no está visible.
- Elige la calidad según el equipo: en celulares o equipos de 4 núcleos o menos usa la calidad media.
- Hace lo mismo que la app original: si no llega a unos 38 fps, baja la resolución interna.
- Reutiliza las geometrías de esfera y la red de conexiones dibuja como máximo 260 líneas por cuadro.
- Si se pierde el contexto WebGL, lo reconstruye y conserva el estado.
- Sin WebGL muestra una imagen fija, que es un render real del núcleo (`assets/images/astra-orb.webp`).
- Con "reducir movimiento" el núcleo se mueve a 20 % de velocidad, como en el original, y usa 50 filamentos.
