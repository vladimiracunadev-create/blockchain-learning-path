// CA16 · Envelope encryption: una DEK por objeto, envuelta por una KEK de un KMS simulado.
import { randomBytes } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { abrir, sellar, utf8 } from "./comun.mjs";

/** KMS de laboratorio: las KEK no salen del cierre. Un HSM real lo impone en hardware. */
export function crearKms() {
  const keks = new Map();
  let actual = 0;
  const rotar = () => {
    keks.set(++actual, { clave: randomBytes(32), activa: true });
    return actual;
  };
  rotar();
  const kek = (v) => {
    const k = keks.get(v);
    if (!k?.activa) throw new Error(`KEK v${v} no disponible`);
    return k.clave;
  };
  const aad = (v, contexto) => utf8(`dek|v${v}|${contexto}`);
  return {
    rotar,
    envolver: (dek, contexto) => ({ version: actual, sobre: sellar("aes-256-gcm", kek(actual), dek, aad(actual, contexto)) }),
    desenvolver: (w, contexto) => abrir(kek(w.version), w.sobre, aad(w.version, contexto)),
    retirar(version) {
      if (version === actual) throw new Error("no se retira la KEK activa");
      keks.get(version).activa = false;
    }
  };
}

export function cifrarObjeto(kms, id, datos) {
  const dek = randomBytes(32);
  const registro = { id, dek: kms.envolver(dek, id), sobre: sellar("aes-256-gcm", dek, datos, utf8(id)) };
  dek.fill(0); // mejor esfuerzo: JavaScript no garantiza el borrado en memoria
  return registro;
}
export const descifrarObjeto = (kms, r) => abrir(kms.desenvolver(r.dek, r.id), r.sobre, utf8(r.id));
/** Rotar la KEK solo re-envuelve la DEK: el cuerpo cifrado no cambia. */
export const reenvolver = (kms, r) => ({ ...r, dek: kms.envolver(kms.desenvolver(r.dek, r.id), r.id) });

if (ejecutadoDirectamente(import.meta.url)) {
  const kms = crearKms();
  let r = cifrarObjeto(kms, "doc-1", utf8("contenido sintético"));
  kms.rotar();
  r = reenvolver(kms, r);
  kms.retirar(1);
  console.log("KEK actual:", r.dek.version, "·", descifrarObjeto(kms, r).toString());
}
