# 06 · Privacidad: datos fuera de la cadena, ZK y cifrado homomórfico

> [⬅️ Índice](README.md) · **Prácticas:** CA11, CA12 · **Clases:** 29–30, 35, 49–50

## En palabras sencillas

Lo publicado en una cadena no se puede borrar. Por eso el documento se guarda cifrado **fuera** y en la cadena queda solo un compromiso. El cifrado homomórfico permite hacer cuentas sobre datos cifrados; las pruebas de conocimiento cero permiten demostrar algo sin mostrar el porqué.

## Definición formal

**Compromiso:** `C = H(dominio ‖ sal ‖ documento)`, que debe ser *vinculante* (no hallar otro documento con igual `C`) y *ocultador* (no deducir el documento, lo que exige una sal aleatoria y secreta).

**Paillier** (homomórfico aditivo):

```text
n = p·q
c = (1 + n)^m · r^n  mod n²
Dec(c1 · c2 mod n²) = m1 + m2  mod n
```

`p`, `q` son primos secretos; `n` la parte pública; `m` el mensaje con `0 ≤ m < n`; `r` azar coprimo con `n`; `c` el cifrado. Como `(1+n)^m = 1 + m·n mod n²`, el código usa esa forma.

```mermaid
flowchart TD
  D["Documento"] --> C["cifrar fuera de la cadena"]
  D --> H["compromiso con sal"] --> BC["cadena pública"]
  C --> S["almacén controlado"]
  K["clave en KMS"] -->|"destruir"| X["borrado criptográfico"]
```

## Qué resuelve cada técnica

| Técnica | Oculta | Permite | No resuelve |
|---|---|---|---|
| Cifrado y almacén externo | contenido | borrar la clave | metadatos y disponibilidad |
| Prueba ZK (zk-SNARK, zk-STARK) | el testigo | verificar un enunciado | que los datos de entrada sean ciertos |
| Cifrado homomórfico | operandos | calcular sin descifrar | integridad ni control de resultados |
| MPC | entradas de cada parte | calcular en conjunto | colusión sobre el umbral |

**zk-SNARK**: pruebas muy cortas; muchas construcciones requieren una ceremonia de configuración (*trusted setup*). **zk-STARK**: configuración transparente y basada en hashes, con pruebas más grandes. Se estudian en las clases 29–30; aquí no se añade un probador propio para no introducir una cadena de herramientas pesada ni circuitos que parezcan seguros sin serlo.

**Cifrado completamente homomórfico (FHE)** admite sumas y multiplicaciones arbitrarias, con costos altos. Paillier es solo **parcialmente** homomórfico y sirve para entender la idea.

## Práctica CA11 · Datos fuera de la cadena

```bash
pnpm lab:ca11
```

`crearAlmacen()` devuelve `guardar(id, documento)`, `leer(id)`, `destruirClave(id)`, `alterar(id)` y el mapa `publico`. **Salida esperada:** el texto, su compromiso y luego «clave destruida o inexistente».

**Pruebas:** lectura correcta, alteración rechazada, lectura imposible tras destruir la clave y compromisos distintos para documentos iguales con sal distinta.

## Práctica CA12 · Paillier

```bash
pnpm lab:ca12
```

> ⚠️ **Demostración educativa.** Primos de cinco cifras, implementación propia y sin tiempo constante. Se contrasta con las identidades algebraicas del esquema; no existen vectores oficiales para estos parámetros. No usar con datos reales.

| Función | Argumentos | Resultado |
|---|---|---|
| `claves(p, q)` | dos primos | `{ publica, privada }` |
| `cifrar(publica, m, r)` | mensaje `BigInt` | cifrado |
| `sumarCifrados(publica, a, b)` | dos cifrados | cifrado de la suma |
| `escalar(publica, c, k)` | cifrado y constante | cifrado de `k·m` |
| `descifrar(privada, c)` | cifrado | mensaje |

**Salida esperada:** `200n`.

**Pruebas:** suma y escalado correctos, cifrados aleatorizados, rechazo de mensajes fuera de rango y demostración de que no hay integridad.

## Ejercicios

1. ¿Por qué publicar `SHA-256(RUT)` sin sal no protege el dato?
2. ¿El borrado criptográfico cumple por sí solo una obligación de supresión?
3. Con `n` de la práctica, ¿qué pasa al sumar dos valores cuya suma supera `n`?

<details><summary>Soluciones</summary>

1. El espacio de identificadores es pequeño y se puede enumerar.
2. No necesariamente: depende de la norma aplicable, de las copias existentes y de los metadatos. Es una medida técnica, no un dictamen jurídico.
3. Se reduce `mod n`: el resultado «da la vuelta».

</details>

## Errores frecuentes

Subir datos personales «cifrados» a la cadena (el cifrado de hoy puede no resistir mañana); reutilizar la sal; creer que ZK vuelve privada toda la transacción.

## Límites de seguridad

Persisten metadatos: tiempos, tamaños, direcciones y relaciones. Un compromiso no prueba que el documento sea verdadero.

## Casos reales

Credenciales verificables con divulgación selectiva y registros de integridad documental.

## Glosario breve

**Testigo**: dato secreto que sustenta una prueba. **Ceremonia**: generación colaborativa de parámetros. **Borrado criptográfico**: destruir la clave para inutilizar el cifrado.

## Criterios de aceptación

Justificas qué queda público, qué cifrado y quién puede borrar la clave.

## Fuentes primarias

- [NIST IR 8202](https://csrc.nist.gov/pubs/ir/8202/final)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Paillier, *Public-Key Cryptosystems Based on Composite Degree Residuosity Classes*](https://link.springer.com/chapter/10.1007/3-540-48910-X_16)
- [Ethereum · Pruebas de conocimiento cero](https://ethereum.org/en/zero-knowledge-proofs/)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 05](05-contratos-y-owasp.md) · [➡️ 07 · Poscuántica](07-poscuantica.md)
