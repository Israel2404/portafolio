/* =============================================================================
   AstraStateMachine.js — Estado "vivo" interpolado por frame
   -----------------------------------------------------------------------------
   Portado de la función Escena() del Orbe.tsx original. Cada parámetro se acerca
   a su valor objetivo con su propio ritmo (RITMO), así los cambios de estado son
   suaves y nada se destruye ni se vuelve a crear.
   En el portafolio no hay audio: nivel, bandas y golpe quedan en 0, igual que la
   app original cuando no hay voz real (usa la palpitación de estado).
============================================================================= */
import { PARAMS, RITMO } from "./AstraConfig.js";

// doble latido de la alerta (original)
const latido = (t) => {
  const p = t % 1.1;
  return Math.exp(-(((p - 0.05) / 0.055) ** 2)) + 0.55 * Math.exp(-(((p - 0.28) / 0.065) ** 2));
};

export class AstraStateMachine {
  constructor(estado = "standby") {
    this.estado = PARAMS[estado] ? estado : "standby";
    this.v = {
      ...PARAMS[this.estado],
      t: 0, nivel: 0, graves: 0, medios: 0, agudos: 0, golpe: 0,
      onda: 1,      // progreso de la onda de transición (≥1 = inactiva)
      latido: 0,    // doble latido en alerta
      resp: 0.5,    // respiración
      kpx: 250,     // píxeles por unidad (lo calcula el encuadre)
      pulsoVal: 0,  // palpitación al hablar
    };
  }

  setState(estado) {
    if (!PARAMS[estado] || estado === this.estado) return;
    this.estado = estado;
    this.v.onda = 0; // cada cambio lanza una onda de luz que recorre el núcleo
  }

  /** Salta al estado sin transición (para reiniciar). */
  snap(estado) {
    if (!PARAMS[estado]) return;
    this.estado = estado;
    Object.assign(this.v, PARAMS[estado]);
    this.v.onda = 1;
  }

  update(dtReal, movimiento) {
    const dt = Math.min(dtReal, 1 / 20);
    const v = this.v;
    const obj = PARAMS[this.estado];
    for (const c in obj) v[c] += (obj[c] - v[c]) * (1 - Math.exp(-dt / RITMO[c]));
    v.t += dt * (movimiento ? 1 : 0.2);
    v.onda = Math.min(1.2, v.onda + dt / 1.5);
    // sin audio real: nivel y bandas en 0 (v.reactivo no tiene efecto)
    v.nivel = 0; v.graves = 0; v.medios = 0; v.agudos = 0; v.golpe = 0;
    v.latido = latido(v.t) * v.alerta;
    // palpitación de ESTADO al hablar: un latido por cada onda que nace en el núcleo
    v.pulsoVal = v.pulso * Math.exp(-((v.t * 1.26) % 1) * 4.5);
    // respiración: dos senos inconmensurables → nunca se repite igual
    const r = v.respiracion;
    v.resp = 0.5 + 0.5 * Math.sin(v.t * (0.9 + r * 0.9) + 0.6 * Math.sin(v.t * 0.31));
    return dt;
  }
}
