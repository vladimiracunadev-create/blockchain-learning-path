// CA07 · Aleatoriedad: CSPRNG frente a generadores predecibles; presupuesto de nonces.
import { randomBytes, randomInt } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";

/** Generador congruencial lineal. SOLO para demostrar que es predecible. */
export function generadorDebil(semilla) {
  let estado = semilla >>> 0;
  return () => (estado = (Math.imul(estado, 1664525) + 1013904223) >>> 0);
}
/** Quien observa una salida calcula todas las siguientes. */
export const predecir = (salida) => generadorDebil(salida)();

export const claveSegura = () => randomBytes(32);
export const enteroSinSesgo = (max) => randomInt(max); // evita el sesgo de `bytes % max`

/** Cota del cumpleaños para n nonces aleatorios: p ≈ n² / 2^(bits+1). */
export const probabilidadColision = (n, bits = 96) => Number(BigInt(n) ** 2n) / 2 ** (bits + 1);

/** Nonces por contador: sin repetición mientras se persista el estado. */
export function contadorDeNonces(prefijo, inicio = 0n) {
  if (prefijo.length !== 4) throw new Error("el prefijo debe medir 4 bytes");
  let n = inicio;
  return () => {
    if (n >= 2n ** 64n) throw new Error("contador agotado: rotar la clave");
    const nonce = Buffer.alloc(12);
    prefijo.copy(nonce);
    nonce.writeBigUInt64BE(n++, 4);
    return nonce;
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const g = generadorDebil(2026);
  const primera = g();
  console.log("Predicción acertada:", predecir(primera) === g());
  console.log("p(colisión) con 2^32 nonces:", probabilidadColision(2 ** 32));
}
