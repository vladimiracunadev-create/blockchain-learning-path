// CA11 · Datos fuera de la cadena: cifrado, compromiso con sal y borrado criptográfico.
import { randomBytes } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { abrir, aHex, hashConDominio, sellar, utf8 } from "./comun.mjs";

/** Compromiso con sal: impide adivinar documentos de poca variedad. */
export const comprometer = (documento, sal) => aHex(hashConDominio("curso/documento/v1", sal, documento));

/** Separa datos cifrados, claves y registro público. */
export function crearAlmacen() {
  const datos = new Map(); // fuera de la cadena
  const claves = new Map(); // idealmente en un KMS
  const publico = new Map(); // lo que iría a la cadena
  return {
    publico,
    guardar(id, documento) {
      const clave = randomBytes(32);
      const sal = randomBytes(32);
      datos.set(id, { ...sellar("aes-256-gcm", clave, documento, utf8(id)), sal });
      claves.set(id, clave);
      publico.set(id, comprometer(documento, sal));
    },
    leer(id) {
      const clave = claves.get(id);
      if (!clave) throw new Error("clave destruida o inexistente");
      const registro = datos.get(id);
      const documento = abrir(clave, registro, utf8(id));
      if (comprometer(documento, registro.sal) !== publico.get(id)) throw new Error("compromiso no coincide");
      return documento;
    },
    // Borrado criptográfico: sin clave ni sal, queda un cifrado ilegible.
    destruirClave(id) {
      claves.get(id)?.fill(0);
      claves.delete(id);
      datos.get(id)?.sal.fill(0);
    },
    alterar(id) { datos.get(id).cifrado[0] ^= 1; }
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const a = crearAlmacen();
  a.guardar("doc-1", utf8("expediente sintético"));
  console.log(a.leer("doc-1").toString(), "· público:", a.publico.get("doc-1"));
  a.destruirClave("doc-1");
  try { a.leer("doc-1"); } catch (e) { console.log(e.message); }
}
