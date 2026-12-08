/* Punto de entrada: expone el núcleo como window.AstraOrb para el resto del sitio.
   El archivo final (js/astra/astra-orb.js) se genera con build.mjs. */
import { AstraCore, soportaWebGL } from "./AstraCore.js";
import { AstraDemo } from "./AstraDemo.js";
import { DEMO, ESTADOS, NOMBRE } from "./AstraConfig.js";

window.AstraOrb = {
  soportado: soportaWebGL(),
  /** Crea un núcleo dentro de un elemento. Devuelve null si no hay WebGL. */
  crear(contenedor, opciones) {
    if (!this.soportado) return null;
    try {
      return new AstraCore(contenedor, opciones);
    } catch (e) {
      console.warn("A.S.T.R.A: no se pudo iniciar WebGL", e);
      return null;
    }
  },
  Demo: AstraDemo,
  ESTADOS,
  NOMBRE,
  DEMO,
};
document.dispatchEvent(new CustomEvent("astra:listo"));
