// CA08 · Comparación de firmas: Ed25519, ECDSA secp256k1 y Schnorr (BIP 340).
import { ed25519 } from "@noble/curves/ed25519.js";
import { schnorr, secp256k1 } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { utf8 } from "./comun.mjs";

export const ESQUEMAS = {
  ed25519: {
    claves: () => ed25519.keygen(),
    firmar: (m, sk) => ed25519.sign(m, sk),
    verificar: (f, m, pk) => ed25519.verify(f, m, pk)
  },
  // ECDSA firma una huella. La biblioteca aplica low-S contra la maleabilidad.
  ecdsa: {
    claves: () => secp256k1.keygen(),
    firmar: (m, sk) => secp256k1.sign(sha256(m), sk, { prehash: false }),
    verificar: (f, m, pk) => secp256k1.verify(f, sha256(m), pk, { prehash: false })
  },
  schnorr: {
    claves: () => schnorr.keygen(),
    firmar: (m, sk) => schnorr.sign(sha256(m), sk),
    verificar: (f, m, pk) => schnorr.verify(f, sha256(m), pk)
  }
};

export function comparar(mensaje) {
  return Object.entries(ESQUEMAS).map(([esquema, e]) => {
    const { secretKey, publicKey } = e.claves();
    const firma = e.firmar(utf8(mensaje), secretKey);
    return {
      esquema, bytesClavePublica: publicKey.length, bytesFirma: firma.length,
      original: e.verificar(firma, utf8(mensaje), publicKey),
      alterado: e.verificar(firma, utf8(`${mensaje}!`), publicKey)
    };
  });
}

if (ejecutadoDirectamente(import.meta.url)) console.table(comparar("autorizo la práctica"));
