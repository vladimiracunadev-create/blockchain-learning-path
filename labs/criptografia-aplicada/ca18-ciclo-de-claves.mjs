// CA18 · Ciclo de vida de claves (estados de NIST SP 800-57) y separación de usos.
import { ejecutadoDirectamente } from "../run-directo.mjs";

export const TRANSICIONES = {
  preactiva: ["activa", "destruida"],
  activa: ["suspendida", "desactivada", "comprometida"],
  suspendida: ["activa", "desactivada", "comprometida"],
  desactivada: ["destruida", "comprometida"],
  comprometida: ["destruida"],
  destruida: []
};

export function crearClave(id, uso) {
  if (!["firma", "cifrado", "envoltura"].includes(uso)) throw new Error("uso no admitido");
  return { id, uso, estado: "preactiva", historial: [] };
}

export function transicionar(clave, destino, motivo) {
  if (!TRANSICIONES[clave.estado].includes(destino)) throw new Error(`transición inválida: ${clave.estado} → ${destino}`);
  if (!motivo) throw new Error("toda transición exige motivo");
  return { ...clave, estado: destino, historial: [...clave.historial, { de: clave.estado, a: destino, motivo }] };
}

/**
 * "proteger" (firmar o cifrar algo nuevo) solo con clave activa; "procesar"
 * (verificar o descifrar lo antiguo) también si está desactivada.
 */
export function permitido(clave, uso, operacion) {
  if (clave.uso !== uso) return false;
  if (operacion === "proteger") return clave.estado === "activa";
  if (operacion === "procesar") return ["activa", "desactivada"].includes(clave.estado);
  return false;
}

if (ejecutadoDirectamente(import.meta.url)) {
  let k = transicionar(crearClave("k1", "firma"), "activa", "ceremonia");
  console.log("firma:", permitido(k, "firma", "proteger"), "· cifrado:", permitido(k, "cifrado", "proteger"));
  k = transicionar(k, "desactivada", "rotación anual");
  console.log("firmar:", permitido(k, "firma", "proteger"), "· verificar:", permitido(k, "firma", "procesar"));
}
