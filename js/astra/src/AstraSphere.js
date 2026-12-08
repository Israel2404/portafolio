/* =============================================================================
   AstraSphere.js — Esfera de vidrio, halo, plasma, retícula, corona y núcleo
   Portado de Orbe.tsx (Vidrio, ParedInterior, Halo, Plasma, Reticula, Corona,
   Nucleo). Los shaders son los originales, sin cambios.
   Cada función devuelve { obj, update(v, ctx) }.
============================================================================= */
import * as THREE from "three";
import { COLORES } from "./AstraConfig.js";
import { GLSL_RUIDO, GLSL_SAT } from "./shaders/glsl.js";
import { shader, VS_ESFERA, VS_UV } from "./shaders/helpers.js";

const { carmesi: CARMESI, rubi: RUBI, perla: PERLA, cromo: CROMO } = COLORES;

/* ================================ VIDRIO ================================ */
// Esfera exterior: fresnel carmesí→rubí, reflejo perla arriba a la izquierda,
// contraluz cromo abajo a la derecha, película delgada en el canto y niebla interna.
export function crearVidrio(geos) {
  const mat = shader(
    { uT: 0, uB: 1, uSat: 1, uAl: 0, uLat: 0, uNiv: 0, uGolpe: 0, uOnda: 1, uCar: CARMESI, uRub: RUBI, uPer: PERLA, uCro: CROMO },
    /* glsl */ `
    uniform float uT, uNiv, uGolpe;
    varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec3 vW;
    void main(){
      float o = sin(position.y * 4.0 - uT * 5.0) * 0.6 + sin(atan(position.z, position.x) * 3.0 + uT * 2.0) * 0.4;
      vec3 p = position * (1.0 + (uNiv * 0.006 + uGolpe * 0.004) * o);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position;
      vW = normalize((modelMatrix * vec4(position, 0.0)).xyz);
      gl_Position = projectionMatrix * mv;
    }`,
    /* glsl */ `
    uniform float uT, uB, uSat, uAl, uLat, uNiv, uOnda;
    uniform vec3 uCar, uRub, uPer, uCro;
    varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec3 vW;
    ${GLSL_SAT}
    ${GLSL_RUIDO}
    void main(){
      float nv = max(dot(vN, vV), 0.0);
      float f = pow(1.0 - nv, 2.9);
      vec3 l1 = normalize(vec3(-0.55, 0.72, 0.55));
      vec3 l2 = normalize(vec3(0.6, -0.55, 0.4));
      vec3 r = reflect(-vV, vN);
      float s1 = pow(max(dot(r, l1), 0.0), 60.0);
      float s1b = pow(max(dot(r, l1), 0.0), 8.0) * 0.18;
      float s2 = pow(max(dot(r, l2), 0.0), 22.0) * 0.35;
      float pel = 0.5 + 0.5 * sin(f * 9.0 + vW.y * 2.0 + uT * 0.15);
      vec3 tinte = mix(uCro, uPer, pel);
      float nube = fbm(vP * 2.2 + vec3(0.0, uT * 0.05, uT * 0.03));
      vec3 col = mix(uCar * 0.12, uRub * 0.95, f);
      col += uCar * smoothstep(0.1, 0.7, nube) * 0.12 * (1.0 - f);
      col += tinte * pow(1.0 - nv, 6.0) * 0.3;
      col += uPer * (s1 * 0.9 + s1b) + uCro * s2;
      col += uRub * uAl * (0.25 + 0.75 * uLat) * (0.3 + f);
      float yb = mix(-1.15, 1.15, clamp(uOnda, 0.0, 1.0));
      float banda = exp(-pow((vP.y - yb) / 0.09, 2.0)) * (1.0 - smoothstep(0.85, 1.1, uOnda));
      col += mix(uCro, uPer, 0.4) * banda * (0.25 + f * 0.8);
      col *= uB * (1.0 + uNiv * 0.45);
      float a = 0.12 + f * 0.82 + s1 * 0.6 + banda * 0.25;
      gl_FragColor = vec4(saturar(col, uSat), clamp(a, 0.0, 1.0));
    }`,
  );
  const obj = new THREE.Mesh(geos.esfera128, mat);
  return {
    obj,
    update(v) {
      const u = mat.uniforms;
      u.uT.value = v.t; u.uB.value = v.brillo; u.uSat.value = v.saturacion; u.uAl.value = v.alerta;
      u.uLat.value = v.latido; u.uNiv.value = v.nivel; u.uGolpe.value = v.golpe; u.uOnda.value = v.onda;
    },
  };
}

/* ---- Pared interior: cara trasera del vidrio. Da grosor y una cáustica ---- */
export function crearParedInterior(geos) {
  const mat = shader(
    { uB: 1, uSat: 1, uT: 0, uCar: CARMESI, uRub: RUBI, uCro: CROMO },
    VS_ESFERA,
    /* glsl */ `
    uniform float uB, uSat, uT; uniform vec3 uCar, uRub, uCro;
    varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec3 vW;
    ${GLSL_SAT}
    void main(){
      float nv = abs(dot(vN, vV));
      float borde = pow(1.0 - nv, 2.0);
      float caus = pow(max(dot(normalize(vW), normalize(vec3(0.45, -0.6, -0.5))), 0.0), 6.0);
      vec3 col = uCar * (0.1 + borde * 0.45) + uRub * caus * 0.4 + uCro * caus * 0.14;
      gl_FragColor = vec4(saturar(col, uSat) * uB, 0.05 + borde * 0.2 + caus * 0.2);
    }`,
    { side: THREE.BackSide },
  );
  const obj = new THREE.Mesh(geos.esfera64, mat);
  obj.scale.setScalar(0.992);
  return { obj, update(v) { mat.uniforms.uB.value = v.brillo; mat.uniforms.uSat.value = v.saturacion; } };
}

/* ---------------------------- Halo exterior ---------------------------- */
export function crearHalo(geos) {
  const mat = shader(
    { uB: 1, uSat: 1, uC: RUBI },
    VS_ESFERA,
    /* glsl */ `
    uniform float uB, uSat; uniform vec3 uC; varying vec3 vN; varying vec3 vV;
    ${GLSL_SAT}
    void main(){ float g = pow(abs(dot(vN, vV)), 2.6);
      gl_FragColor = vec4(saturar(uC, uSat) * g * 0.22 * uB, g * 0.35); }`,
    { side: THREE.BackSide, blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(geos.esfera48, mat);
  obj.scale.setScalar(1.2);
  return {
    obj,
    update(v) {
      mat.uniforms.uB.value = v.brillo + v.nivel * 0.6 + v.latido * 0.8;
      mat.uniforms.uSat.value = v.saturacion;
    },
  };
}

/* ================================ PLASMA ================================ */
// Energía interna: ruido fractal con distorsión de dominio en dos profundidades.
export function crearPlasma(geos) {
  const mat = shader(
    { uT: 0, uP: 0.5, uB: 1, uSat: 1, uG: 0, uCar: CARMESI, uRub: RUBI, uCro: CROMO },
    VS_ESFERA,
    /* glsl */ `
    uniform float uT, uP, uB, uSat, uG; uniform vec3 uCar, uRub, uCro;
    varying vec3 vN; varying vec3 vV; varying vec3 vP;
    ${GLSL_SAT}
    ${GLSL_RUIDO}
    void main(){
      float nv = max(dot(vN, vV), 0.0);
      float vel = 0.08 + uP * 0.22;
      vec3 q = vP * 1.6;
      vec3 w = vec3(fbm(q + uT * vel), fbm(q + vec3(5.2, 1.3, 2.8) - uT * vel), 0.0);
      float a = fbm(q + w * 1.4 + vec3(0.0, uT * vel * 0.6, 0.0));
      float b = fbm(q * 0.7 - vV * 0.35 + w + uT * vel * 0.4);
      float e = smoothstep(0.0, 0.9, a * 0.6 + b * 0.5 + 0.15);
      float centro = pow(nv, 1.6);
      vec3 col = mix(uCar, uRub, e) + uCro * pow(e, 3.0) * 0.6;
      float alfa = e * centro * (0.45 + uP * 0.8) * (1.0 + uG * 0.6);
      gl_FragColor = vec4(saturar(col, uSat) * uB * alfa, alfa);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(geos.esfera64, mat);
  obj.scale.setScalar(0.62);
  return {
    obj,
    update(v, ctx) {
      const u = mat.uniforms;
      u.uT.value = v.t; u.uP.value = v.plasma; u.uB.value = v.brillo; u.uSat.value = v.saturacion; u.uG.value = v.graves;
      obj.rotation.y += ctx.dt * v.velocidad * 0.2;
    },
  };
}

/* --------------- Retícula interior: estructura apenas visible --------------- */
export function crearReticula(geos) {
  const mat = shader(
    { uB: 1, uSat: 1, uT: 0, uC: CROMO },
    VS_ESFERA,
    /* glsl */ `
    uniform float uB, uSat, uT; uniform vec3 uC; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    ${GLSL_SAT}
    void main(){
      float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.0);
      float lon = atan(vP.z, vP.x);
      float mer = smoothstep(0.975, 1.0, abs(sin(lon * 6.0)));
      float par = smoothstep(0.985, 1.0, abs(sin(vP.y * 10.0)));
      float l = (mer + par) * (0.25 + f * 0.75);
      gl_FragColor = vec4(saturar(uC, uSat) * l * 0.16 * uB, l);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(geos.esfera64, mat);
  obj.scale.setScalar(0.7);
  obj.rotation.set(0, 0, 0.35);
  return {
    obj,
    update(v, ctx) {
      mat.uniforms.uB.value = v.brillo; mat.uniforms.uSat.value = v.saturacion;
      obj.rotation.y -= ctx.dt * v.velocidad * 0.3;
    },
  };
}

/* ================================ CORONA ================================ */
// Resplandor alrededor del núcleo, siempre de frente a la cámara.
export function crearCorona() {
  const mat = shader(
    { uT: 0, uB: 1, uSat: 1, uG: 0, uPer: 0, uCro: CROMO, uRub: RUBI, uP: PERLA },
    VS_UV,
    /* glsl */ `
    uniform float uT, uB, uSat, uG, uPer; uniform vec3 uCro, uRub, uP; varying vec2 vU;
    ${GLSL_SAT}
    ${GLSL_RUIDO}
    void main(){
      vec2 p = vU - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
      float n = snoise(vec3(cos(a) * 1.2, sin(a) * 1.2, uT * 0.25));
      float borde = 0.5 + 0.08 * n + uG * 0.16;
      float g = pow(max(1.0 - r / borde, 0.0), 2.0);
      vec3 col = mix(mix(uRub, uCro, g), uP, g * g * uPer);
      gl_FragColor = vec4(saturar(col, uSat) * g * 0.5 * uB, g);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.35), mat);
  return {
    obj,
    update(v, ctx) {
      obj.quaternion.copy(ctx.camera.quaternion);
      const u = mat.uniforms;
      u.uT.value = v.t;
      u.uB.value = v.brillo * (0.8 + v.plasma * 0.35 + v.latido * 0.8 + v.pulsoVal * 0.7);
      u.uSat.value = v.saturacion; u.uG.value = v.graves; u.uPer.value = v.perla;
    },
  };
}

/* ================================ NÚCLEO ================================ */
// Punto caliente: centro perla, borde cromo. Respira, late en alerta y palpita al hablar.
export function crearNucleo() {
  const mat = shader(
    { uB: 1, uSat: 1, uPer: 0, uT: 0, uP: PERLA, uC: CROMO, uR: RUBI },
    VS_ESFERA,
    /* glsl */ `
    uniform float uB, uSat, uPer, uT; uniform vec3 uP, uC, uR; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    ${GLSL_SAT}
    ${GLSL_RUIDO}
    void main(){
      float c = pow(max(dot(vN, vV), 0.0), 2.6);
      float gr = 0.85 + 0.15 * snoise(vP * 3.0 + uT * 0.6);
      vec3 col = mix(mix(uR, uC, 0.55 + uPer * 0.45), uP, c);
      gl_FragColor = vec4(saturar(col, uSat) * c * gr * uB * 1.35, c);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), mat);
  return {
    obj,
    update(v) {
      const u = mat.uniforms;
      u.uB.value = v.brillo * (0.75 + v.nivel * 0.9 + v.golpe * 0.6 + v.latido * 0.9 + v.plasma * 0.15 + v.pulsoVal * 0.9) * (v.saturacion < 0.5 ? 0.85 + 0.15 * Math.sin(v.t * 0.7) : 1);
      u.uSat.value = v.saturacion; u.uPer.value = v.perla; u.uT.value = v.t;
      obj.scale.setScalar(0.17 + (v.resp - 0.5) * 0.008 + v.nivel * 0.05 + v.golpe * 0.02 + v.latido * 0.035 + v.pulsoVal * 0.045);
    },
  };
}
