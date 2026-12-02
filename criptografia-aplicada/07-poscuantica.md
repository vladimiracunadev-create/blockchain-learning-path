# 07 · Criptografía poscuántica y agilidad criptográfica

> [⬅️ Índice](README.md) · **Práctica:** CA13 · **Clases:** 25–32, 38

## En palabras sencillas

Un ordenador cuántico grande rompería las firmas y acuerdos de claves actuales de curva elíptica y RSA. Hay estándares nuevos, pero **no se enchufan solos** en Bitcoin ni en Ethereum: cambiarían reglas de consenso, tamaños y billeteras.

## Definición formal

El algoritmo de **Shor** resuelve el logaritmo discreto: dado `P = d·G`, recupera `d` en tiempo polinómico. **Grover** acelera cuadráticamente una búsqueda: de `2^n` a cerca de `2^(n/2)`.

**ML-KEM** y **ML-DSA** se apoyan en problemas de retículas. La idea (*Learning With Errors*):

```text
b = A·s + e  (mod q)
```

`A` es una matriz pública, `s` un vector secreto, `e` un error pequeño, `q` un primo y `b` el valor público. Sin el error se despeja `s` con álgebra lineal; con él se cree difícil incluso para un adversario cuántico. Es una **suposición**, no una demostración.

**SLH-DSA** basa su seguridad en funciones hash.

## Estándares y estado

| Estándar | Algoritmo | Uso | Estado (2026-12-02) |
|---|---|---|---|
| FIPS 203 | ML-KEM | encapsulado de claves | final (2024-08-13) |
| FIPS 204 | ML-DSA | firma | final (2024-08-13, con nota de errata) |
| FIPS 205 | SLH-DSA | firma basada en hash | final (2024-08-13) |
| FIPS 206 | FN-DSA | firma compacta | sin publicación verificada |
| NIST IR 8547 | transición | planificación | final (2026-10-27) |

## Tamaños que cambian el diseño

| Esquema | Clave pública | Firma o cápsula |
|---|---:|---:|
| ECDSA secp256k1 | 33 B | 64 B |
| ML-DSA-65 | 1 952 B | 3 309 B |
| SLH-DSA-SHA2-128f | 32 B | 17 088 B |
| ML-KEM-768 | 1 184 B | 1 088 B |

```mermaid
flowchart LR
  I["Inventario de usos criptográficos"] --> R["Priorizar por vida útil del dato"]
  R --> A["Interfaz con versión de algoritmo"]
  A --> H["Fase híbrida"] --> M["Migrar y retirar"]
```

## Agilidad criptográfica

Es poder cambiar de algoritmo sin rediseñar el sistema: cada sobre y firma declara **versión y algoritmo**, el verificador mantiene una **lista permitida** (nunca acepta el que el atacante proponga) y existe un plan para re-proteger datos antiguos. El riesgo «recopilar ahora, descifrar después» afecta a la confidencialidad de larga vida.

## Práctica CA13

```bash
pnpm lab:ca13
```

| Función | Argumentos | Resultado |
|---|---|---|
| `kem()` | ninguno | par, cápsula y secretos de ambos lados |
| `secretoHibrido(clasico, poscuantico, transcripcion)` | dos secretos y contexto | 32 bytes |
| `intercambioHibrido()` | ninguno | secretos de Alicia y Benito |
| `medirFirma(nombre, mensaje)` | `ML-DSA-65` o `SLH-DSA-SHA2-128f` | tamaños y verificaciones |

**Salida esperada:** «Secreto híbrido coincide: true» y una tabla con los tamaños anteriores.

**Pruebas:** secretos coincidentes, tamaños de FIPS 203–205, rechazo de mensaje alterado y dependencia del híbrido respecto de ambos secretos y la transcripción. Las pruebas comprueban tamaños y comportamiento; **no** ejecutan los vectores ACVP del NIST, que son responsabilidad de la biblioteca.

El híbrido mostrado es didáctico: los protocolos reales fijan su combinador en una especificación.

## Ejercicios

1. ¿Qué dato de tu sistema debe seguir secreto dentro de 15 años?
2. Estima cuánto crece una transacción si la firma pasa de 64 a 3 309 bytes y se añade la clave pública.
3. ¿Qué protege hoy a una dirección cuya clave pública nunca se reveló?

<details><summary>Soluciones</summary>

1. Respuesta propia; justifica la prioridad de migración.
2. Más de 5 KB por firma y clave: afecta comisiones y capacidad.
3. Solo se publica una huella de la clave; la protección se pierde al revelarla al gastar. No es una estrategia de migración.

</details>

## Errores frecuentes

Decir «poscuántico» por usar claves largas de curva elíptica; sustituir algoritmos clásicos sin fase híbrida; presentar ML-DSA como compatible con Ethereum.

## Límites de seguridad

La biblioteca usada es JavaScript y no garantiza resistencia a canales laterales. No hay fecha cierta para un ordenador cuántico criptográficamente relevante.

## Casos reales

Protocolos de transporte y mensajería ya despliegan intercambios híbridos; en cadenas públicas la migración sigue en propuesta y debate.

## Glosario breve

**KEM**, **retícula**, **híbrido**, **agilidad criptográfica**.

## Criterios de aceptación

Entregas un inventario de usos criptográficos con prioridad y plan de migración, distinguiendo estándar de propuesta.

## Fuentes primarias

- [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final)
- [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final)
- [NIST · Proyecto de criptografía poscuántica](https://csrc.nist.gov/projects/post-quantum-cryptography)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 06](06-privacidad.md) · [➡️ 08 · Comunicaciones](08-comunicaciones.md)
