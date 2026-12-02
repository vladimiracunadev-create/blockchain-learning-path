# Trazabilidad: fuente → clase → práctica → prueba

> [⬅️ Índice](README.md) · Fecha de consulta de fuentes: **2026-12-02**

| Práctica | Fuente principal | Estado de la fuente | Clases | Prueba |
|---|---|---|---|---|
| CA01 hashes | FIPS 180-4, FIPS 202 | final | 3 | `primitivas.test.mjs` |
| CA02 HMAC | RFC 2104, RFC 4231, FIPS 198-1 | final | 3 | `primitivas.test.mjs` |
| CA03 AES-GCM | SP 800-38D | final, en revisión | 3, 33 | `primitivas.test.mjs` |
| CA04 ChaCha20-Poly1305 | RFC 8439 | informativa | 3 | `primitivas.test.mjs` |
| CA05 HPKE | RFC 9180 | vigente, sucesor en trámite | 4 | `primitivas.test.mjs` |
| CA06 KDF | RFC 9106, RFC 7914, RFC 5869, SP 800-132 | publicadas | 4 | `primitivas.test.mjs` |
| CA07 aleatoriedad | SP 800-38D §8 | final | 4 | `primitivas.test.mjs` |
| CA08 firmas | BIP 340, RFC 8032 | desplegada / publicada | 4, 9–10 | `protocolos.test.mjs` |
| CA09 EIP-712 | EIP-712, EIP-155 | finales | 11, 16 | `protocolos.test.mjs` |
| CA10 SCSVS | OWASP SCSVS, SCWE, SCSTG | incubación y beta | 19–20 | `protocolos.test.mjs` |
| CA11 off-chain | OWASP Cryptographic Storage | documento vivo | 29, 35 | `protocolos.test.mjs` |
| CA12 homomórfico | Paillier (1999) | artículo académico | 30 | `protocolos.test.mjs` |
| CA13 poscuántica | FIPS 203, 204, 205; IR 8547 | finales | 25–32, 38 | `protocolos.test.mjs` |
| CA14 comunicaciones | RFC 9846, RFC 7748 | vigentes | 5–6, 15 | `protocolos.test.mjs` |
| CA15 respaldos | SP 800-57, RFC 7914 | vigentes | 34 | `custodia.test.mjs` |
| CA16 sobres | OWASP Key Management | documento vivo | 33, 53 | `custodia.test.mjs` |
| CA17 TSS | RFC 9591 | informativa | 53 | `custodia.test.mjs` |
| CA18 ciclo de claves | SP 800-57 Part 1 Rev. 5 | vigente; Rev. 6 en borrador | 4, 38 | `custodia.test.mjs` |
| CA19 autorización | OWASP ASVS 5.0 | estable | 54, 60 | `custodia.test.mjs` |
| CA20 evidencia | NIST IR 8202 | final | 65–66 | `custodia.test.mjs` |
| Proyecto integrador | las anteriores y EIP-712 | — | 57–58 | `caso.test.mjs`, `DocumentRegistry.t.sol` |

Los enlaces a cada fuente están en la sección «Fuentes primarias» de su unidad. Las pruebas de la tabla viven en `labs/criptografia-aplicada/` y `projects/proteccion-documental/`.

## Prácticas existentes reutilizadas

| Ya existía | Se reutiliza para |
|---|---|
| 03–07 (hash, cadena, Merkle, Ed25519) | punto de partida de las unidades 01 y 04 |
| Práctica de cuórum (`pnpm lab:quorum`) | antecedente de CA19 |
| LE2 (fuga por nonce, maleabilidad) | unidad 04, sin duplicarla |
| LE4–LE5 (EIP-7702) | repetición de delegaciones |
| `security-challenges` | explotación y corrección de reentrancy y acceso |
| Prácticas 88–89 (reservas) | unidad 10 |
