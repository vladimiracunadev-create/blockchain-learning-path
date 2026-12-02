// Proyecto integrador · Protección documental con blockchain (datos sintéticos, sin red).
//
// Flujo: cifrar (AES-256-GCM con DEK propia) → envolver la DEK (KEK de un KMS simulado)
// → guardar fuera de la cadena → registrar SOLO el compromiso con sal → autorizar la
// lectura → auditar → rotar la KEK → respaldar y restaurar.
//
// El registro en memoria reproduce las reglas de src/DocumentRegistry.sol; el contrato
// se prueba aparte con Foundry.
import { randomBytes } from "node:crypto";
import { ed25519 } from "@noble/curves/ed25519.js";
import { ejecutadoDirectamente } from "../../labs/run-directo.mjs";
import { abrirPara, cifrarPara } from "../../labs/criptografia-aplicada/ca05-hpke.mjs";
import { comprometer } from "../../labs/criptografia-aplicada/ca11-datos-offchain.mjs";
import { respaldar, restaurar } from "../../labs/criptografia-aplicada/ca15-respaldos.mjs";
import { crearKms } from "../../labs/criptografia-aplicada/ca16-sobre-de-claves.mjs";
import { anexar, sellarBitacora, verificar } from "../../labs/criptografia-aplicada/ca20-evidencia.mjs";
import { abrir, sellar, utf8 } from "../../labs/criptografia-aplicada/comun.mjs";

/** Registro "on-chain" simulado: solo compromisos, historial que solo crece. */
export function crearRegistro() {
  const versiones = new Map();
  return {
    registrar(id, compromiso) {
      const lista = versiones.get(id) ?? [];
      versiones.set(id, [...lista, Object.freeze({ compromiso })]);
      return lista.length;
    },
    consultar: (id, version) => versiones.get(id)?.[version]?.compromiso
  };
}

const contexto = (id, version) => `${id}|v${version}`;

export function crearBoveda({ reloj = () => new Date().toISOString() } = {}) {
  const kms = crearKms();
  const registro = crearRegistro();
  const almacen = new Map(); // fuera de la cadena
  const permisos = new Map(); // id → lectores autorizados
  const firmaAuditoria = ed25519.keygen(); // clave de FIRMA, distinta de las de cifrado
  let bitacora = [];
  const anotar = (hecho) => { bitacora = anexar(bitacora, { hecho, fuente: "boveda", instante: reloj() }); };
  const actual = (id) => {
    const lista = almacen.get(id);
    if (!lista) throw new Error("documento inexistente");
    return { version: lista.length - 1, objeto: lista.at(-1) };
  };

  /** Descifra y comprueba el compromiso registrado. Uso interno. */
  function descifrar(id) {
    const { version, objeto } = actual(id);
    const dek = kms.desenvolver(objeto.dek, contexto(id, version));
    const claro = abrir(dek, objeto.sobre, utf8(contexto(id, version)));
    dek.fill(0);
    if (comprometer(claro, objeto.sal) !== registro.consultar(id, version)) throw new Error("el compromiso no coincide");
    return claro;
  }

  return {
    registro,
    kms,
    clavePublicaAuditoria: firmaAuditoria.publicKey,

    guardar(id, documento) {
      const version = almacen.get(id)?.length ?? 0;
      const dek = randomBytes(32);
      const sal = randomBytes(32);
      const objeto = {
        sal,
        dek: kms.envolver(dek, contexto(id, version)),
        sobre: sellar("aes-256-gcm", dek, documento, utf8(contexto(id, version)))
      };
      dek.fill(0);
      almacen.set(id, [...(almacen.get(id) ?? []), objeto]);
      registro.registrar(id, comprometer(documento, sal));
      anotar(`guardado ${contexto(id, version)}`);
      return version;
    },

    autorizar(id, lector, clavePublica) {
      const lista = permisos.get(id) ?? new Map();
      lista.set(lector, clavePublica);
      permisos.set(id, lista);
      anotar(`autorizado ${lector} para ${id}`);
    },

    revocar(id, lector) {
      permisos.get(id)?.delete(lector);
      anotar(`revocado ${lector} para ${id}`);
    },

    /** Entrega el documento cifrado (HPKE) para la clave pública registrada del lector. */
    async entregar(id, lector) {
      const clavePublica = permisos.get(id)?.get(lector);
      if (!clavePublica) {
        anotar(`denegado ${lector} para ${id}`);
        throw new Error("lector no autorizado");
      }
      const sobre = await cifrarPara(clavePublica, descifrar(id), utf8(`entrega|${id}|${lector}`));
      anotar(`entregado ${id} a ${lector}`);
      return sobre;
    },

    rotarKek() {
      const anterior = kms.rotar() - 1;
      for (const [id, lista] of almacen) {
        lista.forEach((objeto, version) => {
          const dek = kms.desenvolver(objeto.dek, contexto(id, version));
          objeto.dek = kms.envolver(dek, contexto(id, version));
          dek.fill(0);
        });
      }
      kms.retirar(anterior);
      anotar(`rotada KEK v${anterior}`);
    },

    /** Respaldo de los documentos, cifrado con una frase que no se guarda con él. */
    respaldar(frase) {
      const contenido = [...almacen.keys()].map((id) => ({ id, documento: descifrar(id).toString("base64") }));
      anotar("respaldo creado");
      return respaldar(utf8(JSON.stringify(contenido)), frase);
    },

    /** Solo para demostrar que la manipulación del almacén se detecta. */
    manipular(id) { actual(id).objeto.sobre.cifrado[0] ^= 1; },

    auditoria() {
      return { bitacora, sello: sellarBitacora(bitacora, firmaAuditoria.secretKey) };
    },
    verificarAuditoria: ({ bitacora: b, sello }) => verificar(b, sello, firmaAuditoria.publicKey)
  };
}

export const abrirEntrega = (parClaves, id, lector, sobre) => abrirPara(parClaves, sobre, utf8(`entrega|${id}|${lector}`));

/** Restaura en una bóveda NUEVA y exige que cada documento coincida con lo registrado. */
export function recuperar(respaldo, frase) {
  const boveda = crearBoveda();
  for (const { id, documento } of JSON.parse(restaurar(respaldo, frase).toString())) {
    boveda.guardar(id, Buffer.from(documento, "base64"));
  }
  return boveda;
}

if (ejecutadoDirectamente(import.meta.url)) {
  const { generarDestinatario } = await import("../../labs/criptografia-aplicada/ca05-hpke.mjs");
  const boveda = crearBoveda();
  const ana = await generarDestinatario();
  boveda.guardar("exp-001", utf8("Acta sintética: sin datos reales."));
  boveda.autorizar("exp-001", "ana", ana.publicKey);
  boveda.rotarKek();
  const entrega = await boveda.entregar("exp-001", "ana");
  console.log("Ana lee:", (await abrirEntrega(ana, "exp-001", "ana", entrega)).toString());
  await boveda.entregar("exp-001", "beto").catch((e) => console.log("Beto:", e.message));
  console.log("En la cadena solo queda:", boveda.registro.consultar("exp-001", 0));
  console.log("Recuperado:", Boolean(recuperar(boveda.respaldar("frase de ensayo"), "frase de ensayo")));
  boveda.manipular("exp-001");
  await boveda.entregar("exp-001", "ana").catch(() => console.log("Documento alterado: rechazado"));
  console.log("Bitácora:", boveda.verificarAuditoria(boveda.auditoria()));
}
