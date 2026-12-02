// CA10 · Revisión guiada por OWASP SCSVS: la evidencia manda sobre la casilla marcada.
import { ejecutadoDirectamente } from "../run-directo.mjs";

/** Grupos de control S1–S11 de SCSVS (proyecto OWASP en incubación). */
export const GRUPOS = ["ARCH", "CODE", "GOV", "AUTH", "COMM", "CRYPTO", "ORACLE", "BLOCK", "BRIDGE", "DEFI", "COMP"];

/** Evalúa controles. Sin evidencia reproducible, un "cumple" no cuenta. */
export function evaluar(filas) {
  const problemas = [];
  for (const f of filas) {
    const id = `${f.grupo}:${f.control}`;
    if (!GRUPOS.includes(f.grupo)) problemas.push(`${id}: grupo desconocido`);
    if (f.estado === "cumple" && !f.evidencia) problemas.push(`${id}: cumple sin evidencia`);
    if (f.estado === "no-aplica" && !f.motivo) problemas.push(`${id}: no aplica sin motivo`);
    if (f.estado === "incumple" && !f.severidad) problemas.push(`${id}: incumple sin severidad`);
  }
  const abiertos = filas.filter((f) => f.estado === "incumple");
  return {
    problemas,
    abiertos: abiertos.length,
    sinCobertura: GRUPOS.filter((g) => !filas.some((f) => f.grupo === g)),
    liberable: problemas.length === 0 && !abiertos.some((f) => ["alta", "crítica"].includes(f.severidad))
  };
}

export const EJEMPLO = [
  { grupo: "AUTH", control: "solo el emisor registra", estado: "cumple", evidencia: "test_RechazaEmisorNoAutorizado" },
  { grupo: "CRYPTO", control: "firma ligada a cadena y contrato", estado: "cumple", evidencia: "test_RechazaOtroContrato" },
  { grupo: "BRIDGE", control: "validación de mensajes", estado: "no-aplica", motivo: "el contrato no recibe mensajes entre cadenas" },
  { grupo: "GOV", control: "cambio de administrador con demora", estado: "incumple", severidad: "media" }
];

if (ejecutadoDirectamente(import.meta.url)) console.log(evaluar(EJEMPLO));
