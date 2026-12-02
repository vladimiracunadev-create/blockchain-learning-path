// CA14 · Comunicaciones seguras: X25519 + HKDF + firma de identidad.
// Modelo didáctico de ideas de TLS 1.3 (RFC 9846). NO sustituye a TLS.
import { hkdfSync } from "node:crypto";
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { hashConDominio, utf8 } from "./comun.mjs";

export const identidad = () => ed25519.keygen();

/**
 * Saludo con servidor autenticado.
 * `identidadEsperada` es la clave pública en la que el cliente ya confía;
 * `intermediario` permite simular que alguien cambia la clave efímera en tránsito.
 */
export function saludo({ servidor, identidadEsperada, intermediario }) {
  const cliente = x25519.keygen();
  const efimera = x25519.keygen();
  const firma = ed25519.sign(hashConDominio("curso/saludo/v1", cliente.publicKey, efimera.publicKey), servidor.secretKey);
  const recibida = intermediario ? intermediario(efimera.publicKey) : efimera.publicKey;
  // El cliente verifica la firma sobre LO QUE ÉL VIO.
  const vista = hashConDominio("curso/saludo/v1", cliente.publicKey, recibida);
  if (!ed25519.verify(firma, vista, identidadEsperada)) throw new Error("identidad no verificada");
  const derivar = (secreto, sentido) => Buffer.from(hkdfSync("sha256", secreto, vista, utf8(sentido), 32));
  const enCliente = x25519.getSharedSecret(cliente.secretKey, recibida);
  const enServidor = x25519.getSharedSecret(efimera.secretKey, cliente.publicKey);
  return {
    cliente: { envio: derivar(enCliente, "c->s"), recepcion: derivar(enCliente, "s->c") },
    servidor: { envio: derivar(enServidor, "s->c"), recepcion: derivar(enServidor, "c->s") }
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const servidor = identidad();
  const s = saludo({ servidor, identidadEsperada: servidor.publicKey });
  console.log("Claves de sesión coinciden:", s.cliente.envio.equals(s.servidor.recepcion));
  try {
    saludo({ servidor, identidadEsperada: servidor.publicKey, intermediario: () => x25519.keygen().publicKey });
  } catch (e) { console.log("Intermediario:", e.message); }
}
