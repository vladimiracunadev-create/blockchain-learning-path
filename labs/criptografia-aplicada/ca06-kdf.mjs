// CA06 · Contraseñas: Argon2id, scrypt y PBKDF2. HKDF para claves ya fuertes.
import { hkdfSync, pbkdf2Sync, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { argon2id } from "@noble/hashes/argon2.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";

// Parámetros publicados por OWASP Password Storage Cheat Sheet (consulta 2026-12-02).
export const PARAMETROS = {
  argon2id: { m: 19456, t: 2, p: 1 }, // m en KiB
  scrypt: { N: 2 ** 17, r: 8, p: 1 },
  pbkdf2: { iteraciones: 600_000, hash: "sha256" }
};

const derivadores = {
  argon2id: (c, sal, p) => Buffer.from(argon2id(c, sal, { ...p, dkLen: 32 })),
  // scrypt usa 128·N·r bytes; maxmem concede margen.
  scrypt: (c, sal, p) => scryptSync(c, sal, 32, { N: p.N, r: p.r, p: p.p, maxmem: 256 * p.N * p.r }),
  pbkdf2: (c, sal, p) => pbkdf2Sync(c, sal, p.iteraciones, 32, p.hash)
};

/** Registro verificable: algoritmo, parámetros, sal única y derivado. */
export function registrar(contrasena, algoritmo = "argon2id") {
  if (!derivadores[algoritmo]) throw new Error("algoritmo no admitido");
  const sal = randomBytes(16);
  const parametros = PARAMETROS[algoritmo];
  return { algoritmo, parametros, sal, derivado: derivadores[algoritmo](contrasena, sal, parametros) };
}

export const comprobar = (contrasena, r) => timingSafeEqual(derivadores[r.algoritmo](contrasena, r.sal, r.parametros), r.derivado);

/** HKDF (RFC 5869) separa claves a partir de un secreto fuerte. No sirve para contraseñas. */
export const subclave = (maestra, contexto, sal = Buffer.alloc(0)) => Buffer.from(hkdfSync("sha256", maestra, sal, contexto, 32));

if (ejecutadoDirectamente(import.meta.url)) {
  for (const algoritmo of Object.keys(PARAMETROS)) {
    const inicio = performance.now();
    const r = registrar("frase de ejemplo, no usar", algoritmo);
    console.log(algoritmo, `${Math.round(performance.now() - inicio)} ms`, comprobar("frase de ejemplo, no usar", r), comprobar("otra", r));
  }
}
