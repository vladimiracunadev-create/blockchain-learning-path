// CA08–CA14: firmas, EIP-712, SCSVS, datos off-chain, FHE parcial, poscuántica y canal.
import assert from "node:assert/strict";
import test from "node:test";
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { schnorr, secp256k1 } from "@noble/curves/secp256k1.js";
import { hashTypedData } from "viem";
import { comparar, ESQUEMAS } from "./ca08-firmas.mjs";
import { crearVerificador, cuentaDePrueba, firmarOrden } from "./ca09-eip712.mjs";
import { EJEMPLO, evaluar } from "./ca10-scsvs.mjs";
import { comprometer, crearAlmacen } from "./ca11-datos-offchain.mjs";
import { cifrar, claves, descifrar, escalar, sumarCifrados } from "./ca12-homomorfico.mjs";
import { intercambioHibrido, kem, medirFirma, secretoHibrido } from "./ca13-poscuantica.mjs";
import { identidad, saludo } from "./ca14-comunicaciones.mjs";
import { aHex, deHex, utf8 } from "./comun.mjs";

const CONTRATO = "0x1111111111111111111111111111111111111111";

test("CA08 Ed25519 coincide con el vector 1 de RFC 8032", () => {
  const sk = deHex("9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60");
  assert.equal(aHex(ed25519.getPublicKey(sk)), "d75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a");
  assert.ok(aHex(ed25519.sign(new Uint8Array(), sk)).startsWith("e5564300c360ac729086e2cc806e828a"));
});

test("CA08 Schnorr coincide con el vector 0 de BIP 340", () => {
  const sk = deHex(`${"00".repeat(31)}03`);
  const msg = new Uint8Array(32);
  const firma = schnorr.sign(msg, sk, new Uint8Array(32));
  assert.equal(aHex(schnorr.getPublicKey(sk)), "f9308a019258c31049344f85f89d5229b531c845836f99b08601f113bce036f9");
  assert.ok(aHex(firma).startsWith("e907831f80848d1069a5371b40241036"));
});

test("CA08 los tres esquemas rechazan mensaje, firma y clave distintos", () => {
  assert.ok(comparar("m").every((r) => r.original && !r.alterado));
  for (const [nombre, e] of Object.entries(ESQUEMAS)) {
    const { secretKey, publicKey } = e.claves();
    const firma = Uint8Array.from(e.firmar(utf8("m"), secretKey));
    assert.equal(e.verificar(firma, utf8("m"), e.claves().publicKey), false, `${nombre}: clave ajena`);
    firma[firma.length - 1] ^= 1;
    assert.equal(e.verificar(firma, utf8("m"), publicKey), false, `${nombre}: firma modificada`);
  }
});

test("CA08 ECDSA rechaza la variante maleable (s alto)", () => {
  const { secretKey, publicKey } = secp256k1.keygen();
  const huella = new Uint8Array(32).fill(5);
  const firma = secp256k1.sign(huella, secretKey, { prehash: false });
  const s = BigInt(`0x${aHex(firma.slice(32))}`);
  const alto = secp256k1.Point.Fn.ORDER - s;
  const maleada = Uint8Array.from([...firma.slice(0, 32), ...deHex(alto.toString(16).padStart(64, "0"))]);
  assert.equal(secp256k1.verify(maleada, huella, publicKey, { prehash: false }), false);
  assert.equal(secp256k1.verify(maleada, huella, publicKey, { prehash: false, lowS: false }), true);
});

test("CA09 el resumen coincide con el ejemplo «Mail» de EIP-712", () => {
  const persona = [{ name: "name", type: "string" }, { name: "wallet", type: "address" }];
  const resumen = hashTypedData({
    domain: { name: "Ether Mail", version: "1", chainId: 1, verifyingContract: "0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC" },
    types: { Person: persona, Mail: [{ name: "from", type: "Person" }, { name: "to", type: "Person" }, { name: "contents", type: "string" }] },
    primaryType: "Mail",
    message: {
      from: { name: "Cow", wallet: "0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826" },
      to: { name: "Bob", wallet: `0x${"b".repeat(40)}` },
      contents: "Hello, Bob!"
    }
  });
  assert.equal(resumen, "0xbe609aee343fb3c4b28e1df9e632fca64fcfaede20f02e86244efddf30957bd2");
});

test("CA09 acepta una vez y rechaza repetición, otra cadena, otro contrato, vencida y alterada", async () => {
  const cuenta = cuentaDePrueba();
  const orden = { destino: cuenta.address, monto: 5n, nonce: 1n, vence: 100n };
  const politica = { chainId: 31337, contrato: CONTRATO, autorizado: cuenta.address };
  const firma = await firmarOrden(cuenta, 31337, CONTRATO, orden);
  const aceptar = crearVerificador(politica);
  assert.equal(await aceptar(orden, firma, 50), "aceptada");
  assert.equal(await aceptar(orden, firma, 50), "repetición");
  assert.equal(await crearVerificador({ ...politica, chainId: 1 })(orden, firma, 50), "firmante no autorizado");
  const otro = "0x2222222222222222222222222222222222222222";
  assert.equal(await crearVerificador({ ...politica, contrato: otro })(orden, firma, 50), "firmante no autorizado");
  assert.equal(await crearVerificador(politica)(orden, firma, 101), "orden vencida");
  assert.equal(await crearVerificador(politica)({ ...orden, monto: 500n }, firma, 50), "firmante no autorizado");
});

test("CA10 exige evidencia y bloquea hallazgos altos", () => {
  assert.equal(evaluar(EJEMPLO).liberable, true);
  assert.equal(evaluar([{ grupo: "AUTH", control: "x", estado: "cumple" }]).liberable, false);
  assert.equal(evaluar([{ grupo: "AUTH", control: "x", estado: "incumple", severidad: "alta" }]).liberable, false);
  assert.equal(evaluar([{ grupo: "XX", control: "x", estado: "no-aplica", motivo: "m" }]).problemas.length, 1);
});

test("CA11 lee, detecta alteración y deja de leer tras destruir la clave", () => {
  const a = crearAlmacen();
  a.guardar("d", utf8("dato"));
  assert.equal(a.leer("d").toString(), "dato");
  assert.ok(!a.publico.get("d").includes(aHex(utf8("dato"))));
  a.alterar("d");
  assert.throws(() => a.leer("d"));
  a.guardar("e", utf8("dato"));
  a.destruirClave("e");
  assert.throws(() => a.leer("e"), /destruida/);
});

test("CA11 la sal distinta impide correlacionar documentos iguales", () => {
  assert.notEqual(comprometer(utf8("si"), Buffer.alloc(32, 1)), comprometer(utf8("si"), Buffer.alloc(32, 2)));
});

test("CA12 suma y escala sin descifrar; cifrados iguales no se parecen", () => {
  const { publica, privada } = claves();
  const a = cifrar(publica, 120n);
  assert.notEqual(a, cifrar(publica, 120n));
  assert.equal(descifrar(privada, sumarCifrados(publica, a, cifrar(publica, 80n))), 200n);
  assert.equal(descifrar(privada, escalar(publica, a, 3n)), 360n);
});

test("CA12 límites: rango del mensaje y ausencia de integridad", () => {
  const { publica, privada } = claves();
  assert.throws(() => cifrar(publica, publica.n), /rango/);
  assert.throws(() => cifrar(publica, -1n), /rango/);
  const manipulado = sumarCifrados(publica, cifrar(publica, 10n), cifrar(publica, 990n));
  assert.equal(descifrar(privada, manipulado), 1000n); // cualquiera con la clave pública altera el total
});

test("CA13 ML-KEM-768 comparte secreto y tiene los tamaños de FIPS 203", () => {
  const k = kem();
  assert.deepEqual(k.emisor, k.receptor);
  assert.equal(k.par.publicKey.length, 1184);
  assert.equal(k.cipherText.length, 1088);
  assert.equal(k.emisor.length, 32);
});

test("CA13 ML-DSA-65 y SLH-DSA verifican, rechazan y miden lo que declaran FIPS 204/205", () => {
  assert.deepEqual(medirFirma("ML-DSA-65", "m"), { nombre: "ML-DSA-65", clavePublica: 1952, firma: 3309, original: true, alterado: false });
  assert.deepEqual(medirFirma("SLH-DSA-SHA2-128f", "m"), { nombre: "SLH-DSA-SHA2-128f", clavePublica: 32, firma: 17088, original: true, alterado: false });
});

test("CA13 el secreto híbrido depende de ambos componentes y de la transcripción", () => {
  const h = intercambioHibrido();
  assert.deepEqual(h.alicia, h.benito);
  const base = secretoHibrido(Buffer.alloc(32, 1), Buffer.alloc(32, 2), utf8("t"));
  assert.notDeepEqual(base, secretoHibrido(Buffer.alloc(32, 9), Buffer.alloc(32, 2), utf8("t")));
  assert.notDeepEqual(base, secretoHibrido(Buffer.alloc(32, 1), Buffer.alloc(32, 9), utf8("t")));
  assert.notDeepEqual(base, secretoHibrido(Buffer.alloc(32, 1), Buffer.alloc(32, 2), utf8("u")));
});

test("CA14 X25519 coincide con RFC 7748 §6.1", () => {
  const a = deHex("77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a");
  const bPublica = deHex("de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f");
  assert.equal(aHex(x25519.getSharedSecret(a, bPublica)), "4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742");
});

test("CA14 detecta intermediario e identidad falsa y separa claves por sentido", () => {
  const servidor = identidad();
  const s = saludo({ servidor, identidadEsperada: servidor.publicKey });
  assert.deepEqual(s.cliente.envio, s.servidor.recepcion);
  assert.notDeepEqual(s.cliente.envio, s.cliente.recepcion);
  assert.throws(() => saludo({ servidor, identidadEsperada: servidor.publicKey, intermediario: () => x25519.keygen().publicKey }));
  assert.throws(() => saludo({ servidor, identidadEsperada: identidad().publicKey }));
});
