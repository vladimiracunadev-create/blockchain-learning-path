# 🔐 Criptografía aplicada, seguridad blockchain y confianza digital

> [🏠 Programa](../README.md) · [📚 Las 66 clases](../curriculum/README.md) · [🧪 Laboratorios](../labs/CATALOG.md) · [🛡️ Especialización](../especializacion-seguridad-custodia/README.md)

Ampliación **transversal** del programa. No es un curso aparte ni añade clases ocultas: las clases 3 a 66 enlazan desde su propio texto con la unidad que las profundiza. Las veinte prácticas se llaman **CA01–CA20** para no alterar la numeración 01–91.

## Antes de empezar: ocho palabras que no son sinónimos

| Concepto | Qué hace | Qué NO hace | Ejemplo |
|---|---|---|---|
| Codificación | Cambia la representación | No protege nada | hexadecimal, Base64, ABI |
| Hash | Resume datos en una huella fija | No cifra ni prueba autoría | SHA-256 |
| Cifrado | Oculta el contenido a quien no tiene la clave | No prueba quién lo escribió | AES-256-GCM (además autentica) |
| Autenticación | Comprueba origen e integridad | No decide permisos | HMAC |
| Firma | Permite verificar con clave pública | No oculta el mensaje ni prueba identidad civil | ECDSA, Ed25519 |
| Autorización | Decide si una acción está permitida | No se deduce de una firma válida | roles, límites, multisig |
| Consenso | Acuerda un historial entre nodos | No verifica que el dato sea verdad | PoW, PoS, BFT |
| Privacidad | Limita lo que otros pueden inferir | No se obtiene con solo usar direcciones | ZK, minimización |

> ⚠️ **Una cadena de bloques no cifra sus datos.** En Bitcoin y Ethereum las transacciones y el estado son públicos. Lo confidencial se cifra **antes** y, casi siempre, se guarda **fuera** de la cadena.

```mermaid
flowchart LR
  D["Documento"] -->|"cifrado (confidencialidad)"| C["Texto cifrado fuera de la cadena"]
  D -->|"hash con sal (integridad)"| H["Compromiso en la cadena"]
  H -->|"firma (autoría de una clave)"| T["Transacción"]
  T -->|"consenso (orden acordado)"| B["Bloque"]
  P["Política (autorización)"] -->|"decide quién recibe la clave"| C
```

## Ruta de las diez unidades

| Unidad | Prácticas | Clases que profundiza |
|---|---|---|
| [01 · Hashes y autenticación](01-hashes-y-autenticacion.md) | CA01, CA02 | 3, 22, 29, 57 |
| [02 · Cifrado autenticado y aleatoriedad](02-cifrado-autenticado.md) | CA03, CA04, CA07 | 3, 4, 33 |
| [03 · Cifrado híbrido y derivación de claves](03-hibrido-y-derivacion.md) | CA05, CA06 | 4, 54 |
| [04 · Firmas, dominios y repetición](04-firmas-y-repeticion.md) | CA08, CA09 | 4, 9–16, 27, 28 |
| [05 · Seguridad de contratos con OWASP](05-contratos-y-owasp.md) | CA10 | 13–14, 17–24, 31–32 |
| [06 · Privacidad: datos fuera de la cadena, ZK y cifrado homomórfico](06-privacidad.md) | CA11, CA12 | 29, 30, 35, 49–50 |
| [07 · Criptografía poscuántica y agilidad](07-poscuantica.md) | CA13 | 25–32, 38 |
| [08 · Comunicaciones: P2P, TLS y RPC](08-comunicaciones.md) | CA14 | 5–8, 15, 33–34 |
| [09 · Claves, respaldos, KMS y HSM](09-claves-y-respaldos.md) | CA15, CA16, CA18 | 33–38, 53 |
| [10 · Custodia, autorización y evidencia](10-custodia-y-evidencia.md) | CA17, CA19, CA20 | 39–48, 51–66 |

Cierre: [proyecto integrador de protección documental](../projects/proteccion-documental/README.md) · [trazabilidad fuente → clase → práctica → prueba](TRAZABILIDAD.md) · [amenazas residuales](AMENAZAS-RESIDUALES.md) · [glosario](glosario.md) · [evaluación](evaluacion.md) · [guía del instructor](GUIA-DEL-INSTRUCTOR.md).

## Cómo ejecutar

Requisitos: Node.js 22.12 o posterior y pnpm 10.13.1. Las dependencias quedan fijadas en `pnpm-lock.yaml`.

```bash
pnpm install --frozen-lockfile
pnpm lab:ca01        # …hasta lab:ca20
pnpm test            # incluye las pruebas CA y las del proyecto integrador
```

| Biblioteca | Para qué | Alternativa estándar usada |
|---|---|---|
| `node:crypto` | SHA-2, SHA-3, HMAC, AES-GCM, ChaCha20-Poly1305, RSA-OAEP, scrypt, PBKDF2, HKDF, CSPRNG | es la primera opción |
| `@noble/hashes` | Keccak-256 y Argon2id | Node 22 no los ofrece |
| `@noble/curves` | secp256k1, Schnorr, Ed25519, X25519, FROST | — |
| `@noble/post-quantum` | ML-KEM, ML-DSA, SLH-DSA | Node 22 no los ofrece |
| `@hpke/core` | HPKE (RFC 9180) | — |
| `viem` | EIP-712 | ya usada por la dApp |

La única implementación matemática propia añadida es Paillier (CA12), marcada como **demostración educativa**. Nada de este material es apto para producción sin diseño, revisión y auditoría propios.

---

## 🧭 Navegación

[🏠 Programa](../README.md) · [➡️ Unidad 01](01-hashes-y-autenticacion.md)
