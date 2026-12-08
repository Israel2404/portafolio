/* Utilidades compartidas por todas las capas (originales de Orbe.tsx) */
import * as THREE from "three";

/* Vertex shader común para esferas: normal, vista y posición local */
export const VS_ESFERA = /* glsl */ `
  varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec3 vW;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position;
    vW = normalize((modelMatrix * vec4(position, 0.0)).xyz);
    gl_Position = projectionMatrix * mv;
  }`;

/* Vertex shader para planos con UV */
export const VS_UV = `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/* Crea un ShaderMaterial transparente sin escritura de profundidad (igual que el original) */
export function shader(u, vs, fs, extra = {}) {
  const uniforms = {};
  for (const k in u) uniforms[k] = { value: u[k] };
  return new THREE.ShaderMaterial({ uniforms, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, ...extra });
}

/* Generador pseudoaleatorio con semilla (mismas semillas que el original → misma forma) */
export function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

/* Color saturado/desaturado en CPU (para LineBasicMaterial) */
export function colorSat(destino, c, s) {
  const l = c.r * 0.299 + c.g * 0.587 + c.b * 0.114;
  return destino.setRGB(l + (c.r - l) * s, l + (c.g - l) * s, l + (c.b - l) * s);
}
