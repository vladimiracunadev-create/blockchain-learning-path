// CA03 · AES-256-GCM: cifrado autenticado con datos asociados (AEAD).
import { randomBytes } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { abrir, sellar, utf8 } from "./comun.mjs";

export const cifrarGcm = (clave, claro, aad) => sellar("aes-256-gcm", clave, claro, aad);
export const descifrarGcm = abrir;

if (ejecutadoDirectamente(import.meta.url)) {
  const clave = randomBytes(32);
  const aad = utf8("doc=7;version=1");
  const sobre = cifrarGcm(clave, utf8("contrato sintético"), aad);
  console.log("Descifrado:", descifrarGcm(clave, sobre, aad).toString());
  sobre.cifrado[0] ^= 1;
  try { descifrarGcm(clave, sobre, aad); } catch { console.log("Texto alterado: rechazado"); }
}
