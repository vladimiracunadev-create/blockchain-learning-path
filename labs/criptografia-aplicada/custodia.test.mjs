// CA15–CA20: respaldos, sobre de claves, firma umbral, ciclo de vida, autorización y evidencia.
import assert from "node:assert/strict";
import test from "node:test";
import { ed25519 } from "@noble/curves/ed25519.js";
import { schnorr } from "@noble/curves/secp256k1.js";
import { respaldar, restaurar } from "./ca15-respaldos.mjs";
import { cifrarObjeto, crearKms, descifrarObjeto, reenvolver } from "./ca16-sobre-de-claves.mjs";
import { firmarEnGrupo, repartir, verificarGrupo } from "./ca17-mpc-tss.mjs";
import { crearClave, permitido, transicionar } from "./ca18-ciclo-de-claves.mjs";
import { aprobar, crearPolitica, persona } from "./ca19-autorizacion.mjs";
import { anexar, sellarBitacora, verificar } from "./ca20-evidencia.mjs";
import { utf8 } from "./comun.mjs";

test("CA15 restaura con la frase correcta y rechaza frase, cuerpo o cabecera alterados", () => {
  const r = respaldar(utf8("libro"), "frase");
  assert.equal(restaurar(r, "frase").toString(), "libro");
  assert.throws(() => restaurar(r, "otra"));
  assert.throws(() => restaurar({ ...r, version: 2 }, "frase"));
  const cifrado = Buffer.from(r.sobre.cifrado);
  cifrado[0] ^= 1;
  assert.throws(() => restaurar({ ...r, sobre: { ...r.sobre, cifrado } }, "frase"));
});

test("CA16 rota la KEK sin recifrar el cuerpo y retira la versión antigua", () => {
  const kms = crearKms();
  const viejo = cifrarObjeto(kms, "d", utf8("dato"));
  kms.rotar();
  const nuevo = reenvolver(kms, viejo);
  assert.equal(nuevo.sobre, viejo.sobre);
  kms.retirar(1);
  assert.equal(descifrarObjeto(kms, nuevo).toString(), "dato");
  assert.throws(() => descifrarObjeto(kms, viejo), /no disponible/);
});

test("CA16 una DEK envuelta no sirve para otro objeto ni en otro KMS", () => {
  const kms = crearKms();
  const r = cifrarObjeto(kms, "a", utf8("dato"));
  assert.throws(() => descifrarObjeto(kms, { ...r, id: "b" }));
  assert.throws(() => descifrarObjeto(crearKms(), r));
  assert.throws(() => kms.retirar(1), /activa/);
});

test("CA17 dos de tres firman y el resultado es una sola firma verificable", () => {
  const { publico, partes } = repartir();
  for (const par of [[0, 1], [0, 2], [1, 2]]) {
    const firma = firmarEnGrupo(publico, par.map((i) => partes[i]), "orden");
    assert.equal(firma.length, 64);
    assert.equal(schnorr.verify(firma, utf8("orden"), publico.commitments[0].slice(1)), true, "verificable como BIP 340");
    assert.equal(verificarGrupo(publico, firma, "orden"), true);
    assert.equal(verificarGrupo(publico, firma, "otra orden"), false);
  }
});

test("CA17 una sola parte no alcanza y una firma de otro grupo no vale", () => {
  const { publico, partes } = repartir();
  assert.throws(() => firmarEnGrupo(publico, [partes[0]], "orden"));
  const otro = repartir();
  assert.equal(verificarGrupo(otro.publico, firmarEnGrupo(publico, partes.slice(0, 2), "orden"), "orden"), false);
});

test("CA18 solo la clave activa protege y los usos no se mezclan", () => {
  const nueva = crearClave("k", "firma");
  assert.equal(permitido(nueva, "firma", "proteger"), false);
  const activa = transicionar(nueva, "activa", "ceremonia");
  assert.equal(permitido(activa, "firma", "proteger"), true);
  assert.equal(permitido(activa, "cifrado", "proteger"), false);
  const retirada = transicionar(activa, "desactivada", "rotación");
  assert.equal(permitido(retirada, "firma", "proteger"), false);
  assert.equal(permitido(retirada, "firma", "procesar"), true);
});

test("CA18 rechaza transiciones imposibles y cambios sin motivo", () => {
  const rota = transicionar(transicionar(crearClave("k", "firma"), "activa", "a"), "comprometida", "incidente");
  assert.throws(() => transicionar(rota, "activa", "volver"), /inválida/);
  assert.throws(() => transicionar(crearClave("k", "firma"), "activa"), /motivo/);
  assert.throws(() => crearClave("k", "todo"));
});

test("CA19 exige dos roles, segregación, límites, plazo y demora, y no ejecuta dos veces", () => {
  const ana = persona("ana", "operaciones");
  const beto = persona("beto", "riesgo");
  const caro = persona("caro", "operaciones");
  const evaluar = crearPolitica({ aprobadores: [ana, beto, caro], destinos: ["frio"], limite: 100, umbralDemora: 50, demora: 60 });
  const orden = { id: "1", destino: "frio", monto: 10, activo: "T", red: "lab", creada: 0, vence: 1000 };
  const firmas = (o, ...p) => p.map((x) => aprobar(x, o));
  assert.equal(evaluar({ ...orden, destino: "x" }, "dani", firmas(orden, ana, beto), 1), "destino no permitido");
  assert.equal(evaluar({ ...orden, monto: 101 }, "dani", firmas(orden, ana, beto), 1), "monto fuera de límite");
  assert.equal(evaluar(orden, "dani", firmas(orden, ana, beto), 1001), "vencida");
  assert.match(evaluar(orden, "dani", firmas(orden, ana, caro), 1), /roles distintos/);
  assert.match(evaluar(orden, "ana", firmas(orden, ana, beto), 1), /roles distintos/);
  assert.match(evaluar({ ...orden, monto: 11 }, "dani", firmas(orden, ana, beto), 1), /roles distintos/);
  const grande = { ...orden, id: "2", monto: 80 };
  assert.equal(evaluar(grande, "dani", firmas(grande, ana, beto), 1), "en demora");
  assert.equal(evaluar(orden, "dani", firmas(orden, ana, beto), 1), "autorizada");
  assert.equal(evaluar(orden, "dani", firmas(orden, ana, beto), 2), "repetida");
});

test("CA20 detecta edición, recorte del final y sello de otra clave", () => {
  const par = ed25519.keygen();
  let b = anexar([], { hecho: "a", fuente: "f", instante: "t1" });
  b = anexar(b, { hecho: "b", fuente: "f", instante: "t2" });
  const sello = sellarBitacora(b, par.secretKey);
  assert.equal(verificar(b, sello, par.publicKey), "íntegra");
  assert.match(verificar([{ ...b[0], hecho: "z" }, b[1]], sello, par.publicKey), /alterada en la entrada 0/);
  assert.equal(verificar(b.slice(0, 1), sello, par.publicKey), "sello no corresponde");
  assert.equal(verificar(b, sello, ed25519.keygen().publicKey), "sello no corresponde");
});
