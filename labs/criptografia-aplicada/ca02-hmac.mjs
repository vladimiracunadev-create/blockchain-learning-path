// CA02 · HMAC y autenticación de mensajes.
import { createHmac, timingSafeEqual } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";

/** HMAC-SHA-256 del mensaje con la clave compartida. */
export const mac = (clave, mensaje) => createHmac("sha256", clave).update(mensaje).digest();

/** Verifica en tiempo constante. */
export function verificarMac(clave, mensaje, codigo) {
  const esperado = mac(clave, mensaje);
  return codigo.length === esperado.length && timingSafeEqual(esperado, codigo);
}

if (ejecutadoDirectamente(import.meta.url)) {
  const clave = Buffer.alloc(32, 7); // clave de juguete
  const codigo = mac(clave, "retiro=10;destino=A");
  console.log("Original:", verificarMac(clave, "retiro=10;destino=A", codigo));
  console.log("Alterado:", verificarMac(clave, "retiro=99;destino=A", codigo));
  console.log("HMAC autentica a quien comparte la clave; no da no repudio.");
}
