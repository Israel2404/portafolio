/* =============================================================================
   AstraDemo.js — Demostración automática de los estados
   Recorre la misma secuencia que el video "Animaciones ASTRA.mp4":
   EN ESPERA → ESCUCHANDO → PENSANDO → EJECUTANDO → HABLANDO → ALERTA → SIN CONEXIÓN → …
   Es solo visual: no se conecta a ningún servidor, Telegram ni modelo de IA.
============================================================================= */
import { DEMO } from "./AstraConfig.js";

export class AstraDemo {
  constructor(orbe, opciones = {}) {
    this.orbe = orbe;
    this.alCambiar = opciones.onChange || (() => {});
    this.i = 0;
    this.activo = false;
    this.restante = 0;
  }

  /* Inicia o continúa la demostración */
  play() {
    if (this.activo) return;
    this.activo = true;
    if (this.restante <= 0) {
      // empieza desde el principio de la secuencia (igual que el video)
      this.i = 0;
      this.orbe.setState(DEMO[0].estado);
      this.restante = DEMO[0].segundos * 1000;
    }
    this.programar();
    this.alCambiar(this.info());
  }

  /* Pausa la demostración (el orbe sigue animándose en su estado actual) */
  pause() {
    if (!this.activo) return;
    this.activo = false;
    clearTimeout(this.timer);
    this.restante -= performance.now() - this.inicio;
    this.alCambiar(this.info());
  }

  /* Vuelve al inicio de la secuencia, en espera */
  reset() {
    this.activo = false;
    clearTimeout(this.timer);
    this.i = 0;
    this.restante = 0;
    this.orbe.reset();
    this.alCambiar(this.info());
  }

  /* El usuario eligió un estado a mano: se detiene la demo */
  manual(estado) {
    this.activo = false;
    clearTimeout(this.timer);
    this.restante = 0;
    const k = DEMO.findIndex((d) => d.estado === estado);
    if (k >= 0) this.i = k;
    this.orbe.setState(estado);
    this.alCambiar(this.info());
  }

  programar() {
    this.inicio = performance.now();
    this.timer = setTimeout(() => {
      this.i = (this.i + 1) % DEMO.length; // el ciclo se repite
      this.orbe.setState(DEMO[this.i].estado);
      this.restante = DEMO[this.i].segundos * 1000;
      this.alCambiar(this.info());
      if (this.activo) this.programar();
    }, this.restante);
  }

  info() { return { activo: this.activo, estado: this.orbe.estado, paso: this.i, total: DEMO.length }; }

  destroy() { clearTimeout(this.timer); this.activo = false; }
}
