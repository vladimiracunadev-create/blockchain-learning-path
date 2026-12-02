# 03 · Cifrado híbrido y derivación de claves

> [⬅️ Índice](README.md) · **Prácticas:** CA05, CA06 · **Clases:** 4, 54

## En palabras sencillas

El cifrado **simétrico** usa la misma llave para cerrar y abrir: rápido, pero hay que repartirla. El **asimétrico** usa un candado público y una llave privada: cualquiera cierra, solo tú abres, pero es lento. El **híbrido** usa el candado para entregar una llave temporal que cifra el documento.

Una contraseña humana no es una buena llave. Una función de derivación **lenta** la convierte en una clave y encarece adivinarla.

## Definición formal

**HPKE** (RFC 9180) combina tres piezas:

```text
(ss, enc) = Encap(pkR)          KEM: secreto compartido y su cápsula
contexto  = KeySchedule(ss, info)   KDF
ct        = Seal(contexto, aad, pt)  AEAD
```

`pkR` es la clave pública del receptor; `ss` el secreto compartido; `enc` lo que se envía para que el receptor recupere `ss`; `info` liga el contexto de uso; `pt` y `ct` son texto claro y cifrado.

En X25519 el secreto nace de Diffie–Hellman sobre curva:

```text
ss = a·(b·G) = b·(a·G)
```

`G` es el punto base, `a` y `b` las claves privadas, y `a·G`, `b·G` las públicas.

**HKDF** (RFC 5869): `PRK = HMAC(sal, IKM)` y luego `OKM = Expand(PRK, info, L)`. `IKM` es material ya fuerte, `PRK` una clave intermedia, `info` el propósito y `L` los bytes pedidos.

```mermaid
flowchart LR
  PK["clave pública del receptor"] --> K["KEM X25519"]
  K --> SS["secreto compartido"] --> KDF["HKDF-SHA256"] --> A["AES-GCM"]
  M["mensaje"] --> A --> CT["texto cifrado"]
  K --> ENC["cápsula enc"]
```

## RSA-OAEP, solo como comparación

RSA-OAEP (RFC 8017) cifra directamente, pero con un máximo de `k − 2·hLen − 2` bytes: `k` es el tamaño en bytes de la clave (384 para 3072 bits) y `hLen` el de la huella (32). Resultado: 318 bytes. No sirve para documentos; se usa a lo sumo para envolver claves.

## Contraseñas: tres funciones

| Función | Parámetros publicados por OWASP | Característica |
|---|---|---|
| Argon2id (RFC 9106) | memoria 19 456 KiB, 2 pasadas, 1 hilo (una de las combinaciones) | exige memoria; primera opción |
| scrypt (RFC 7914) | N = 2^17, r = 8, p = 1 | exige memoria |
| PBKDF2 (SP 800-132) | 600 000 iteraciones con SHA-256 | solo iteraciones; útil donde se exige FIPS |

La memoria de scrypt es aproximadamente `128 · N · r` bytes (128 MiB con esos valores). Los parámetros se revisan con el tiempo y se guardan junto a cada registro. La **sal** es única y no secreta.

Argon2id se usa para contraseñas; HKDF, no: es rápida.

## Práctica CA05 · HPKE

```bash
pnpm lab:ca05
```

| Función | Argumentos | Resultado |
|---|---|---|
| `generarDestinatario()` | ninguno | par de claves X25519 |
| `cifrarPara(clavePublica, claro, info, aad)` | clave del receptor y contexto | `{ enc, cifrado }` |
| `abrirPara(parClaves, sobre, info, aad)` | par del receptor | texto claro o excepción |
| `rsaOaep()` | ninguno | `cifrar`, `descifrar`, `maximo` |

**Salida esperada:** el texto recuperado y «RSA-OAEP admite como máximo 318 bytes».

## Práctica CA06 · Derivación

```bash
pnpm lab:ca06
```

| Función | Argumentos | Resultado |
|---|---|---|
| `registrar(contrasena, algoritmo)` | texto y `argon2id`, `scrypt` o `pbkdf2` | registro con parámetros, sal y derivado |
| `comprobar(contrasena, registro)` | intento | booleano |
| `subclave(maestra, contexto, sal)` | secreto fuerte y propósito | 32 bytes independientes por propósito |

**Salida esperada:** tiempo de cada algoritmo, `true` para la correcta y `false` para otra. Los milisegundos dependen del equipo.

**Pruebas:** vector A.1 de RFC 9180; vectores de RFC 7914, RFC 9106 §5.3 y RFC 5869; rechazo de destinatario ajeno, contexto distinto, cifrado alterado, contraseña errónea y algoritmo no admitido.

## Ejercicios

1. Cambia `info` al abrir. ¿Qué garantía aporta?
2. ¿Por qué dos usuarios con la misma contraseña deben tener derivados distintos?
3. HPKE en modo base, ¿autentica al emisor?

<details><summary>Soluciones</summary>

1. Un sobre destinado a un propósito no puede usarse en otro.
2. La sal impide ataques con tablas y oculta que comparten contraseña.
3. No. Cualquiera con la clave pública puede cifrar; para autenticar se firma o se usa un modo autenticado.

</details>

## Errores frecuentes

- Usar la salida de Diffie–Hellman directamente como clave, sin KDF.
- Usar la misma clave para firmar y cifrar.
- Reducir parámetros porque «tarda»: ajusta el equipo o la concurrencia, midiendo.

## Límites de seguridad

Ninguna KDF salva una contraseña trivial. HPKE no autentica claves públicas: si te entregan la de un impostor, cifras para el impostor. Existe un sucesor de RFC 9180 en trámite (draft-ietf-hpke-hpke), aún no publicado como RFC.

## Casos reales

Keystores de billeteras protegidos con scrypt; entrega de claves de documentos a un auditor (proyecto integrador); TLS y mensajería usan acuerdos de claves y derivación.

## Glosario breve

**KEM**: mecanismo de encapsulado de claves. **KDF**: función de derivación. **OAEP**: relleno seguro para RSA. **Cápsula**: dato que permite recuperar el secreto.

## Criterios de aceptación

Descifra solo el destinatario correcto; justificas algoritmo y parámetros de contraseña con fecha de consulta.

## Fuentes primarias

- [RFC 9180, HPKE](https://www.rfc-editor.org/info/rfc9180)
- [RFC 5869, HKDF](https://datatracker.ietf.org/doc/rfc5869/)
- [RFC 7748, X25519](https://datatracker.ietf.org/doc/rfc7748/)
- [RFC 9106, Argon2](https://datatracker.ietf.org/doc/rfc9106/)
- [RFC 7914, scrypt](https://datatracker.ietf.org/doc/rfc7914/)
- [RFC 8017, RSA](https://datatracker.ietf.org/doc/rfc8017/)
- [NIST SP 800-132](https://csrc.nist.gov/pubs/sp/800/132/final)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 02](02-cifrado-autenticado.md) · [➡️ 04 · Firmas y repetición](04-firmas-y-repeticion.md)
