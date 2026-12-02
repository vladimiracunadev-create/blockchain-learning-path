// CA13 · Poscuántica: ML-KEM (FIPS 203), ML-DSA (FIPS 204), SLH-DSA (FIPS 205).
import { createHash, hkdfSync } from "node:crypto";
import { x25519 } from "@noble/curves/ed25519.js";
import { ml_dsa65 } from "@noble/post-quantum/ml-dsa.js";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { slh_dsa_sha2_128f } from "@noble/post-quantum/slh-dsa.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { utf8 } from "./comun.mjs";

/** Encapsula y desencapsula un secreto con ML-KEM-768. */
export function kem() {
  const par = ml_kem768.keygen();
  const { cipherText, sharedSecret } = ml_kem768.encapsulate(par.publicKey);
  return { par, cipherText, emisor: Buffer.from(sharedSecret), receptor: Buffer.from(ml_kem768.decapsulate(cipherText, par.secretKey)) };
}

/** Híbrido didáctico: combina el secreto clásico y el poscuántico con HKDF. */
export function secretoHibrido(clasico, poscuantico, transcripcion) {
  const sal = createHash("sha256").update(transcripcion).digest();
  return Buffer.from(hkdfSync("sha256", Buffer.concat([clasico, poscuantico]), sal, utf8("curso/hibrido/v1"), 32));
}

export function intercambioHibrido() {
  const a = x25519.keygen();
  const b = x25519.keygen();
  const k = kem();
  const transcripcion = Buffer.concat([a.publicKey, b.publicKey, k.cipherText]);
  return {
    alicia: secretoHibrido(x25519.getSharedSecret(a.secretKey, b.publicKey), k.emisor, transcripcion),
    benito: secretoHibrido(x25519.getSharedSecret(b.secretKey, a.publicKey), k.receptor, transcripcion)
  };
}

export const FIRMAS_PQ = { "ML-DSA-65": ml_dsa65, "SLH-DSA-SHA2-128f": slh_dsa_sha2_128f };

export function medirFirma(nombre, mensaje) {
  const esquema = FIRMAS_PQ[nombre];
  const par = esquema.keygen();
  const firma = esquema.sign(utf8(mensaje), par.secretKey);
  return {
    nombre, clavePublica: par.publicKey.length, firma: firma.length,
    original: esquema.verify(firma, utf8(mensaje), par.publicKey),
    alterado: esquema.verify(firma, utf8(`${mensaje}!`), par.publicKey)
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const h = intercambioHibrido();
  console.log("Secreto híbrido coincide:", h.alicia.equals(h.benito));
  console.table(Object.keys(FIRMAS_PQ).map((n) => medirFirma(n, "evidencia")));
  console.log("Ni Bitcoin ni Ethereum verifican estas firmas de forma nativa.");
}
