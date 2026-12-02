// CA20 · Evidencia forense verificable: cadena de hashes y sello firmado.
import { ed25519 } from "@noble/curves/ed25519.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { aHex, hashConDominio } from "./comun.mjs";

const CERO = "0".repeat(64);
const hashEntrada = (e) => aHex(hashConDominio("curso/bitacora/v1", String(e.indice), e.anterior, e.hecho, e.fuente, e.instante));

export function anexar(bitacora, { hecho, fuente, instante }) {
  const entrada = { indice: bitacora.length, anterior: bitacora.at(-1)?.hash ?? CERO, hecho, fuente, instante };
  return [...bitacora, { ...entrada, hash: hashEntrada(entrada) }];
}

/** El sello firma la cabeza Y la longitud: así se detecta un recorte del final. */
const mensajeSello = (b) => hashConDominio("curso/sello/v1", String(b.length), b.at(-1)?.hash ?? CERO);
export const sellarBitacora = (bitacora, secretKey) => ed25519.sign(mensajeSello(bitacora), secretKey);

export function verificar(bitacora, sello, publicKey) {
  let anterior = CERO;
  for (const [i, e] of bitacora.entries()) {
    if (e.indice !== i || e.anterior !== anterior || e.hash !== hashEntrada(e)) return `alterada en la entrada ${i}`;
    anterior = e.hash;
  }
  return ed25519.verify(sello, mensajeSello(bitacora), publicKey) ? "íntegra" : "sello no corresponde";
}

if (ejecutadoDirectamente(import.meta.url)) {
  const par = ed25519.keygen();
  let b = anexar([], { hecho: "retiro observado", fuente: "nodo de laboratorio", instante: "2026-01-01T00:00:00Z" });
  b = anexar(b, { hecho: "alerta creada", fuente: "monitor", instante: "2026-01-01T00:01:00Z" });
  const sello = sellarBitacora(b, par.secretKey);
  console.log(verificar(b, sello, par.publicKey), "·", verificar(b.slice(0, 1), sello, par.publicKey));
}
