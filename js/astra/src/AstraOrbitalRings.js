/* =============================================================================
   AstraOrbitalRings.js — Anillo de marcas, órbita, arcos de ejecución,
   ondas (escuchar / hablar / alerta) y barrido direccional (ejecutar).
   Portado de Orbe.tsx: AnilloMarcas, Orbita, AnillosEjecucion, Ondas, Direccional.
============================================================================= */
import * as THREE from "three";
import { COLORES } from "./AstraConfig.js";
import { GLSL_SAT } from "./shaders/glsl.js";
import { colorSat, shader, VS_UV } from "./shaders/helpers.js";

const { carmesi: CARMESI, rubi: RUBI, perla: PERLA, cromo: CROMO, titanio: TITANIO } = COLORES;

/* ============================ ANILLO DE MARCAS ============================ */
// 144 marcas. Un barrido de luz las recorre al pensar o ejecutar; en cada cambio
// de estado una ola de luz da la vuelta completa.
export function crearAnilloMarcas() {
  const n = 144;
  const ang = [], ext = [], tipo = [], pos = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const t = i % 12 === 0 ? 2 : i % 4 === 0 ? 1 : 0;
    for (const e of [0, 1]) { ang.push(a); ext.push(e); tipo.push(t); pos.push(0, 0, 0); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aAng", new THREE.Float32BufferAttribute(ang, 1));
  geo.setAttribute("aExt", new THREE.Float32BufferAttribute(ext, 1));
  geo.setAttribute("aTipo", new THREE.Float32BufferAttribute(tipo, 1));
  const mat = shader(
    { uT: 0, uScan: 0, uEsc: 0, uNiv: 0, uG: 0, uM: 0, uA: 0, uOnda: 1, uAl: 0, uLat: 0, uB: 1, uSat: 1, uRot: 0, uTi: TITANIO, uCr: CROMO, uPe: PERLA, uRu: RUBI },
    /* glsl */ `
    attribute float aAng; attribute float aExt; attribute float aTipo;
    uniform float uT, uScan, uEsc, uNiv, uG, uM, uA, uOnda, uRot;
    varying float vBr; varying float vTipo; varying float vEq;
    void main(){
      float largo = aTipo > 1.5 ? 0.09 : (aTipo > 0.5 ? 0.05 : 0.028);
      float ap = aAng + uRot;
      float abajo = 0.5 - 0.5 * sin(ap);
      float eq = uG * abajo + uM * (1.0 - abs(sin(ap))) * 0.9 + uA * (1.0 - abajo);
      eq *= 0.6 + 0.4 * sin(aAng * 11.0 + uT * 7.0) * sin(aAng * 5.0 - uT * 4.0);
      eq = max(eq, 0.0);
      vEq = eq * uNiv;
      float r = 1.18 + aExt * min(largo * (1.0 + vEq * 2.4), 0.16);
      vec3 p = vec3(cos(aAng) * r, sin(aAng) * r, 0.0);
      float d = mod(uScan - aAng, 6.2831853);
      float barr = (exp(-d * 2.2) + exp(-pow((6.2831853 - d) / 0.04, 2.0))) * uEsc;
      float desdeArriba = mod(1.5707963 - ap, 6.2831853) / 6.2831853;
      float ola = exp(-pow((desdeArriba - clamp(uOnda, 0.0, 1.0)) / 0.05, 2.0)) * (1.0 - smoothstep(0.9, 1.15, uOnda));
      vBr = barr + ola * 1.4;
      vTipo = aTipo;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,
    /* glsl */ `
    uniform float uB, uSat, uAl, uLat; uniform vec3 uTi, uCr, uPe, uRu;
    varying float vBr; varying float vTipo; varying float vEq;
    ${GLSL_SAT}
    void main(){
      vec3 base = vTipo > 1.5 ? uCr : uTi;
      float a = vTipo > 1.5 ? 0.9 : (vTipo > 0.5 ? 0.6 : 0.42);
      vec3 col = mix(base, uPe, clamp(vBr, 0.0, 1.0));
      col = mix(col, uRu * 1.4, clamp(vEq * 1.5, 0.0, 0.8));
      col = mix(col, uRu * 1.5, uAl * (0.4 + 0.6 * uLat));
      gl_FragColor = vec4(saturar(col, uSat) * uB * (0.75 + vBr * 0.9 + vEq), a);
    }`,
  );
  const p = [];
  for (let i = 0; i <= 256; i++) {
    const a = (i / 256) * Math.PI * 2;
    p.push(new THREE.Vector3(Math.cos(a) * 1.32, Math.sin(a) * 1.32, 0));
  }
  const circulo = new THREE.BufferGeometry().setFromPoints(p);
  const mC = new THREE.LineBasicMaterial({ color: CARMESI.clone(), transparent: true, opacity: 0.75, depthWrite: false });
  const obj = new THREE.Group();
  const marcas = new THREE.LineSegments(geo, mat);
  marcas.frustumCulled = false;
  obj.add(marcas, new THREE.LineLoop(circulo, mC));
  let scan = 0;
  return {
    obj,
    update(v, ctx) {
      obj.rotation.z += -ctx.dt * v.velocidad * 0.1;
      scan += ctx.dt * (0.6 + v.escaneo * 3.2);
      const u = mat.uniforms;
      u.uT.value = v.t; u.uScan.value = scan; u.uEsc.value = Math.min(1, v.escaneo * 1.3);
      u.uNiv.value = v.nivel; u.uG.value = v.graves; u.uM.value = v.medios; u.uA.value = v.agudos;
      u.uOnda.value = v.onda; u.uAl.value = v.alerta; u.uLat.value = v.latido;
      u.uB.value = 0.6 + v.brillo * 0.5; u.uSat.value = v.saturacion; u.uRot.value = obj.rotation.z;
      colorSat(mC.color, v.alerta > 0.5 ? RUBI : CARMESI, v.saturacion).multiplyScalar(1 + v.latido * 0.8 + v.nivel * 0.4);
    },
  };
}

/* ================================ ÓRBITA ================================ */
// Un satélite con estela; el resto de la órbita casi desaparece.
export function crearOrbita() {
  const R = 1.44;
  const n = 240;
  const pos = new Float32Array((n + 1) * 3);
  const ang = new Float32Array(n + 1);
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    pos.set([Math.cos(a) * R, 0, Math.sin(a) * R], i * 3);
    ang[i] = a;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aAng", new THREE.BufferAttribute(ang, 1));
  const mat = shader(
    { uSat: 0, uB: 1, uSatur: 1, uC: CROMO, uP: PERLA },
    `attribute float aAng; uniform float uSat; varying float vA;
     void main(){ float d = mod(uSat - aAng, 6.2831853); vA = 0.07 + 0.75 * exp(-d * 1.8);
       gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    `uniform float uB, uSatur; uniform vec3 uC, uP; varying float vA; ${GLSL_SAT}
     void main(){ gl_FragColor = vec4(saturar(mix(uC, uP, vA * 0.6), uSatur) * uB, vA); }`,
  );
  const puntoGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0], 3));
  const puntoMat = shader(
    { uK: 250, uDpr: 1, uB: 1, uP: PERLA },
    `uniform float uK, uDpr; void main(){ gl_PointSize = 9.0 * uK / 250.0 * uDpr; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    `uniform float uB; uniform vec3 uP; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float g = exp(-r * r * 9.0) + exp(-r * 3.0) * 0.25;
      gl_FragColor = vec4(uP * uB, g); }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Group();
  obj.rotation.set(0.3, 0, 0.24);
  const sat = new THREE.Points(puntoGeo, puntoMat);
  obj.add(new THREE.LineLoop(geo, mat), sat);
  let a = 0.8;
  return {
    obj,
    update(v, ctx) {
      a += ctx.dt * (0.12 + v.velocidad * 0.7);
      mat.uniforms.uSat.value = a;
      mat.uniforms.uB.value = 0.5 + v.brillo * 0.5;
      mat.uniforms.uSatur.value = v.saturacion;
      sat.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
      puntoMat.uniforms.uK.value = v.kpx;
      puntoMat.uniforms.uDpr.value = ctx.dpr;
      puntoMat.uniforms.uB.value = 0.5 + v.brillo * 0.6;
    },
  };
}

/* ========================== ARCOS DE EJECUCIÓN ========================== */
// Tres arcos rubí que respiran en longitud mientras giran.
export function crearAnillosEjecucion() {
  const radios = [1.08, 1.4, 1.5];
  const obj = new THREE.Group();
  const mats = [];
  const mallas = radios.map((r, i) => {
    const m = shader(
      { uOp: 0, uLargo: 1, uC: RUBI, uP: CROMO },
      VS_UV,
      `uniform float uOp, uLargo; uniform vec3 uC, uP; varying vec2 vU;
       void main(){ float a = atan(vU.y - 0.5, vU.x - 0.5); float t = (a + 3.14159265) / 6.2831853;
         float m = smoothstep(0.0, 0.02, t) * (1.0 - smoothstep(uLargo - 0.06, uLargo, t)) * step(t, uLargo);
         float cab = smoothstep(uLargo - 0.12, uLargo, t);
         gl_FragColor = vec4(mix(uC * 1.5, uP * 1.3, cab), m * uOp * (0.5 + cab * 0.5)); }`,
      { side: THREE.DoubleSide, blending: THREE.AdditiveBlending },
    );
    mats.push(m);
    const mesh = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.011 - i * 0.002, 128, 1), m);
    obj.add(mesh);
    return mesh;
  });
  return {
    obj,
    update(v, ctx) {
      mallas.forEach((r, i) => {
        r.rotation.z += ctx.dt * (1.3 - i * 0.3) * (i % 2 ? -1 : 1) * (0.3 + v.ejecucion);
        r.visible = v.ejecucion > 0.01;
        mats[i].uniforms.uOp.value = v.ejecucion;
        mats[i].uniforms.uLargo.value = 0.16 + 0.12 * (0.5 + 0.5 * Math.sin(v.t * (0.9 + i * 0.35) + i * 2.0));
      });
    },
  };
}

/* ================================ ONDAS ================================ */
// Anillos de energía de frente a la cámara:
//   escuchando → viajan desde el anillo exterior HACIA el núcleo
//   hablando   → nacen en el núcleo y SALEN hacia el anillo
//   alerta     → resplandor carmesí con el doble latido
export function crearOndas() {
  const mat = shader(
    { uT: 0, uIn: 0, uOut: 0, uAl: 0, uLat: 0, uB: 1, uSat: 1, uCro: CROMO, uPer: PERLA, uRub: RUBI },
    VS_UV,
    /* glsl */ `
    uniform float uT, uIn, uOut, uAl, uLat, uB, uSat; uniform vec3 uCro, uPer, uRub; varying vec2 vU;
    ${GLSL_SAT}
    float anillos(float x, float fase){
      float d = abs(fract(x * 3.0 - fase + 0.5) - 0.5) / 3.0;
      return exp(-pow(d / 0.007, 2.0)) * 1.25 + exp(-pow(d / 0.04, 2.0)) * 0.3;
    }
    void main(){
      float r = length(vU - 0.5) * 3.2;
      vec3 col = vec3(0.0);
      float a = 0.0;
      if (uIn > 0.01) {
        float x = clamp((1.42 - r) / 1.2, 0.0, 1.0);
        float v = anillos(x, uT * 0.5 * 3.0);
        float ventana = smoothstep(0.0, 0.12, x) * (1.0 - smoothstep(0.86, 1.0, x)) * step(r, 1.42);
        float k = v * ventana * (0.35 + 0.65 * x) * uIn;
        col += mix(uCro, uPer, x) * k; a += k;
      }
      if (uOut > 0.01) {
        float x = clamp((r - 0.2) / 1.25, 0.0, 1.0);
        float v = anillos(x, uT * 0.42 * 3.0);
        float ventana = smoothstep(0.0, 0.08, x) * (1.0 - smoothstep(0.75, 1.0, x)) * step(0.2, r);
        float k = v * ventana * (1.0 - 0.7 * x) * uOut;
        col += mix(uPer, uRub, x) * k; a += k;
      }
      if (uAl > 0.01) {
        float g = exp(-r * r * 1.1) * (0.3 + 0.7 * uLat) * uAl * 0.7;
        for (int i = 0; i < 2; i++) {
          float t0 = i == 0 ? 0.05 : 0.28;
          float f = fract((uT - t0) / 1.1);
          float rr = 0.25 + f * 1.25;
          float an = exp(-pow((r - rr) / 0.012, 2.0)) + exp(-pow((r - rr) / 0.06, 2.0)) * 0.3;
          g += an * (1.0 - f) * (i == 0 ? 1.0 : 0.6) * uAl * step(r, 1.5);
        }
        col += uRub * 1.3 * g; a += g;
      }
      gl_FragColor = vec4(saturar(col, uSat) * uB, clamp(a, 0.0, 1.0));
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), mat);
  obj.renderOrder = 5;
  return {
    obj,
    update(v, ctx) {
      obj.quaternion.copy(ctx.camera.quaternion);
      const u = mat.uniforms;
      u.uT.value = v.t; u.uIn.value = v.ondaEntrada; u.uOut.value = v.ondaSalida;
      u.uAl.value = v.alerta; u.uLat.value = v.latido; u.uB.value = 0.55 + v.brillo * 0.45; u.uSat.value = v.saturacion;
      obj.visible = v.ondaEntrada + v.ondaSalida + v.alerta > 0.01;
    },
  };
}

/* ============================== DIRECCIONAL ============================== */
// Ejecutando: barrido de radar a velocidad constante y pulsos de datos por 6 radios.
export function crearDireccional() {
  const mat = shader(
    { uT: 0, uAng: 0, uF: 0, uB: 1, uSat: 1, uRub: RUBI, uCro: CROMO, uPer: PERLA },
    VS_UV,
    /* glsl */ `
    uniform float uT, uAng, uF, uB, uSat; uniform vec3 uRub, uCro, uPer; varying vec2 vU;
    ${GLSL_SAT}
    void main(){
      vec2 p = (vU - 0.5) * 3.2;
      float r = length(p);
      float a = atan(p.y, p.x);
      float d = mod(uAng - a, 6.2831853);
      float barrido = (exp(-d * 2.6) * 0.55 + exp(-pow(d / 0.02, 2.0)) * 0.9) * smoothstep(1.32, 1.1, r) * smoothstep(0.12, 0.25, r);
      float radios = 0.0;
      for (int k = 0; k < 6; k++) {
        float ak = float(k) * 1.0471976 + 0.2618;
        vec2 dir = vec2(cos(ak), sin(ak));
        float lateral = abs(p.x * dir.y - p.y * dir.x);
        float avance = dot(p, dir);
        if (avance < 0.2 || avance > 1.3) continue;
        float linea = exp(-pow(lateral / 0.005, 2.0)) * 0.22;
        float f = fract(uT * 0.9 - float(k) / 6.0);
        float pos = 0.2 + f * 1.1;
        float pulso = exp(-pow((avance - pos) / 0.07, 2.0)) * (exp(-pow(lateral / 0.016, 2.0)) + exp(-pow(lateral / 0.05, 2.0)) * 0.25) * (1.0 - f * 0.5);
        radios += linea + pulso * 2.4;
      }
      vec3 col = uRub * barrido + mix(uCro, uPer, 0.6) * radios;
      float al = (barrido + radios) * uF;
      gl_FragColor = vec4(saturar(col, uSat) * uB * uF, clamp(al, 0.0, 1.0));
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), mat);
  obj.renderOrder = 6;
  let ang = 0;
  return {
    obj,
    update(v, ctx) {
      obj.visible = v.direccion > 0.01;
      if (!obj.visible) return;
      obj.quaternion.copy(ctx.camera.quaternion);
      ang -= Math.min(ctx.dt, 0.05) * 2.2;
      const u = mat.uniforms;
      u.uT.value = v.t; u.uAng.value = ang; u.uF.value = v.direccion; u.uB.value = 0.6 + v.brillo * 0.5; u.uSat.value = v.saturacion;
    },
  };
}
