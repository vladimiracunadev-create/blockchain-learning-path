// CA01 · Comparación de hashes: SHA-256, SHA-512, SHA3-256 y Keccak-256.
import { createHash } from "node:crypto";
import { keccak_256 } from "@noble/hashes/sha3.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { aHex, utf8 } from "./comun.mjs";

/** Calcula las cuatro huellas del mismo mensaje. */
export function huellas(mensaje) {
  const bytes = utf8(mensaje);
  const de = (algoritmo) => createHash(algoritmo).update(bytes).digest("hex");
  return {
    sha256: de("sha256"),
    sha512: de("sha512"),
    sha3_256: de("sha3-256"),
    // Keccak-256 (Ethereum) NO es SHA3-256: cambia el relleno y el resultado.
    keccak256: aHex(keccak_256(bytes))
  };
}

/** Cuenta los bits que difieren entre dos huellas (efecto avalancha). */
export function bitsDistintos(a, b) {
  if (a.length !== b.length) throw new Error("las huellas deben tener la misma longitud");
  let x = BigInt(`0x${a}`) ^ BigInt(`0x${b}`);
  let total = 0;
  while (x) { total += Number(x & 1n); x >>= 1n; }
  return total;
}

if (ejecutadoDirectamente(import.meta.url)) {
  console.table(huellas("abc"));
  console.log("Bits distintos:", bitsDistintos(huellas("abc").sha256, huellas("abd").sha256), "de 256");
}
