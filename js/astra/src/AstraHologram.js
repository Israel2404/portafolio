/* =============================================================================
   AstraHologram.js — Plataforma holográfica inferior (original "Base" de Orbe.tsx)
   Anillos elípticos en perspectiva, radios de cuadrícula, resplandor rubí y una
   onda expansiva en cada cambio de estado.
============================================================================= */
import * as THREE from "three";
import { COLORES } from "./AstraConfig.js";
import { GLSL_SAT } from "./shaders/glsl.js";
import { colorSat, shader, VS_UV } from "./shaders/helpers.js";

const { carmesi: CARMESI, rubi: RUBI, cromo: CROMO, titanio: TITANIO } = COLORES;

export function crearBase() {
  const radiosAn = [0.55, 0.9, 1.25, 1.6, 2.0, 2.5, 3.1];
  const anillos = radiosAn.map((r) => {
    const p = [];
    for (let k = 0; k <= 180; k++) {
      const a = (k / 180) * Math.PI * 2;
      p.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    return new THREE.BufferGeometry().setFromPoints(p);
  });
  const mats = radiosAn.map((_, i) => new THREE.LineBasicMaterial({ color: CARMESI.clone(), transparent: true, opacity: 0.55 - i * 0.07, depthWrite: false }));
  const a = [];
  for (let i = 0; i < 48; i++) {
    const ang = (i / 48) * Math.PI * 2;
    const r1 = i % 4 === 0 ? 0.55 : 1.6;
    a.push(Math.cos(ang) * r1, 0, Math.sin(ang) * r1, Math.cos(ang) * 2.5, 0, Math.sin(ang) * 2.5);
  }
  const radios = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(a, 3));
  const mR = new THREE.LineBasicMaterial({ color: TITANIO.clone(), transparent: true, opacity: 0.1, depthWrite: false });
  const piso = shader(
    { uC: RUBI, uB: 1, uSat: 1, uOnda: 1, uG: 0, uP: CROMO },
    VS_UV,
    `uniform vec3 uC, uP; uniform float uB, uSat, uOnda, uG; varying vec2 vU; ${GLSL_SAT}
     void main(){
       float d = length(vU - 0.5) * 2.0;
       float g = pow(max(1.0 - d, 0.0), 2.4) * (0.45 + uG * 0.6);
       float ro = clamp(uOnda, 0.0, 1.0);
       float onda = exp(-pow((d - ro * 0.95) / 0.025, 2.0)) * (1.0 - ro) * 0.9;
       vec3 col = uC * g * uB + uP * onda;
       gl_FragColor = vec4(saturar(col, uSat), g + onda);
     }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Group();
  obj.position.set(0, -1.34, 0);
  obj.scale.setScalar(0.78);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), piso);
  suelo.rotation.set(-Math.PI / 2, 0, 0);
  obj.add(suelo);
  anillos.forEach((g, i) => obj.add(new THREE.LineLoop(g, mats[i])));
  obj.add(new THREE.LineSegments(radios, mR));
  return {
    obj,
    update(v, ctx) {
      obj.rotation.y += ctx.dt * v.velocidad * 0.05;
      const s = v.saturacion;
      mats.forEach((m, i) => {
        const pulso = v.flujo > 0.5 ? 0.22 * Math.max(0, Math.sin(v.t * 2.6 - i * 0.8)) : 0;
        colorSat(m.color, i < 2 ? RUBI : CARMESI, s).multiplyScalar(0.85 + v.brillo * 0.45 + pulso * 2 + (i < 2 ? v.graves * 0.6 : 0));
      });
      const u = piso.uniforms;
      u.uB.value = v.brillo + v.latido * 0.6; u.uSat.value = s; u.uOnda.value = v.onda; u.uG.value = v.graves;
    },
  };
}
