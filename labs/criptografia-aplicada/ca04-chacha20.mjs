// CA04 · ChaCha20-Poly1305 (RFC 8439): la alternativa AEAD a AES-GCM.
import { randomBytes } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { abrir, cifrarConNonce, sellar, utf8 } from "./comun.mjs";

export const cifrarChaCha = (clave, claro, aad) => sellar("chacha20-poly1305", clave, claro, aad);
export const descifrarChaCha = abrir;

/**
 * Con la misma clave y nonce, el XOR de dos cifrados es el XOR de los dos textos
 * claros: el atacante no necesita la clave.
 */
export function fugaPorNonceRepetido(clave, nonce, claroA, claroB) {
  const a = cifrarConNonce("chacha20-poly1305", clave, nonce, claroA).cifrado;
  const b = cifrarConNonce("chacha20-poly1305", clave, nonce, claroB).cifrado;
  return Buffer.from(a.map((byte, i) => byte ^ b[i]));
}

if (ejecutadoDirectamente(import.meta.url)) {
  const clave = randomBytes(32);
  console.log(descifrarChaCha(clave, cifrarChaCha(clave, utf8("hola"))).toString());
  console.log("XOR filtrado:", fugaPorNonceRepetido(clave, Buffer.alloc(12), utf8("saldo=100"), utf8("saldo=999")));
}
