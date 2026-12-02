// Utilidades compartidas por las prácticas CA01–CA20.
// Solo datos sintéticos: ninguna clave de aquí protege nada real.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/** Convierte texto UTF-8 en bytes. */
export const utf8 = (texto) => Buffer.from(texto, "utf8");
/** Convierte hexadecimal (se ignoran espacios) en bytes. */
export const deHex = (h) => Buffer.from(h.replace(/\s+/g, ""), "hex");
/** Representa bytes en hexadecimal. Es codificación, no cifrado. */
export const aHex = (bytes) => Buffer.from(bytes).toString("hex");

/**
 * SHA-256 con separación de dominios y longitudes explícitas: ("ab","c") y
 * ("a","bc") no pueden producir la misma huella.
 * @param {string} dominio etiqueta del uso, p. ej. "curso/documento/v1"
 * @returns {Buffer} 32 bytes
 */
export function hashConDominio(dominio, ...partes) {
  const h = createHash("sha256");
  for (const parte of [dominio, ...partes]) {
    const bytes = Buffer.from(parte);
    const longitud = Buffer.alloc(4);
    longitud.writeUInt32BE(bytes.length);
    h.update(longitud).update(bytes);
  }
  return h.digest();
}

/** Algoritmos AEAD admitidos y tamaño de clave en bytes. */
const AEAD = { "aes-256-gcm": 32, "chacha20-poly1305": 32 };

/**
 * AEAD con nonce explícito (para vectores de prueba). Reutilizar (clave, nonce)
 * rompe la seguridad: fuera de las pruebas use `sellar`.
 */
export function cifrarConNonce(algoritmo, clave, nonce, claro, aad = Buffer.alloc(0)) {
  if (clave.length !== AEAD[algoritmo]) throw new Error("algoritmo o longitud de clave incorrectos");
  if (nonce.length !== 12) throw new Error("el nonce debe medir 12 bytes");
  const c = createCipheriv(algoritmo, clave, nonce, { authTagLength: 16 });
  c.setAAD(aad, { plaintextLength: claro.length });
  const cifrado = Buffer.concat([c.update(claro), c.final()]);
  return { cifrado, etiqueta: c.getAuthTag() };
}

/**
 * Cifra con un nonce aleatorio nuevo.
 * @param {string} algoritmo "aes-256-gcm" o "chacha20-poly1305"
 * @param {Buffer} clave 32 bytes secretos
 * @param {Buffer} claro mensaje
 * @param {Buffer} [aad] datos autenticados pero NO cifrados
 */
export function sellar(algoritmo, clave, claro, aad) {
  const nonce = randomBytes(12);
  return { algoritmo, nonce, ...cifrarConNonce(algoritmo, clave, nonce, claro, aad) };
}

/** Verifica la etiqueta y descifra; lanza si algo fue alterado. */
export function abrir(clave, sobre, aad = Buffer.alloc(0)) {
  // Aceptar etiquetas truncadas facilita la falsificación.
  if (sobre.etiqueta.length !== 16) throw new Error("etiqueta de longitud inválida");
  if (!AEAD[sobre.algoritmo]) throw new Error("algoritmo no admitido");
  const d = createDecipheriv(sobre.algoritmo, clave, sobre.nonce, { authTagLength: 16 });
  d.setAAD(aad, { plaintextLength: sobre.cifrado.length });
  d.setAuthTag(sobre.etiqueta);
  return Buffer.concat([d.update(sobre.cifrado), d.final()]);
}
