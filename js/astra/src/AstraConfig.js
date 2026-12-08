/* =============================================================================
   AstraConfig.js — Parámetros del núcleo A.S.T.R.A
   -----------------------------------------------------------------------------
   Colores, estados y ritmos COPIADOS del proyecto original
   (desktop/src/estados.ts y desktop/src/orbe/Orbe.tsx).
   Si quieres ajustar algo del orbe, este es el único archivo que hay que tocar.
============================================================================= */
import * as THREE from "three";

/* Paleta original "Obsidian Crimson — Silver White" */
export const COLORES = {
  carmesi: new THREE.Color("#641B29"),
  rubi: new THREE.Color("#C52D45"),
  perla: new THREE.Color("#F0ECEB"),
  cromo: new THREE.Color("#C58F98"),
  titanio: new THREE.Color("#92969F"),
};

/* Estados visuales (mismos nombres internos que la app de escritorio) */
export const ESTADOS = ["standby", "listening", "thinking", "executing", "speaking", "alert", "offline"];

export const NOMBRE = {
  standby: "En espera",
  listening: "Escuchando",
  thinking: "Pensando",
  executing: "Ejecutando",
  speaking: "Hablando",
  alert: "Alerta",
  offline: "Sin conexión",
};

/* Parámetros que el orbe interpola al cambiar de estado (originales).
   velocidad: giro de anillos · brillo: intensidad del vidrio · flujo: pulsos en filamentos
   plasma: energía interna · turbulencia: ondulación · escaneo: barrido del anillo de marcas
   respiracion · saturacion (0 = gris) · ejecucion: arcos rubí · alerta: latido rubí
   reactivo: respuesta al audio · perla: núcleo blanco · ondaEntrada / ondaSalida
   pulso: palpitación al hablar · conexiones: red neuronal · direccion: barrido de radar */
export const PARAMS = {
  standby:   { velocidad: 0.15, brillo: 0.8,  flujo: 0.11, plasma: 0.42, turbulencia: 0.22, escaneo: 0.1, respiracion: 0.5,  saturacion: 1,    ejecucion: 0, alerta: 0, reactivo: 0, perla: 0.15, ondaEntrada: 0, ondaSalida: 0, pulso: 0, conexiones: 0,    direccion: 0 },
  listening: { velocidad: 0.3,  brillo: 0.95, flujo: 0.3,  plasma: 0.65, turbulencia: 0.3,  escaneo: 0.0, respiracion: 0.7,  saturacion: 1,    ejecucion: 0, alerta: 0, reactivo: 1, perla: 0.25, ondaEntrada: 1, ondaSalida: 0, pulso: 0, conexiones: 0,    direccion: 0 },
  thinking:  { velocidad: 1.55, brillo: 1.0,  flujo: 1.45, plasma: 1.0,  turbulencia: 1.0,  escaneo: 1.5, respiracion: 1.5,  saturacion: 1,    ejecucion: 0, alerta: 0, reactivo: 0, perla: 0.35, ondaEntrada: 0, ondaSalida: 0, pulso: 0, conexiones: 1,    direccion: 0 },
  speaking:  { velocidad: 0.45, brillo: 1.02, flujo: 0.5,  plasma: 0.8,  turbulencia: 0.45, escaneo: 0.0, respiracion: 0.9,  saturacion: 1,    ejecucion: 0, alerta: 0, reactivo: 1, perla: 0.7,  ondaEntrada: 0, ondaSalida: 1, pulso: 1, conexiones: 0,    direccion: 0 },
  executing: { velocidad: 0.85, brillo: 0.96, flujo: 0.7,  plasma: 0.75, turbulencia: 0.55, escaneo: 0.6, respiracion: 1.0,  saturacion: 1,    ejecucion: 1, alerta: 0, reactivo: 0, perla: 0.25, ondaEntrada: 0, ondaSalida: 0, pulso: 0, conexiones: 0.35, direccion: 1 },
  alert:     { velocidad: 0.5,  brillo: 1.1,  flujo: 0.45, plasma: 0.85, turbulencia: 0.4,  escaneo: 0.3, respiracion: 0.0,  saturacion: 1,    ejecucion: 0, alerta: 1, reactivo: 0, perla: 0.05, ondaEntrada: 0, ondaSalida: 0, pulso: 0, conexiones: 0,    direccion: 0 },
  offline:   { velocidad: 0.04, brillo: 0.34, flujo: 0.03, plasma: 0.1,  turbulencia: 0.06, escaneo: 0.0, respiracion: 0.22, saturacion: 0.06, ejecucion: 0, alerta: 0, reactivo: 0, perla: 0.0,  ondaEntrada: 0, ondaSalida: 0, pulso: 0, conexiones: 0,    direccion: 0 },
};

/* Constante de tiempo (segundos) de cada parámetro: menor = cambia más rápido. */
export const RITMO = {
  velocidad: 0.9, brillo: 0.35, flujo: 0.6, plasma: 0.45, turbulencia: 0.8, escaneo: 0.7,
  respiracion: 1.2, saturacion: 1.1, ejecucion: 0.4, alerta: 0.25, reactivo: 0.3, perla: 0.6,
  ondaEntrada: 0.45, ondaSalida: 0.45, pulso: 0.4, conexiones: 0.7, direccion: 0.45,
};

/* Bloom original (@react-three/postprocessing) */
export const BLOOM = { mipmapBlur: true, luminanceThreshold: 0.24, luminanceSmoothing: 0.35, intensity: 0.85, radius: 0.68 };

/* Calidad: dpr máximo y número de filamentos. El original usa 100 (50 con movimiento reducido). */
export const CALIDAD = {
  alta:  { dprMax: 1.75, filamentos: 100, polvo: 600 },
  media: { dprMax: 1.25, filamentos: 70,  polvo: 450 },
  baja:  { dprMax: 1.0,  filamentos: 50,  polvo: 300 },
};

/* Secuencia de la demostración: mismo orden y duración aproximada que el video
   "Animaciones ASTRA.mp4" (27.4 s en total). */
export const DEMO = [
  { estado: "standby",   segundos: 3 },
  { estado: "listening", segundos: 4 },
  { estado: "thinking",  segundos: 3 },
  { estado: "executing", segundos: 4 },
  { estado: "speaking",  segundos: 4 },
  { estado: "alert",     segundos: 5 },
  { estado: "offline",   segundos: 4.4 },
];
