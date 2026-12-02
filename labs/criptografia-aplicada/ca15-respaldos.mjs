// CA15 · Cifrado de respaldos y recuperación comprobada.
import { randomBytes, scryptSync } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { abrir, aHex, hashConDominio, sellar, utf8 } from "./comun.mjs";

const N = 2 ** 17;
const derivar = (frase, sal) => scryptSync(frase, sal, 32, { N, r: 8, p: 1, maxmem: 256 * N * 8 });
const cabecera = (version, sal) => utf8(`respaldo|${version}|scrypt|${N}|${aHex(sal)}`);
const huellaDe = (datos) => aHex(hashConDominio("curso/respaldo/v1", datos));

/** Respaldo autocontenido (sin la frase). La cabecera queda autenticada. */
export function respaldar(datos, frase) {
  const sal = randomBytes(16);
  return { version: 1, sal, sobre: sellar("aes-256-gcm", derivar(frase, sal), datos, cabecera(1, sal)), huella: huellaDe(datos) };
}

/** Restaura y comprueba la huella: un respaldo no probado no es un respaldo. */
export function restaurar(r, frase) {
  const datos = abrir(derivar(frase, r.sal), r.sobre, cabecera(r.version, r.sal));
  if (huellaDe(datos) !== r.huella) throw new Error("huella distinta");
  return datos;
}

if (ejecutadoDirectamente(import.meta.url)) {
  const r = respaldar(utf8("libro sintético"), "frase de ensayo");
  console.log(restaurar(r, "frase de ensayo").toString());
  try { restaurar(r, "frase equivocada"); } catch { console.log("Frase incorrecta: rechazada"); }
}
