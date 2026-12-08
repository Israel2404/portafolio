/* =============================================================================
   AstraConnections.js — Red neuronal interna (original "Conexiones" de Orbe.tsx)
   70 nodos derivan dentro de la esfera; se enlazan con líneas cuando quedan
   cerca y se sueltan al alejarse: la red se reorganiza todo el tiempo.
   Se enciende sobre todo al PENSAR (y un poco al EJECUTAR).
============================================================================= */
import * as THREE from "three";
import { COLORES } from "./AstraConfig.js";
import { GLSL_SAT } from "./shaders/glsl.js";
import { azar, shader } from "./shaders/helpers.js";

const { perla: PERLA, cromo: CROMO } = COLORES;

export function crearConexiones() {
  const N = 70;
  const MAX = 260; // máximo de líneas por frame (rendimiento)
  const az = azar(91);
  const nodos = Array.from({ length: N }, () => {
    const eje = new THREE.Vector3(az() - 0.5, az() - 0.5, az() - 0.5).normalize();
    const base = new THREE.Vector3(az() - 0.5, az() - 0.5, az() - 0.5).normalize().multiplyScalar(0.3 + az() * 0.52);
    return { eje, base, vel: (0.25 + az() * 0.6) * (az() > 0.5 ? 1 : -1), fase: az() * 6.28 };
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX * 6), 3));
  geo.setAttribute("aA", new THREE.BufferAttribute(new Float32Array(MAX * 2), 1));
  geo.setDrawRange(0, 0);
  const ptsGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const mat = shader(
    { uB: 0, uSat: 1, uC: CROMO, uP: PERLA },
    `attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    `uniform float uB, uSat; uniform vec3 uC, uP; varying float vA; ${GLSL_SAT}
     void main(){ gl_FragColor = vec4(saturar(mix(uC, uP, vA), uSat) * uB * (0.9 + vA * 1.4), vA * uB); }`,
    { blending: THREE.AdditiveBlending },
  );
  const matPts = shader(
    { uB: 0, uK: 250, uDpr: 1, uP: PERLA },
    `uniform float uK, uDpr; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = 5.5 * uK / 250.0 * uDpr; gl_Position = projectionMatrix * mv; }`,
    `uniform float uB; uniform vec3 uP; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float d = exp(-r * r * 6.0) + exp(-r * 2.5) * 0.2; gl_FragColor = vec4(uP * uB * 1.6, d * uB); }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Group();
  const lineas = new THREE.LineSegments(geo, mat);
  const puntos = new THREE.Points(ptsGeo, matPts);
  lineas.frustumCulled = false;
  puntos.frustumCulled = false;
  obj.add(lineas, puntos);

  const tmp = Array.from({ length: N }, () => new THREE.Vector3());
  const q = new THREE.Quaternion();
  return {
    obj,
    update(v, ctx) {
      const fuerza = v.conexiones;
      obj.visible = fuerza > 0.01;
      if (!obj.visible) return;
      const pos = geo.attributes.position.array;
      const al = geo.attributes.aA.array;
      const pp = ptsGeo.attributes.position.array;
      nodos.forEach((n, i) => {
        q.setFromAxisAngle(n.eje, n.fase + v.t * n.vel * (0.4 + v.velocidad * 0.5));
        tmp[i].copy(n.base).applyQuaternion(q);
        pp[i * 3] = tmp[i].x; pp[i * 3 + 1] = tmp[i].y; pp[i * 3 + 2] = tmp[i].z;
      });
      // une los nodos cercanos: más cerca = línea más brillante
      let k = 0;
      const lim = 0.4;
      for (let i = 0; i < N && k < MAX; i++)
        for (let j = i + 1; j < N && k < MAX; j++) {
          const d = tmp[i].distanceTo(tmp[j]);
          if (d < lim) {
            const a = Math.pow(1 - d / lim, 1.5);
            pos.set([tmp[i].x, tmp[i].y, tmp[i].z, tmp[j].x, tmp[j].y, tmp[j].z], k * 6);
            al[k * 2] = a;
            al[k * 2 + 1] = a;
            k++;
          }
        }
      geo.setDrawRange(0, k * 2);
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aA.needsUpdate = true;
      ptsGeo.attributes.position.needsUpdate = true;
      mat.uniforms.uB.value = fuerza * v.brillo * 1.25;
      mat.uniforms.uSat.value = v.saturacion;
      matPts.uniforms.uB.value = fuerza * v.brillo * 1.0;
      matPts.uniforms.uK.value = v.kpx;
      matPts.uniforms.uDpr.value = ctx.dpr;
    },
  };
}
