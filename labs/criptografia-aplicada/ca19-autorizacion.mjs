// CA19 · Autorización institucional: firmas, roles distintos, límites, demora y replay.
import { ed25519 } from "@noble/curves/ed25519.js";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { hashConDominio } from "./comun.mjs";

/** Representación canónica: cambiar cualquier campo cambia la huella. */
export const huellaOrden = (o) =>
  hashConDominio("curso/orden/v1", o.id, o.destino, String(o.monto), o.activo, o.red, String(o.creada), String(o.vence));

export const persona = (nombre, rol) => ({ nombre, rol, ...ed25519.keygen() });
export const aprobar = (p, orden) => ({ persona: p.nombre, firma: ed25519.sign(huellaOrden(orden), p.secretKey) });

export function crearPolitica({ aprobadores, destinos, limite, umbralDemora, demora }) {
  const ejecutadas = new Set();
  return function evaluar(orden, solicitante, aprobaciones, ahora) {
    if (ejecutadas.has(orden.id)) return "repetida";
    if (!destinos.includes(orden.destino)) return "destino no permitido";
    if (orden.monto <= 0 || orden.monto > limite) return "monto fuera de límite";
    if (ahora > orden.vence) return "vencida";
    const validas = new Map();
    for (const a of aprobaciones) {
      const p = aprobadores.find((x) => x.nombre === a.persona);
      // Segregación: el solicitante no aprueba su propia orden.
      if (p && p.nombre !== solicitante && ed25519.verify(a.firma, huellaOrden(orden), p.publicKey)) validas.set(p.nombre, p.rol);
    }
    if (validas.size < 2 || new Set(validas.values()).size < 2) return "faltan aprobaciones de roles distintos";
    if (orden.monto >= umbralDemora && ahora < orden.creada + demora) return "en demora";
    ejecutadas.add(orden.id);
    return "autorizada";
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const ana = persona("ana", "operaciones");
  const beto = persona("beto", "riesgo");
  const evaluar = crearPolitica({ aprobadores: [ana, beto], destinos: ["frio-1"], limite: 100, umbralDemora: 50, demora: 3600 });
  const orden = { id: "o-1", destino: "frio-1", monto: 10, activo: "TEST", red: "lab", creada: 0, vence: 9999 };
  console.log(evaluar(orden, "carla", [aprobar(ana, orden), aprobar(beto, orden)], 10));
}
