# 10 · Custodia, autorización y evidencia

> [⬅️ Índice](README.md) · **Prácticas:** CA17, CA19, CA20 · **Clases:** 39–48, 51–66

## En palabras sencillas

Para mover fondos de una institución no debe bastar una persona ni un equipo. Se reparte la capacidad de firmar, se escriben reglas sobre **qué** se puede firmar y se guarda una bitácora que delate si alguien la retoca.

## Definición formal

**Shamir** reparte un secreto `s` como puntos de un polinomio de grado `t − 1`:

```text
f(x) = s + a1·x + … + a(t−1)·x^(t−1)   (mod q)
s = f(0) = Σ λ_i · f(x_i)
```

`t` es el umbral, `a_i` coeficientes aleatorios, `x_i` el identificador de la parte, `f(x_i)` su fragmento, `λ_i` los coeficientes de Lagrange y `q` el orden del grupo.

En una **firma umbral (TSS)** como FROST las partes calculan fracciones de la firma y el secreto **nunca se reconstruye** al firmar:

```text
z = Σ z_i        verificación: z·G = R + c·Y
```

`z_i` es la firma parcial, `R` el compromiso conjunto de nonces, `c` el desafío y `Y` la clave pública del grupo.

## No confundir

| Mecanismo | Dónde se aplica el umbral | Se ve en la cadena |
|---|---|---|
| Reparto de secretos | al reconstruir la clave | no |
| Firma umbral (TSS/MPC) | al firmar | normalmente una sola firma |
| Multisig | reglas del script o contrato | sí |
| Política de autorización | antes de pedir la firma | no necesariamente |

```mermaid
flowchart LR
  S["solicitud"] --> P{"política: destino, monto, plazo, roles, demora"}
  P -->|"rechaza"| X["bitácora"]
  P -->|"autoriza"| F["firmantes 2 de 3"]
  F --> SIG["una firma"] --> RED["red de laboratorio"]
  P --> X
  RED --> X
```

## Operaciones financieras, tokenización y exchanges

- **DeFi y mercados:** límites por operación, precio máximo y plazo forman parte de lo que se autoriza.
- **Tokenización:** quien puede emitir, congelar o actualizar el contrato es un firmante crítico.
- **Exchanges:** wallets calientes con límites bajos, frías con demora; el libro interno no es la cadena (clases 59–62).
- **Pruebas de reservas:** una raíz Merkle y firmas de control acreditan inclusión y control en un instante, no solvencia (clases 63–64).
- **Identidad:** una firma prueba control de una clave; la identidad exige una credencial emitida por alguien en quien se confía.

## Prácticas

```bash
pnpm lab:ca17   # firma umbral 2 de 3
pnpm lab:ca19   # política de autorización
pnpm lab:ca20   # evidencia verificable
```

| Función | Argumentos | Resultado |
|---|---|---|
| `repartir(min, max)` | umbral y total | paquete público y fragmentos |
| `firmarEnGrupo(publico, firmantes, mensaje)` | al menos `min` partes | una firma de 64 bytes compatible con BIP 340 |
| `crearPolitica({...})` | aprobadores, destinos, límite, umbral de demora y demora | `evaluar(orden, solicitante, aprobaciones, ahora)` |
| `anexar(bitacora, hecho)` / `sellarBitacora(b, clave)` | | bitácora encadenada / firma |
| `verificar(bitacora, sello, clavePublica)` | | `íntegra` o el motivo |

**Salida esperada:** «2 de 3 verifica: true», «1 de 3: no alcanza el umbral», `autorizada` e «íntegra · sello no corresponde».

> ⚠️ CA17 usa un **repartidor de confianza**, que conoce el secreto al crearlo. La generación distribuida (DKG), la autenticación entre partes, el aislamiento de equipos y la resistencia a una parte maliciosa requieren diseño y auditoría aparte.

**Pruebas:** las tres combinaciones 2 de 3; una parte insuficiente; firma de otro grupo; destino, monto, plazo, roles, autoaprobación, demora y repetición; edición y recorte de la bitácora.

## Evidencia forense

Registra hecho, fuente, instante y procedencia; encadena, firma la **cabeza y la longitud** y publica la cabeza en un lugar independiente. Sin ese ancla, quien controla la clave de sello puede reescribir toda la historia.

## Ejercicios

1. Con 3 de 5, ¿cuántas partes puede perder la organización? ¿Cuántas comprometidas tolera?
2. La orden se aprueba pero la pantalla del firmante muestra otra cosa. ¿Qué control falta?
3. ¿Qué prueba y qué no prueba un `txid` en un informe?

<details><summary>Soluciones</summary>

1. Puede perder 2; tolera 2 comprometidas sin que puedan firmar (3 sí podrían).
2. Verificación independiente del contenido que se firma (dispositivo y simulación), no solo del identificador.
3. Prueba que esa transacción existe en una cadena observada; no prueba identidad, intención ni propiedad.

</details>

## Errores frecuentes

Todos los fragmentos en la misma nube; aprobar identificadores sin ver el contenido; creer que MPC elimina el riesgo interno; atribuir direcciones a personas por heurística.

## Límites de seguridad

La criptografía umbral no corrige una política mala ni un proceso de aprobación engañado.

## Casos reales

La especialización estudia [custodia y políticas de firma](../especializacion-seguridad-custodia/README.md) y un incidente real separando hechos, hipótesis y desconocidos.

## Glosario breve

**TSS**, **MPC**, **DKG**, **cuórum**, **segregación de funciones**, **cadena de custodia**.

## Criterios de aceptación

Demuestras umbral, rechazo por política y detección de alteración, y declaras el riesgo residual.

## Fuentes primarias

- [RFC 9591, FROST](https://datatracker.ietf.org/doc/rfc9591/)
- [BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki)
- [Shamir, *How to share a secret*](https://dl.acm.org/doi/10.1145/359168.359176)
- [OWASP Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 09](09-claves-y-respaldos.md) · [🏁 Proyecto integrador](../projects/proteccion-documental/README.md)
