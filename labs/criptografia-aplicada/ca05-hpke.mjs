// CA05 · HPKE (RFC 9180): cifrado híbrido para un destinatario. Comparación con RSA-OAEP.
import { constants, generateKeyPairSync, privateDecrypt, publicEncrypt } from "node:crypto";
import { Aes128Gcm, CipherSuite, DhkemX25519HkdfSha256, HkdfSha256 } from "@hpke/core";
import { ejecutadoDirectamente } from "../run-directo.mjs";
import { utf8 } from "./comun.mjs";

/** KEM X25519 + KDF HKDF-SHA256 + AEAD AES-128-GCM. */
export const suite = new CipherSuite({ kem: new DhkemX25519HkdfSha256(), kdf: new HkdfSha256(), aead: new Aes128Gcm() });
export const generarDestinatario = () => suite.kem.generateKeyPair();
const INFO = utf8("curso/ca05/v1");

/** Cifra para la clave pública del destinatario. `info` liga el contexto de uso. */
export async function cifrarPara(clavePublica, claro, info = INFO, aad = new Uint8Array()) {
  const emisor = await suite.createSenderContext({ recipientPublicKey: clavePublica, info });
  return { enc: new Uint8Array(emisor.enc), cifrado: new Uint8Array(await emisor.seal(claro, aad)) };
}

/** Descifra con la clave privada; falla si cambian clave, info, aad o cifrado. */
export async function abrirPara(parClaves, sobre, info = INFO, aad = new Uint8Array()) {
  const receptor = await suite.createRecipientContext({ recipientKey: parClaves, enc: sobre.enc, info });
  return Buffer.from(await receptor.open(sobre.cifrado, aad));
}

/** RSA-OAEP, solo como comparación: cifra mensajes cortos, no documentos. */
export function rsaOaep() {
  const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 3072 });
  const opciones = (key) => ({ key, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" });
  return {
    cifrar: (claro) => publicEncrypt(opciones(publicKey), claro),
    descifrar: (cifrado) => privateDecrypt(opciones(privateKey), cifrado),
    maximo: 318 // k - 2·hLen - 2 = 384 - 64 - 2
  };
}

if (ejecutadoDirectamente(import.meta.url)) {
  const ana = await generarDestinatario();
  const sobre = await cifrarPara(ana.publicKey, utf8("clave de documento sintética"));
  console.log("HPKE:", (await abrirPara(ana, sobre)).toString());
  console.log("RSA-OAEP admite como máximo", rsaOaep().maximo, "bytes");
}
