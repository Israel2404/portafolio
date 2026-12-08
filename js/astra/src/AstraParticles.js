/* =============================================================================
   AstraParticles.js — Polvo, filamentos y giroscopio (originales de Orbe.tsx)
   Todas las partículas viven DENTRO del volumen de la esfera; las del fondo se
   ven más tenues y pequeñas (profundidad).
============================================================================= */
import * as THREE from "three";
import { COLORES } from "./AstraConfig.js";
import { GLSL_SAT } from "./shaders/glsl.js";
import { azar, shader } from "./shaders/helpers.js";

const { rubi: RUBI, perla: PERLA, cromo: CROMO } = COLORES;

/* ================================ POLVO ================================ */
// Motas que titilan y derivan dentro de la esfera.
export function crearPolvo(cantidad = 600) {
  const n = cantidad;
  const pos = new Float32Array(n * 3);
  const sem = new Float32Array(n);
  const az = azar(31);
  for (let i = 0; i < n; i++) {
    const u = az() * 2 - 1;
    const th = az() * Math.PI * 2;
    const r = 0.94 * Math.cbrt(az());
    pos.set([Math.sqrt(1 - u * u) * Math.cos(th) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(th) * r], i * 3);
    sem[i] = az();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aS", new THREE.BufferAttribute(sem, 1));
  const mat = shader(
    { uT: 0, uB: 1, uSat: 1, uK: 250, uDpr: 1, uV: 0.2, uC: CROMO, uP: PERLA },
    /* glsl */ `
    attribute float aS; uniform float uT, uK, uDpr, uV; varying float vA;
    void main(){
      float ang = uT * uV * (0.3 + aS * 0.4);
      float c = cos(ang), s = sin(ang);
      vec3 p = vec3(position.x * c - position.z * s, position.y + sin(uT * 0.3 + aS * 20.0) * 0.015, position.x * s + position.z * c);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float cz = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
      float frente = clamp((mv.z - cz) * 0.55 + 0.5, 0.0, 1.0);
      float tit = 0.5 + 0.5 * sin(uT * (1.0 + aS * 2.5) + aS * 40.0);
      vA = (0.15 + tit * 0.55) * mix(0.25, 1.0, frente);
      gl_PointSize = (0.9 + aS * 1.4) * uK / 250.0 * uDpr * mix(0.75, 1.2, frente);
      gl_Position = projectionMatrix * mv;
    }`,
    /* glsl */ `
    uniform float uB, uSat; uniform vec3 uC, uP; varying float vA;
    ${GLSL_SAT}
    void main(){
      float d = 1.0 - smoothstep(0.1, 0.5, length(gl_PointCoord - 0.5));
      gl_FragColor = vec4(saturar(mix(uC, uP, vA), uSat) * uB, d * vA * 0.6);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Points(geo, mat);
  return {
    obj,
    update(v, ctx) {
      const u = mat.uniforms;
      u.uT.value = v.t; u.uB.value = v.brillo; u.uSat.value = v.saturacion;
      u.uK.value = v.kpx; u.uDpr.value = ctx.dpr; u.uV.value = v.velocidad;
    },
  };
}

/* ============================== FILAMENTOS ============================== */
// Trazos generados con un campo de flujo; ondulan, llevan pulsos de luz de la
// cabeza a la cola y se atenúan al fondo de la esfera.
export function crearFilamentos(cantidad = 100) {
  const pasos = 240;
  const pos = [];
  const tt = [];
  const sem = [];
  const az = azar(7);
  const campo = (p, k) =>
    new THREE.Vector3(
      Math.sin(p.y * 2.6 + k) + Math.cos(p.z * 1.9 - k * 0.7),
      Math.sin(p.z * 2.2 + k * 1.3) + Math.cos(p.x * 2.4 + k),
      Math.sin(p.x * 2.8 - k * 0.5) + Math.cos(p.y * 1.7 + k * 1.1),
    ).normalize();
  for (let i = 0; i < cantidad; i++) {
    const u = az() * 2 - 1;
    const th = az() * Math.PI * 2;
    const r0 = 0.22 + az() * 0.58;
    const p = new THREE.Vector3(Math.sqrt(1 - u * u) * Math.cos(th), u, Math.sqrt(1 - u * u) * Math.sin(th)).multiplyScalar(r0);
    const k = az() * 6;
    const sd = az();
    for (let j = 0; j < pasos; j++) {
      p.addScaledVector(campo(p, k), 0.008);
      const l = p.length();
      if (l > 0.88) p.multiplyScalar(0.88 / l);
      pos.push(p.x, p.y, p.z);
      tt.push(j / pasos);
      sem.push(sd);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aT", new THREE.Float32BufferAttribute(tt, 1));
  geo.setAttribute("aS", new THREE.Float32BufferAttribute(sem, 1));

  const mat = shader(
    { uT: 0, uFase: 0, uTurb: 0.3, uNiv: 0, uMed: 0, uAgu: 0, uB: 1, uSat: 1, uK: 250, uDpr: 1, uOnda: 1, uP: PERLA, uC: CROMO, uR: RUBI },
    /* glsl */ `
    attribute float aT; attribute float aS;
    uniform float uT, uFase, uTurb, uNiv, uMed, uAgu, uK, uDpr, uOnda;
    varying float vA; varying float vCab;
    void main(){
      float pulso = fract(aT * 1.2 - uFase - aS * 3.0);
      float cab = smoothstep(0.0, 0.05, pulso) * (1.0 - smoothstep(0.05, 0.45, pulso));
      float borde = smoothstep(0.0, 0.07, aT) * (1.0 - smoothstep(0.88, 1.0, aT));
      vec3 p = position;
      float w = 0.012 + uTurb * 0.03;
      p += w * vec3(sin(p.y * 5.0 + uT * 0.9 + aS * 6.3), sin(p.z * 5.0 + uT * 0.75 + aS * 4.1), sin(p.x * 5.0 + uT * 1.05 + aS * 5.2));
      p *= 1.0 + uNiv * 0.045 * sin(aT * 22.0 - uT * 9.0 + aS * 6.0);
      float rr = length(position);
      float ondaR = clamp(uOnda, 0.0, 1.0) * 1.1;
      float fl = exp(-pow((rr - ondaR) / 0.08, 2.0)) * (1.0 - smoothstep(0.8, 1.1, uOnda));
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float cz = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
      float frente = clamp((mv.z - cz) * 0.6 + 0.5, 0.0, 1.0);
      vCab = cab;
      vA = (0.14 + cab * (0.9 + uMed * 0.6) + fl * 0.7) * borde * mix(0.3, 1.0, frente);
      gl_PointSize = (1.1 + cab * 1.9 + uAgu * 1.2 + fl * 1.5) * uK / 250.0 * uDpr * mix(0.7, 1.15, frente);
      gl_Position = projectionMatrix * mv;
    }`,
    /* glsl */ `
    uniform float uB, uSat; uniform vec3 uP, uC, uR; varying float vA; varying float vCab;
    ${GLSL_SAT}
    void main(){
      float d = 1.0 - smoothstep(0.12, 0.5, length(gl_PointCoord - 0.5));
      vec3 col = mix(mix(uR, uC, 0.6), uP, clamp(vCab * 1.3, 0.0, 1.0));
      gl_FragColor = vec4(saturar(col, uSat) * uB, d * vA * uB);
    }`,
    { blending: THREE.AdditiveBlending },
  );
  const obj = new THREE.Points(geo, mat);
  let fase = 0;
  return {
    obj,
    update(v, ctx) {
      const u = mat.uniforms;
      fase += Math.min(ctx.dt, 0.05) * v.flujo; // acumula: sin saltos al cambiar de estado
      u.uT.value = v.t; u.uFase.value = fase; u.uTurb.value = v.turbulencia;
      u.uNiv.value = v.nivel; u.uMed.value = v.medios; u.uAgu.value = v.agudos;
      u.uB.value = v.brillo; u.uSat.value = v.saturacion; u.uK.value = v.kpx; u.uDpr.value = ctx.dpr; u.uOnda.value = v.onda;
      obj.rotation.y += ctx.dt * v.velocidad * 0.22;
      obj.rotation.x = Math.sin(v.t * 0.17) * 0.18;
    },
  };
}

/* =============================== GIROSCOPIO =============================== */
// Tres anillos casi invisibles; sobre cada uno corre una estela de luz.
export function crearGiroscopio() {
  const N = 90;
  const p = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    p.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
  }
  const lineaGeo = new THREE.BufferGeometry().setFromPoints(p);
  const pos = new Float32Array(N * 3);
  const ang = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    pos.set([Math.cos(a), Math.sin(a), 0], i * 3);
    ang[i] = a;
  }
  const estelaGeo = new THREE.BufferGeometry();
  estelaGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  estelaGeo.setAttribute("aAng", new THREE.BufferAttribute(ang, 1));
  const linea = new THREE.LineBasicMaterial({ color: CROMO.clone(), transparent: true, opacity: 0.1, depthWrite: false });
  const ejes = [[0.2, 0.4, 0], [1.2, -0.3, 0.5], [-0.6, 1.1, 1.3]];
  const mats = ejes.map(() =>
    shader(
      { uCab: 0, uSentido: 1, uLargo: 1.6, uB: 1, uSat: 1, uK: 250, uDpr: 1, uP: PERLA, uC: CROMO },
      /* glsl */ `
      attribute float aAng; uniform float uCab, uSentido, uLargo, uK, uDpr; varying float vA;
      void main(){
        float d = mod((uCab - aAng) * uSentido, 6.2831853);
        vA = exp(-d * (4.0 / uLargo)) * step(d, uLargo * 1.6);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (0.8 + vA * 2.6) * uK / 250.0 * uDpr;
        gl_Position = projectionMatrix * mv;
      }`,
      /* glsl */ `
      uniform float uB, uSat; uniform vec3 uP, uC; varying float vA;
      ${GLSL_SAT}
      void main(){
        float d = 1.0 - smoothstep(0.1, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(saturar(mix(uC, uP, vA), uSat) * uB, d * vA);
      }`,
      { blending: THREE.AdditiveBlending },
    ),
  );
  const obj = new THREE.Group();
  const grupos = ejes.map((e, i) => {
    const g = new THREE.Group();
    g.rotation.set(e[0], e[1], e[2]);
    g.scale.setScalar(0.74 + i * 0.05);
    g.add(new THREE.LineLoop(lineaGeo, linea));
    g.add(new THREE.Points(estelaGeo, mats[i]));
    obj.add(g);
    return g;
  });
  const cab = [0, 2.1, 4.2];
  return {
    obj,
    update(v, ctx) {
      linea.opacity = 0.06 + v.flujo * 0.06;
      grupos.forEach((g, i) => {
        const sentido = i % 2 ? -1 : 1;
        g.rotation.y += ctx.dt * v.velocidad * (0.14 + i * 0.06) * sentido;
        cab[i] += ctx.dt * (0.35 + v.flujo * 1.5 + v.nivel * 0.8) * sentido;
        const u = mats[i].uniforms;
        u.uCab.value = cab[i]; u.uSentido.value = sentido; u.uLargo.value = 0.9 + v.flujo * 1.2;
        u.uB.value = v.brillo; u.uSat.value = v.saturacion; u.uK.value = v.kpx; u.uDpr.value = ctx.dpr;
      });
    },
  };
}
