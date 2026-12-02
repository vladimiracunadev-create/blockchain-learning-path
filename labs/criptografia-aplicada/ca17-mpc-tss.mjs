// CA17 · Firma umbral 2 de 3 con el protocolo FROST (RFC 9591), en su variante compatible
// con BIP 340 (`schnorr_FROST` de @noble/curves). La suite exacta del RFC es `secp256k1_FROST`.
// Usa "trusted dealer": en producción se estudia DKG para no reunir nunca el secreto.
import { schnorr_FROST as frost } from "@noble/curves/secp256k1.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { utf8 } from "./comun.mjs";

export function repartir(min = 2, max = 3) {
  const reparto = frost.trustedDealer({ min, max });
  return { publico: reparto.public, partes: Object.values(reparto.secretShares) };
}

/** Dos rondas: compromisos de nonce y firmas parciales; el resultado es UNA firma. */
export function firmarEnGrupo(publico, firmantes, mensaje) {
  const m = utf8(mensaje);
  const rondas = firmantes.map((parte) => ({ parte, ...frost.commit(parte) }));
  const compromisos = rondas.map((r) => r.commitments);
  const parciales = Object.fromEntries(
    rondas.map((r) => [r.parte.identifier, frost.signShare(r.parte, publico, r.nonces, compromisos, m)])
  );
  return frost.aggregate(publico, compromisos, m, parciales);
}

export const verificarGrupo = (publico, firma, mensaje) => frost.verify(firma, utf8(mensaje), publico.commitments[0]);

if (ejecutadoDirectamente(import.meta.url)) {
  const { publico, partes } = repartir();
  const firma = firmarEnGrupo(publico, [partes[0], partes[2]], "retiro sintético 5");
  console.log("2 de 3 verifica:", verificarGrupo(publico, firma, "retiro sintético 5"));
  try {
    firmarEnGrupo(publico, [partes[0]], "retiro sintético 5");
    console.log("ERROR: una parte no debía bastar");
  } catch { console.log("1 de 3: no alcanza el umbral"); }
}
