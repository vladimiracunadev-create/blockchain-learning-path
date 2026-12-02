// CA01–CA07: vectores publicados (FIPS, RFC) y casos negativos.
import assert from "node:assert/strict";
import { hkdfSync, pbkdf2Sync, randomBytes, scryptSync } from "node:crypto";
import test from "node:test";
import { argon2id } from "@noble/hashes/argon2.js";
import { bitsDistintos, huellas } from "./ca01-hashes.mjs";
import { mac, verificarMac } from "./ca02-hmac.mjs";
import { cifrarGcm, descifrarGcm } from "./ca03-aes-gcm.mjs";
import { cifrarChaCha, descifrarChaCha, fugaPorNonceRepetido } from "./ca04-chacha20.mjs";
import { abrirPara, cifrarPara, generarDestinatario, rsaOaep, suite } from "./ca05-hpke.mjs";
import { comprobar, PARAMETROS, registrar, subclave } from "./ca06-kdf.mjs";
import { contadorDeNonces, generadorDebil, predecir, probabilidadColision } from "./ca07-aleatoriedad.mjs";
import { abrir, aHex, cifrarConNonce, deHex, hashConDominio, utf8 } from "./comun.mjs";

test("CA01 vectores de «abc» para SHA-256, SHA-512, SHA3-256 y Keccak-256", () => {
  const h = huellas("abc");
  assert.equal(h.sha256, "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.ok(h.sha512.startsWith("ddaf35a193617aba"));
  assert.equal(h.sha3_256, "3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532");
  assert.equal(h.keccak256, "4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45");
});

test("CA01 efecto avalancha y rechazo de longitudes distintas", () => {
  const bits = bitsDistintos(huellas("abc").sha256, huellas("abd").sha256);
  assert.ok(bits > 80 && bits < 176);
  assert.throws(() => bitsDistintos("00", "0000"));
});

test("CA01 la separación de dominios y longitudes evita ambigüedades", () => {
  assert.notEqual(aHex(hashConDominio("d", "ab", "c")), aHex(hashConDominio("d", "a", "bc")));
  assert.notEqual(aHex(hashConDominio("uso-1", "x")), aHex(hashConDominio("uso-2", "x")));
});

test("CA02 HMAC-SHA-256 coincide con el caso 2 de RFC 4231", () => {
  assert.equal(aHex(mac(utf8("Jefe"), "what do ya want for nothing?")),
    "5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843");
});

test("CA02 rechaza mensaje alterado, clave ajena y código truncado", () => {
  const clave = randomBytes(32);
  const codigo = mac(clave, "m");
  assert.equal(verificarMac(clave, "m", codigo), true);
  assert.equal(verificarMac(clave, "n", codigo), false);
  assert.equal(verificarMac(randomBytes(32), "m", codigo), false);
  assert.equal(verificarMac(clave, "m", codigo.subarray(0, 16)), false);
});

test("CA03 AES-256-GCM coincide con el vector de la especificación de GCM (caso 14)", () => {
  const r = cifrarConNonce("aes-256-gcm", Buffer.alloc(32), Buffer.alloc(12), Buffer.alloc(16));
  assert.equal(aHex(r.cifrado), "cea7403d4d606b6e074ec5d3baf39d18");
  assert.equal(aHex(r.etiqueta), "d0d1c8a799996bf0265b98b5d48ab919");
});

test("CA03 descifra con la clave autorizada y rechaza todo lo demás", () => {
  const clave = randomBytes(32);
  const aad = utf8("doc=1");
  const s = cifrarGcm(clave, utf8("secreto"), aad);
  assert.equal(descifrarGcm(clave, s, aad).toString(), "secreto");
  const alterar = (buf) => { const copia = Buffer.from(buf); copia[0] ^= 1; return copia; };
  assert.throws(() => descifrarGcm(randomBytes(32), s, aad), "clave incorrecta");
  assert.throws(() => descifrarGcm(clave, { ...s, cifrado: alterar(s.cifrado) }, aad), "cifrado alterado");
  assert.throws(() => descifrarGcm(clave, { ...s, etiqueta: alterar(s.etiqueta) }, aad), "etiqueta inválida");
  assert.throws(() => descifrarGcm(clave, { ...s, etiqueta: s.etiqueta.subarray(0, 4) }, aad), /longitud/);
  assert.throws(() => descifrarGcm(clave, s, utf8("doc=2")), "contexto distinto");
});

test("CA03 cada sellado usa un nonce nuevo", () => {
  const clave = randomBytes(32);
  const vistos = new Set(Array.from({ length: 500 }, () => aHex(cifrarGcm(clave, utf8("x")).nonce)));
  assert.equal(vistos.size, 500);
});

test("CA04 ChaCha20-Poly1305 coincide con RFC 8439 §2.8.2", () => {
  const clave = deHex("808182838485868788898a8b8c8d8e8f909192939495969798999a9b9c9d9e9f");
  const nonce = deHex("070000004041424344454647");
  const aad = deHex("50515253c0c1c2c3c4c5c6c7");
  const claro = utf8("Ladies and Gentlemen of the class of '99: If I could offer you only one tip for the future, sunscreen would be it.");
  const r = cifrarConNonce("chacha20-poly1305", clave, nonce, claro, aad);
  assert.ok(aHex(r.cifrado).startsWith("d31a8d34648e60db7b86afbc53ef7ec2"));
  assert.equal(aHex(r.etiqueta), "1ae10b594f09e26a7e902ecbd0600691");
  assert.deepEqual(abrir(clave, { algoritmo: "chacha20-poly1305", nonce, ...r }, aad), claro);
});

test("CA04 rechaza alteración y muestra la fuga al repetir nonce", () => {
  const clave = randomBytes(32);
  const s = cifrarChaCha(clave, utf8("hola"));
  assert.equal(descifrarChaCha(clave, s).toString(), "hola");
  s.cifrado[0] ^= 1;
  assert.throws(() => descifrarChaCha(clave, s));
  const fuga = fugaPorNonceRepetido(clave, Buffer.alloc(12), utf8("AAAA"), utf8("AAAB"));
  assert.deepEqual([...fuga], [0, 0, 0, "A".charCodeAt(0) ^ "B".charCodeAt(0)]);
});

test("CA05 abre el vector A.1 de RFC 9180", async () => {
  const privada = await suite.kem.importKey("raw", deHex("4612c550263fc8ad58375df3f557aac531d26850903e55a9f23f21d8534e8ac8"), false);
  const receptor = await suite.createRecipientContext({
    recipientKey: privada,
    enc: deHex("37fda3567bdbd628e88668c3c8d7e97d1d1253b6d4ea6d44c150f741f1bf4431"),
    info: deHex("4f6465206f6e2061204772656369616e2055726e")
  });
  const claro = await receptor.open(
    deHex("f938558b5d72f1a23810b4be2ab4f84331acc02fc97babc53a52ae8218a355a96d8770ac83d07bea87e13c512a"),
    deHex("436f756e742d30"));
  assert.equal(Buffer.from(claro).toString(), "Beauty is truth, truth beauty");
});

test("CA05 solo el destinatario correcto y con el mismo contexto descifra", async () => {
  const ana = await generarDestinatario();
  const sobre = await cifrarPara(ana.publicKey, utf8("dek"));
  assert.equal((await abrirPara(ana, sobre)).toString(), "dek");
  await assert.rejects(abrirPara(await generarDestinatario(), sobre));
  await assert.rejects(abrirPara(ana, sobre, utf8("otro-contexto")));
  const alterado = { ...sobre, cifrado: Uint8Array.from(sobre.cifrado, (b, i) => (i === 0 ? b ^ 1 : b)) };
  await assert.rejects(abrirPara(ana, alterado));
});

test("CA05 RSA-OAEP cifra mensajes cortos y rechaza los largos", () => {
  const rsa = rsaOaep();
  assert.equal(rsa.descifrar(rsa.cifrar(utf8("clave"))).toString(), "clave");
  assert.ok(rsa.cifrar(Buffer.alloc(rsa.maximo)));
  assert.throws(() => rsa.cifrar(Buffer.alloc(rsa.maximo + 1)));
});

test("CA06 PBKDF2 y scrypt coinciden con RFC 7914", () => {
  assert.ok(aHex(pbkdf2Sync("passwd", "salt", 1, 64, "sha256")).startsWith("55ac046e56e3089fec1691c22544b605"));
  assert.ok(aHex(scryptSync("", "", 64, { N: 16, r: 1, p: 1 })).startsWith("77d6576238657b203b19ca42c18a0497"));
});

test("CA06 Argon2id coincide con RFC 9106 §5.3", () => {
  const tag = argon2id(Buffer.alloc(32, 1), Buffer.alloc(16, 2),
    { m: 32, t: 3, p: 4, key: Buffer.alloc(8, 3), personalization: Buffer.alloc(12, 4), dkLen: 32 });
  assert.equal(aHex(tag), "0d640df58d78766c08c037a34a8b53c9d01ef0452d75b65eb52520e96b01e659");
});

test("CA06 HKDF coincide con el caso 1 de RFC 5869", () => {
  const okm = hkdfSync("sha256", Buffer.alloc(22, 0x0b), deHex("000102030405060708090a0b0c"), deHex("f0f1f2f3f4f5f6f7f8f9"), 42);
  assert.ok(aHex(Buffer.from(okm)).startsWith("3cb25f25faacd57a90434f64d0362f2a"));
  assert.notDeepEqual(subclave(Buffer.alloc(32, 1), "firma"), subclave(Buffer.alloc(32, 1), "cifrado"));
});

test("CA06 verifica la contraseña correcta, rechaza otra y usa sal única", () => {
  for (const algoritmo of Object.keys(PARAMETROS)) {
    const r = registrar("correcta", algoritmo);
    assert.equal(comprobar("correcta", r), true, algoritmo);
    assert.equal(comprobar("incorrecta", r), false, algoritmo);
  }
  assert.notDeepEqual(registrar("x").sal, registrar("x").sal);
  assert.throws(() => registrar("x", "md5"));
});

test("CA07 el generador débil es predecible", () => {
  const g = generadorDebil(99);
  const primera = g();
  assert.equal(predecir(primera), g());
});

test("CA07 el contador no repite nonces y el presupuesto aleatorio es acotado", () => {
  const siguiente = contadorDeNonces(Buffer.from("lab1"));
  assert.equal(new Set(Array.from({ length: 100 }, () => aHex(siguiente()))).size, 100);
  assert.throws(contadorDeNonces(Buffer.from("lab1"), 2n ** 64n), /rotar/);
  assert.ok(probabilidadColision(2 ** 32) < 2 ** -32);
});
