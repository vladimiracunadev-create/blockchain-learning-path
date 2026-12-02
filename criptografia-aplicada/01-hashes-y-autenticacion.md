# 01 · Hashes y autenticación de mensajes

> [⬅️ Índice](README.md) · **Prácticas:** CA01, CA02 · **Clases:** 3, 22, 29, 57

## En palabras sencillas

Un **hash** es la huella dactilar de un archivo: corta, de tamaño fijo y distinta si cambia una coma. Pero cualquiera puede calcularla. Un **HMAC** es una huella que solo pueden calcular quienes comparten una clave secreta.

## Definición formal

Una función hash criptográfica `H: {0,1}* → {0,1}^n` busca resistir tres ataques:

| Propiedad | El atacante no puede… | Costo genérico |
|---|---|---|
| Preimagen | dado `y`, hallar `x` con `H(x) = y` | 2^n |
| Segunda preimagen | dado `x`, hallar `x' ≠ x` con igual huella | 2^n |
| Colisión | hallar cualquier par `x ≠ x'` con igual huella | 2^(n/2) |

Aquí `n` es el número de bits de la huella, `x` la entrada e `y` la huella.

**HMAC** (RFC 2104, FIPS 198-1):

```text
HMAC(K, m) = H( (K' ⊕ opad) ‖ H( (K' ⊕ ipad) ‖ m ) )
```

- `K`: clave secreta; `K'` es la clave ajustada al tamaño de bloque de `H`.
- `m`: mensaje.
- `ipad`, `opad`: constantes de relleno interna (0x36) y externa (0x5c) repetidas.
- `⊕`: O exclusivo; `‖`: concatenación.

```mermaid
flowchart LR
  M["mensaje"] --> I["H interno con K ⊕ ipad"]
  K["clave"] --> I
  I --> O["H externo con K ⊕ opad"]
  K --> O
  O --> T["código de autenticación"]
```

## Cuatro funciones, cuatro usos

| Función | Construcción | Salida | Dónde aparece |
|---|---|---|---|
| SHA-256 (FIPS 180-4) | Merkle–Damgård | 256 bits | Bitcoin |
| SHA-512 (FIPS 180-4) | Merkle–Damgård | 512 bits | derivación BIP 32 (como HMAC-SHA512), Ed25519 |
| SHA3-256 (FIPS 202) | esponja | 256 bits | estándar NIST |
| Keccak-256 | esponja, relleno original | 256 bits | Ethereum |

Keccak-256 **no** es SHA3-256: el relleno cambió al estandarizar y las huellas no coinciden.

## Árboles de Merkle, compromisos y separación de dominios

- Un **árbol de Merkle** resume muchos elementos en una raíz y permite probar inclusión con `log2(N)` huellas, siendo `N` el número de hojas. Se practica en `pnpm lab:merkle`.
- Un **compromiso** `C = H(dominio ‖ sal ‖ dato)` fija un valor sin revelarlo. La `sal` aleatoria impide adivinar datos de poca variedad, como un «sí/no» o un número de identificación.
- La **separación de dominios** añade una etiqueta por uso para que una huella válida en un contexto no sirva en otro. `hashConDominio` en `labs/criptografia-aplicada/comun.mjs` además prefija longitudes.

## Práctica CA01 · Comparación de hashes

```bash
pnpm lab:ca01
```

| Función | Argumentos | Resultado |
|---|---|---|
| `huellas(mensaje)` | texto | objeto con `sha256`, `sha512`, `sha3_256`, `keccak256` en hexadecimal |
| `bitsDistintos(a, b)` | dos huellas del mismo largo | número de bits que difieren |

**Salida esperada:** para `abc`, SHA-256 empieza por `ba7816bf` y Keccak-256 por `4e03657a`; al cambiar una letra difieren cerca de 128 de 256 bits.

## Práctica CA02 · HMAC

```bash
pnpm lab:ca02
```

| Función | Argumentos | Resultado |
|---|---|---|
| `mac(clave, mensaje)` | bytes secretos y mensaje | 32 bytes |
| `verificarMac(clave, mensaje, codigo)` | además el código recibido | `true` o `false`, en tiempo constante |

**Salida esperada:** `Original: true`, `Alterado: false`.

**Pruebas** (`primitivas.test.mjs`): positivas con vectores FIPS y RFC 4231; negativas con mensaje alterado, clave ajena y código truncado.

## Ejercicios

1. Calcula `huellas("abc ")` con un espacio final y explica por qué una conciliación debe fijar la codificación exacta.
2. Compromete el valor `"voto: sí"` sin sal. ¿Cómo lo descubre un tercero?
3. ¿Puede un HMAC demostrar ante un juez cuál de las dos partes escribió el mensaje?

<details><summary>Soluciones</summary>

1. Un byte más cambia toda la huella; hay que fijar codificación, saltos de línea y orden de campos.
2. Calculando la huella de los dos valores posibles y comparando.
3. No: ambas comparten la clave. Se necesita una firma y además gobierno de claves.

</details>

## Errores frecuentes

- Llamar «cifrado» a un hash.
- Usar SHA-256 directo para guardar contraseñas (ver [unidad 03](03-hibrido-y-derivacion.md)).
- Construir `H(clave ‖ mensaje)` con SHA-256: sufre extensión de longitud. Use HMAC.
- Comparar códigos con `===` sobre texto.

## Límites de seguridad

Una huella correcta prueba que los bytes no cambiaron respecto de **esa** referencia, no que la referencia sea verdadera ni quién la creó. El algoritmo cuántico de Grover reduce el costo de preimagen a cerca de 2^(n/2) operaciones.

## Casos reales

- Las colisiones de MD5 y SHA-1 (SHAttered, 2017) obligaron a migrar sistemas que usaban la huella como identidad del archivo.
- Las pruebas Merkle de reservas demuestran inclusión de un saldo, no que estén todos los pasivos (clases 63–64).

## Glosario breve

**Huella** (digest): salida del hash. **Sal**: valor aleatorio no secreto. **MAC**: código de autenticación de mensaje. **Compromiso**: valor que fija un dato sin mostrarlo.

## Criterios de aceptación

Explicas la diferencia entre hash, HMAC y firma; ejecutas CA01 y CA02; y provocas y explicas un rechazo.

## Fuentes primarias

- [FIPS 180-4, Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) (final, revisión decidida)
- [FIPS 202, SHA-3](https://csrc.nist.gov/pubs/fips/202/final)
- [FIPS 198-1, HMAC](https://csrc.nist.gov/pubs/fips/198-1/final) (vigente; retirada propuesta a favor de [SP 800-224](https://csrc.nist.gov/pubs/sp/800/224/ipd), aún borrador)
- [RFC 2104](https://datatracker.ietf.org/doc/rfc2104/)
- [NIST IR 8202, Blockchain Technology Overview](https://csrc.nist.gov/pubs/ir/8202/final)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ Índice](README.md) · [➡️ 02 · Cifrado autenticado](02-cifrado-autenticado.md)
