/* =============================================================================
   AstraCore.js — Motor del núcleo A.S.T.R.A para el portafolio
   -----------------------------------------------------------------------------
   Arma la escena con las mismas capas y en el mismo orden que el Orbe.tsx
   original (sin React), con el mismo bloom (postprocessing).
   Uso:
     const orbe = new AstraCore(contenedor, { estado: "standby" });
     orbe.setState("thinking");  orbe.pause();  orbe.resume();  orbe.destroy();
============================================================================= */
import * as THREE from "three";
import { BloomEffect, EffectComposer, EffectPass, RenderPass } from "postprocessing";
import { BLOOM, CALIDAD } from "./AstraConfig.js";
import { AstraStateMachine } from "./AstraStateMachine.js";
import { crearCorona, crearHalo, crearNucleo, crearParedInterior, crearPlasma, crearReticula, crearVidrio } from "./AstraSphere.js";
import { crearFilamentos, crearGiroscopio, crearPolvo } from "./AstraParticles.js";
import { crearConexiones } from "./AstraConnections.js";
import { crearAnilloMarcas, crearAnillosEjecucion, crearDireccional, crearOndas, crearOrbita } from "./AstraOrbitalRings.js";
import { crearBase } from "./AstraHologram.js";

/** ¿El navegador puede usar WebGL? */
export function soportaWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) {
    return false;
  }
}

export class AstraCore {
  constructor(contenedor, opciones = {}) {
    this.el = contenedor;
    this.op = Object.assign({ estado: "standby", calidad: "auto", onEstado: null }, opciones);
    this.reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.maquina = new AstraStateMachine(this.op.estado);
    this.pausado = false;     // pausa pedida por el usuario
    this.visible = true;      // en pantalla
    this.pestana = !document.hidden;
    this.corriendo = false;
    this.init();
  }

  /* ---------- Calidad según el equipo ---------- */
  elegirCalidad() {
    if (this.op.calidad !== "auto") return CALIDAD[this.op.calidad] || CALIDAD.alta;
    const movil = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 700;
    const nucleos = navigator.hardwareConcurrency || 4;
    if (this.reducido) return CALIDAD.baja; // el original usa 50 filamentos con movimiento reducido
    if (movil || nucleos <= 4) return CALIDAD.media;
    return CALIDAD.alta;
  }

  /* ---------- Construcción ---------- */
  init() {
    this.calidad = this.elegirCalidad();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping; // el EffectComposer original desactiva el tone mapping
    renderer.setClearColor(0x000000, 0);
    this.dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), this.calidad.dprMax);
    renderer.setPixelRatio(this.dpr);
    this.renderer = renderer;
    const canvas = renderer.domElement;
    canvas.className = "astra-canvas";
    canvas.setAttribute("aria-hidden", "true");
    this.el.appendChild(canvas);

    // pérdida del contexto WebGL (la GPU se reinicia, demasiadas pestañas…)
    this._perdido = (e) => { e.preventDefault(); this.contextoPerdido = true; this.detener(); };
    this._restaurado = () => { this.contextoPerdido = false; this.reconstruir(); };
    canvas.addEventListener("webglcontextlost", this._perdido);
    canvas.addEventListener("webglcontextrestored", this._restaurado);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 1000);
    this.camera.position.set(0, 0.4, 5);

    // Geometrías de esfera compartidas (reutilización)
    this.geos = {
      esfera128: new THREE.SphereGeometry(1, 128, 96),
      esfera64: new THREE.SphereGeometry(1, 64, 48),
      esfera48: new THREE.SphereGeometry(1, 48, 32),
    };

    // Capas en el mismo orden que el original
    this.grupo = new THREE.Group();
    const g = this.geos;
    const dentro = [crearHalo(g), crearParedInterior(g), crearPolvo(this.calidad.polvo), crearPlasma(g), crearReticula(g), crearGiroscopio(),
      crearFilamentos(this.calidad.filamentos), crearCorona(), crearNucleo(), crearVidrio(g)];
    const fuera = [crearOndas(), crearConexiones(), crearDireccional(), crearAnilloMarcas(), crearOrbita(), crearAnillosEjecucion(), crearBase()];
    dentro.forEach((c) => this.grupo.add(c.obj));
    this.scene.add(this.grupo);
    fuera.forEach((c) => this.scene.add(c.obj));
    this.capas = dentro.concat(fuera);

    // Bloom original
    this.composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: 0 });
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(new EffectPass(this.camera, new BloomEffect(BLOOM)));

    this.rend = { acum: 0, n: 0, bajado: false };
    this.ctx = { dt: 0, camera: this.camera, dpr: this.dpr };
    this.resize();

    // Tamaño, visibilidad en pantalla y pestaña
    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(this.el);
    if ("IntersectionObserver" in window) {
      this._io = new IntersectionObserver((en) => { this.visible = en[0].isIntersecting; this.actualizarBucle(); }, { rootMargin: "80px" });
      this._io.observe(this.el);
    }
    this._vis = () => { this.pestana = !document.hidden; this.actualizarBucle(); };
    document.addEventListener("visibilitychange", this._vis);

    this.dibujar(0); // primer cuadro aunque esté pausado
    this.actualizarBucle();
  }

  /* ---------- Encuadre ----------
     Igual que el "Encuadre" original: calcula cuántos píxeles mide una unidad
     (kpx) y coloca la cámara para que esfera, anillos y base quepan sin deformarse. */
  encuadrar() {
    const W = this.w, H = this.h;
    const arriba = 1.52, abajo = 1.42;            // del centro de la esfera al borde superior / base
    const k = Math.max(40, Math.min(W / 3.35, H / (arriba + abajo)));
    const centroY = (H - (arriba + abajo) * k) / 2 + arriba * k;
    const mitad = H / 2 / k;
    const dist = mitad / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const bajar = (H / 2 - centroY) / k;
    this.camera.position.set(0, -bajar + dist * 0.07, dist);
    this.camera.lookAt(0, -bajar, 0);
    this.maquina.v.kpx = k;
  }

  resize() {
    const r = this.el.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.encuadrar();
    if (!this.corriendo) this.dibujar(0);
  }

  /* ---------- Un cuadro ---------- */
  dibujar(dtReal) {
    if (this.contextoPerdido) return;
    const m = this.maquina;
    const dt = m.update(dtReal, !this.reducido);
    const v = m.v;
    // escala y precesión del orbe (original)
    const r = v.respiracion;
    const s = 1 + (v.resp - 0.5) * 0.018 * (0.3 + r) + v.nivel * 0.03 + v.golpe * 0.012 + v.latido * 0.03 + v.pulsoVal * 0.012;
    this.grupo.scale.setScalar(s);
    this.grupo.rotation.x = Math.sin(v.t * 0.13) * 0.07;
    this.grupo.rotation.z = Math.sin(v.t * 0.1 + 1.2) * 0.05;
    this.ctx.dt = dt;
    this.ctx.dpr = this.renderer.getPixelRatio();
    for (const c of this.capas) c.update(v, this.ctx);
    this.composer.render(dt);

    // rendimiento: si no llega a ~38 fps, baja la resolución interna (original)
    const R = this.rend;
    if (!R.bajado && dtReal > 0) {
      R.acum += dtReal; R.n++;
      if (R.n === 120) {
        if (R.acum / R.n > 1 / 38) { R.bajado = true; this.dpr = 1; this.w = 0; this.resize(); }
        R.acum = 0; R.n = 0;
      }
    }
  }

  /* ---------- Bucle con requestAnimationFrame y delta time ---------- */
  actualizarBucle() {
    const debe = !this.pausado && this.visible && this.pestana && !this.contextoPerdido && !this.destruido;
    if (debe && !this.corriendo) {
      this.corriendo = true;
      let previo = performance.now();
      const paso = (ahora) => {
        if (!this.corriendo) return;
        const dt = Math.min(0.1, (ahora - previo) / 1000);
        previo = ahora;
        this.dibujar(dt);
        this._raf = requestAnimationFrame(paso);
      };
      this._raf = requestAnimationFrame(paso);
    } else if (!debe) this.detener();
  }
  detener() { this.corriendo = false; cancelAnimationFrame(this._raf); }

  /* ---------- API pública ---------- */
  setState(estado) {
    this.maquina.setState(estado);
    if (this.op.onEstado) this.op.onEstado(estado);
    if (!this.corriendo) this.dibujar(0);
  }
  get estado() { return this.maquina.estado; }
  start() { this.pausado = false; this.actualizarBucle(); }
  pause() { this.pausado = true; this.detener(); }
  resume() { this.start(); }
  reset() { this.maquina.snap("standby"); if (this.op.onEstado) this.op.onEstado("standby"); if (!this.corriendo) this.dibujar(0); }

  /* Reconstruye todo (tras recuperar el contexto WebGL) conservando el estado */
  reconstruir() {
    const estado = this.maquina.estado;
    this.liberar();
    this.maquina = new AstraStateMachine(estado);
    this.w = this.h = 0;
    this.init();
  }

  liberar() {
    this.detener();
    if (this._ro) this._ro.disconnect();
    if (this._io) this._io.disconnect();
    document.removeEventListener("visibilitychange", this._vis);
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
    Object.values(this.geos).forEach((g) => g.dispose());
    this.composer.dispose();
    const c = this.renderer.domElement;
    c.removeEventListener("webglcontextlost", this._perdido);
    c.removeEventListener("webglcontextrestored", this._restaurado);
    this.renderer.dispose();
    c.remove();
  }

  /** Libera la memoria gráfica. Úsalo al cerrar ventanas con orbe. */
  destroy() {
    if (this.destruido) return;
    this.destruido = true;
    this.liberar();
    this.renderer.forceContextLoss();
  }
}
