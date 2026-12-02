# 05 · Seguridad de contratos con OWASP

> [⬅️ Índice](README.md) · **Práctica:** CA10 · **Clases:** 13–14, 17–24, 31–32

## En palabras sencillas

Un contrato es una caja de dinero con reglas públicas: cualquiera puede probar a romperlas. Revisarlo no es marcar casillas, sino **demostrar** con pruebas que cada regla se cumple.

## Definición formal

Una **invariante** es un predicado `I(s)` que debe cumplirse en todo estado alcanzable `s`:

```text
I(s0) es verdadero  y  para toda transición t:  I(s) ⇒ I(t(s))
```

`s0` es el estado inicial y `t(s)` el estado tras ejecutar `t`. El *fuzzing* busca contraejemplos; la **verificación formal** intenta demostrarlo para todos los casos, dentro de un modelo y unos supuestos.

```mermaid
flowchart LR
  R["requisito SCSVS"] --> W["debilidad SCWE"] --> T["prueba SCSTG o Foundry"] --> E["evidencia con commit"] --> C["conclusión y riesgo residual"]
```

## Las tres piezas del proyecto OWASP SCS

| Pieza | Para qué | Estado observado (2026-12-02) |
|---|---|---|
| SCSVS | requisitos | proyecto en incubación; última publicación etiquetada v0.0.1 (borrador) |
| SCWE | enumeración de debilidades | rotulada v1.0 pero en desarrollo activo; los identificadores pueden cambiar |
| SCSTG | guía de pruebas | contenido en beta y v1 mezclados |

Se usan como **fuente de requisitos y vocabulario**, no como certificación.

## Mapa de amenazas y dónde se practican

| Amenaza | Defensa a demostrar | Dónde en el repositorio |
|---|---|---|
| Reentrancy | efectos antes de interacciones, guardas | `security-challenges` |
| Control de acceso | roles mínimos, transferencia en dos pasos | `DocumentRegistry`, clases 17–18 |
| Replay y firmas | dominio, nonce, plazo, `s` bajo | `DocumentRegistry.registerWithSignature` |
| Separación de dominios | cadena y contrato en el separador | unidad 04 |
| Oráculos | varias fuentes, antigüedad, límites | clases 21–22 |
| Aleatoriedad | no usar `block.timestamp` ni hashes de bloque como sorteo de valor | clases 19–20 |
| MEV | límites de deslizamiento, compromiso-revelación | clases 31–32 |
| Manipulación económica | precio resistente, simulación de préstamos relámpago | clases 39–40 |
| Actualización | proxy, almacenamiento compatible, autoridad | clases 31–32 |
| Puentes | verificación de mensajes, límites, pausa | clases 27–28 |
| Gobernanza | instantáneas de voto, demora (*timelock*) | clases 23–24 |
| Multisig | umbral, rotación de firmantes, verificación del contenido firmado | unidad 10 |

## Práctica CA10 · Revisión con evidencia

```bash
pnpm lab:ca10
```

`evaluar(filas)` recibe controles con `grupo`, `control`, `estado` y `evidencia`, `severidad` o `motivo`. Devuelve `problemas`, `abiertos`, `sinCobertura` y `liberable`.

**Reglas:** «cumple» exige evidencia; «no aplica» exige motivo; un hallazgo alto o crítico abierto bloquea la entrega.

**Salida esperada del ejemplo:** un hallazgo abierto de severidad media, grupos sin cobertura listados y `liberable: true`. Lee `sinCobertura`: «liberable» no significa «revisado por completo».

**Pruebas:** casos positivo, sin evidencia, hallazgo alto y grupo inexistente. Las pruebas Foundry del registro cubren emisor no autorizado, suplantación, repetición, vencimiento, otra cadena, firma maleable e historial que solo crece.

```bash
cd projects/proteccion-documental
forge install foundry-rs/forge-std
forge test -vv
```

Foundry es un requisito adicional solo para los contratos; en CI se ejecuta junto con Slither.

## Ejercicios

1. Escribe la invariante «una versión registrada nunca cambia su compromiso» como prueba de propiedad.
2. Toma un reto de `security-challenges`, clasifica la debilidad con SCWE y guarda la evidencia antes y después.
3. ¿Qué no cubre Slither?

<details><summary>Soluciones</summary>

1. Está en `testFuzz_HistoryIsAppendOnly`; una versión con estado usaría `invariant_`.
2. La respuesta depende del reto: debe incluir commit, comando, salida y riesgo residual.
3. Lógica de negocio, incentivos económicos, claves y procesos fuera del código.

</details>

## Errores frecuentes

Confundir cobertura de líneas con seguridad; probar solo el camino feliz; silenciar avisos del analizador sin justificar.

## Límites de seguridad

Todos los ejercicios son locales. Está prohibido probar contra contratos, redes o servicios de terceros sin autorización escrita. Una prueba formal vale solo para su especificación.

## Casos reales

Reentrancy en The DAO (2016) y fallos de verificación de mensajes en puentes (clases 27–28).

## Glosario breve

**Invariante**, **fuzzing**, **timelock** (demora obligatoria), **MEV** (valor extraíble al ordenar transacciones).

## Criterios de aceptación

Cada control marcado como cumplido apunta a una prueba que se puede ejecutar.

## Fuentes primarias

- [OWASP SCSVS](https://scs.owasp.org/SCSVS/) · [SCWE](https://scs.owasp.org/SCWE/) · [SCSTG](https://scs.owasp.org/SCSTG/)
- [OWASP ASVS 5.0](https://github.com/OWASP/ASVS/releases) · [OWASP MASVS](https://mas.owasp.org/MASVS/)
- [Solidity · Consideraciones de seguridad](https://docs.soliditylang.org/en/latest/security-considerations.html)
- [Foundry Book](https://book.getfoundry.sh/)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 04](04-firmas-y-repeticion.md) · [➡️ 06 · Privacidad](06-privacidad.md)
