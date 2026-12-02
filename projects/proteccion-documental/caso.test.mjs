import assert from "node:assert/strict";
import test from "node:test";
import { generarDestinatario } from "../../labs/criptografia-aplicada/ca05-hpke.mjs";
import { utf8 } from "../../labs/criptografia-aplicada/comun.mjs";
import { abrirEntrega, crearBoveda, recuperar } from "./caso.mjs";

const DOC = "Documento sintético de prueba";

async function escenario() {
  const boveda = crearBoveda({ reloj: () => "2026-01-01T00:00:00Z" });
  const ana = await generarDestinatario();
  boveda.guardar("d1", utf8(DOC));
  boveda.autorizar("d1", "ana", ana.publicKey);
  const leer = async () => (await abrirEntrega(ana, "d1", "ana", await boveda.entregar("d1", "ana"))).toString();
  return { boveda, ana, leer };
}

test("el lector autorizado descifra y la cadena no contiene el documento", async () => {
  const { boveda, leer } = await escenario();
  assert.equal(await leer(), DOC);
  const publico = boveda.registro.consultar("d1", 0);
  assert.match(publico, /^[0-9a-f]{64}$/);
  assert.ok(!publico.includes(utf8(DOC).toString("hex").slice(0, 16)));
});

test("rechaza al no autorizado, al revocado y la clave privada de otra persona", async () => {
  const { boveda } = await escenario();
  await assert.rejects(boveda.entregar("d1", "beto"), /no autorizado/);
  const sobre = await boveda.entregar("d1", "ana");
  await assert.rejects(abrirEntrega(await generarDestinatario(), "d1", "ana", sobre));
  boveda.revocar("d1", "ana");
  await assert.rejects(boveda.entregar("d1", "ana"), /no autorizado/);
});

test("rechaza un documento alterado en el almacén", async () => {
  const { boveda, leer } = await escenario();
  boveda.manipular("d1");
  await assert.rejects(leer());
});

test("la rotación de la KEK conserva el acceso", async () => {
  const { boveda, leer } = await escenario();
  boveda.rotarKek();
  boveda.rotarKek();
  assert.equal(await leer(), DOC);
});

test("las versiones nuevas no sobrescriben compromisos anteriores", async () => {
  const { boveda, leer } = await escenario();
  const primero = boveda.registro.consultar("d1", 0);
  assert.equal(boveda.guardar("d1", utf8("versión 2")), 1);
  assert.equal(boveda.registro.consultar("d1", 0), primero);
  assert.equal(await leer(), "versión 2");
});

test("recupera el respaldo con la frase correcta y solo con ella", async () => {
  const { boveda } = await escenario();
  const respaldo = boveda.respaldar("frase");
  assert.throws(() => recuperar(respaldo, "otra"));
  const nueva = recuperar(respaldo, "frase");
  const eva = await generarDestinatario();
  nueva.autorizar("d1", "eva", eva.publicKey);
  assert.equal((await abrirEntrega(eva, "d1", "eva", await nueva.entregar("d1", "eva"))).toString(), DOC);
});

test("la bitácora registra denegaciones y detecta que se borró una", async () => {
  const { boveda } = await escenario();
  await assert.rejects(boveda.entregar("d1", "beto"));
  const auditoria = boveda.auditoria();
  assert.equal(boveda.verificarAuditoria(auditoria), "íntegra");
  assert.ok(auditoria.bitacora.some((e) => e.hecho === "denegado beto para d1"));
  const recortada = { ...auditoria, bitacora: auditoria.bitacora.slice(0, -1) };
  assert.equal(boveda.verificarAuditoria(recortada), "sello no corresponde");
});
