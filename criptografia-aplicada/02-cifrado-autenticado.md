# 02 · Cifrado autenticado y aleatoriedad

> [⬅️ Índice](README.md) · **Prácticas:** CA03, CA04, CA07 · **Clases:** 3, 4, 33

## En palabras sencillas

Cifrar es guardar un mensaje en una caja con llave. El cifrado **autenticado** añade un precinto: si alguien toca la caja, no se abre. Y la llave solo es buena si salió de una fuente de azar que nadie puede adivinar.

## Definición formal

Un esquema **AEAD** ofrece:

```text
Cifrar(K, N, A, P)    → (C, T)
Descifrar(K, N, A, C, T) → P  o  rechazo
```

- `K`: clave secreta (256 bits en estas prácticas).
- `N`: **nonce**, número que no puede repetirse con la misma `K` (96 bits).
- `A`: datos asociados; se autentican pero viajan en claro (identificador, versión).
- `P`: texto claro; `C`: texto cifrado; `T`: etiqueta de autenticación (128 bits).

**IV** (vector de inicialización) es el nombre genérico del valor inicial de un modo; en GCM el IV recomendado de 96 bits cumple el papel de nonce.

AES-GCM cifra en modo contador y autentica con GHASH, un polinomio en un campo binario. Dentro de cada mensaje:

```text
C_i = P_i ⊕ AES_K(contador_i)
```

donde `C_i` y `P_i` son el bloque `i` cifrado y claro. Por eso, si se repite `(K, N)`:

```text
C ⊕ C' = P ⊕ P'
```

`C'` y `P'` son el segundo cifrado y su texto claro. En GCM la repetición además permite falsificar etiquetas.

```mermaid
sequenceDiagram
  participant E as Emisor
  participant R as Receptor
  E->>E: nonce nuevo y cifrado con datos asociados
  E->>R: nonce, texto cifrado, etiqueta, datos asociados
  R->>R: verificar etiqueta
  alt etiqueta válida
    R->>R: entregar texto claro
  else cualquier cambio
    R->>R: rechazar sin entregar nada
  end
```

## AES-256-GCM frente a ChaCha20-Poly1305

| | AES-256-GCM | ChaCha20-Poly1305 |
|---|---|---|
| Referencia | NIST SP 800-38D | RFC 8439 |
| Ventaja | aceleración por hardware muy extendida | rápido y de tiempo constante en software |
| Nonce | 96 bits | 96 bits |
| Fallo grave | nonce repetido | nonce repetido |

## Aleatoriedad

Un **CSPRNG** (`randomBytes`, `randomInt`) produce valores impredecibles a partir de la entropía del sistema operativo. `Math.random` y los generadores congruenciales no sirven para claves.

Con nonces aleatorios de `b` bits y `n` mensajes, la probabilidad de colisión es aproximadamente:

```text
p ≈ n² / 2^(b+1)
```

SP 800-38D limita a `2^32` invocaciones por clave cuando el IV de 96 bits es aleatorio. Alternativa: un **contador** persistido, que no colisiona pero se rompe si se restaura un respaldo antiguo del estado.

## Prácticas

```bash
pnpm lab:ca03   # AES-256-GCM
pnpm lab:ca04   # ChaCha20-Poly1305 y fuga por nonce repetido
pnpm lab:ca07   # generador débil, presupuesto y contador de nonces
```

| Función | Argumentos | Resultado |
|---|---|---|
| `sellar(algoritmo, clave, claro, aad)` | algoritmo AEAD, 32 bytes, mensaje, contexto | sobre con `nonce`, `cifrado`, `etiqueta` |
| `abrir(clave, sobre, aad)` | clave y contexto esperados | texto claro, o excepción |
| `fugaPorNonceRepetido(...)` | clave, nonce, dos textos | XOR de ambos textos |
| `probabilidadColision(n, bits)` | mensajes y tamaño del nonce | cota aproximada |
| `contadorDeNonces(prefijo, inicio)` | 4 bytes y valor inicial | función que entrega nonces únicos |

**Salida esperada:** CA03 imprime el texto y luego «Texto alterado: rechazado»; CA07 imprime «Predicción acertada: true».

**Pruebas:** vector GCM de 256 bits (caso 14) y RFC 8439 §2.8.2; rechazo de clave incorrecta, cifrado alterado, etiqueta alterada o truncada y contexto distinto; 500 nonces sin repetición.

## Ejercicios

1. Cambia solo los datos asociados al descifrar. ¿Qué pasa y por qué es útil?
2. Con `n = 2^40` y `b = 96`, estima `p`. ¿Es aceptable?
3. ¿Por qué `randomBytes(1)[0] % 10` no es uniforme?

<details><summary>Soluciones</summary>

1. Se rechaza: así un cifrado no puede reasignarse a otro registro.
2. `p ≈ 2^80 / 2^97 = 2^-17`; supera el presupuesto habitual de `2^-32`: hay que rotar antes.
3. 256 no es múltiplo de 10: los restos 0–5 salen más veces.

</details>

## Errores frecuentes

- Nonce fijo o derivado del contenido sin análisis.
- Usar CBC o CTR sin autenticación.
- Entregar texto descifrado antes de verificar la etiqueta.
- Registrar claves o textos claros en bitácoras.

## Límites de seguridad

AEAD no oculta el tamaño del mensaje ni quién se comunica con quién, no impide repetir un sobre válido (hace falta versión o contador en los datos asociados) y no protege una clave robada. En JavaScript no se puede garantizar el borrado de memoria.

## Casos reales

- Claves de documentos fuera de la cadena (unidad 06 y proyecto integrador).
- Fallos de generadores de números aleatorios han expuesto claves privadas de billeteras: la seguridad empieza en la generación.

## Glosario breve

**AEAD**: cifrado autenticado con datos asociados. **Nonce**: número de un solo uso por clave. **Etiqueta**: comprobante de integridad. **Entropía**: incertidumbre real de un valor.

## Criterios de aceptación

Descifras con la clave autorizada, demuestras cuatro rechazos distintos y explicas la política de nonces elegida.

## Fuentes primarias

- [NIST SP 800-38D, GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final) (final; revisión en preparación)
- [FIPS 197, AES](https://csrc.nist.gov/pubs/fips/197/final)
- [RFC 8439](https://datatracker.ietf.org/doc/rfc8439/)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Node.js · Crypto](https://nodejs.org/api/crypto.html)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 01](01-hashes-y-autenticacion.md) · [➡️ 03 · Híbrido y derivación](03-hibrido-y-derivacion.md)
