# 09 · Claves, respaldos, KMS y HSM

> [⬅️ Índice](README.md) · **Prácticas:** CA15, CA16, CA18 · **Clases:** 33–38, 53

## En palabras sencillas

La seguridad no está en el algoritmo sino en **dónde vive la llave**, quién puede usarla y si puedes recuperarla. Un respaldo que nunca se restauró es una esperanza, no un respaldo.

## Definición formal

**Envelope encryption** (cifrado por sobres):

```text
C   = AEAD(DEK, N1, id, documento)
DEK' = AEAD(KEK, N2, "dek|versión|id", DEK)
almacenar (C, DEK', versión)
```

`DEK` es la clave de datos (una por objeto), `KEK` la clave que envuelve (nunca sale del KMS), `N1` y `N2` nonces y `DEK'` la clave envuelta. Rotar la `KEK` obliga a re-envolver claves pequeñas, no a recifrar todos los datos.

## Estados del ciclo de vida (NIST SP 800-57)

```mermaid
stateDiagram-v2
  [*] --> preactiva
  preactiva --> activa
  activa --> suspendida
  suspendida --> activa
  activa --> desactivada
  activa --> comprometida
  desactivada --> destruida
  comprometida --> destruida
```

Regla: una clave **activa** protege (firma, cifra); una **desactivada** solo procesa lo antiguo (verifica, descifra); cada clave tiene **un solo uso**.

## KMS y HSM

| | KMS | HSM |
|---|---|---|
| Qué es | servicio de gestión de claves y políticas | dispositivo que genera y usa claves dentro de hardware resistente |
| Exporta la clave | según configuración | normalmente no en claro |
| Riesgo residual | permisos mal dados | quien está autorizado puede pedir operaciones maliciosas |

Un HSM protege la clave, no la **decisión** de usarla (ver unidad 10). El KMS de CA16 es un objeto en memoria: sirve para aprender el flujo, no protege nada real.

## Respaldos

Define **RPO** (cuánto dato puedes perder) y **RTO** (cuánto puedes tardar). La frase o clave del respaldo se guarda **separada** del respaldo. Prueba la restauración con calendario y evidencia.

## Prácticas

```bash
pnpm lab:ca15   # respaldo cifrado y restauración
pnpm lab:ca16   # sobres de claves y rotación
pnpm lab:ca18   # estados y separación de usos
```

| Función | Argumentos | Resultado |
|---|---|---|
| `respaldar(datos, frase)` | bytes y frase | versión, sal, sobre y huella |
| `restaurar(respaldo, frase)` | | datos o excepción |
| `crearKms()` | | `rotar`, `envolver`, `desenvolver`, `retirar` |
| `cifrarObjeto(kms, id, datos)` / `descifrarObjeto(kms, registro)` | | registro / datos |
| `reenvolver(kms, registro)` | | misma carga, DEK bajo la KEK actual |
| `transicionar(clave, destino, motivo)` | | clave nueva con historial |
| `permitido(clave, uso, operacion)` | `proteger` o `procesar` | booleano |

**Salida esperada:** CA15 restaura y rechaza la frase equivocada; CA16 imprime «KEK actual: 2»; CA18 muestra que firmar deja de estar permitido y verificar sigue.

**Pruebas:** frase incorrecta, cabecera y cuerpo alterados; rotación sin recifrar; versión retirada inaccesible; DEK que no sirve para otro objeto; transiciones imposibles y sin motivo.

## Ejercicios

1. ¿Qué pasa si retiras la KEK antes de re-envolver?
2. ¿Rotar una clave comprometida protege lo que el atacante ya copió?
3. Diseña una prueba trimestral de restauración con criterio de éxito.

<details><summary>Soluciones</summary>

1. Los objetos quedan ilegibles: primero se re-envuelve, se verifica y luego se retira.
2. No. Rotar protege el futuro; lo copiado y descifrable está expuesto.
3. Restaurar en un entorno aislado, comparar huellas, medir el tiempo contra el RTO y registrar responsable.

</details>

## Errores frecuentes

Claves en el repositorio o en variables registradas; una sola persona con acceso de recuperación; respaldar datos sin respaldar versiones de claves; reutilizar la clave de cifrado para firmar.

## Límites de seguridad

JavaScript no garantiza borrar secretos de memoria. El estado `destruida` del laboratorio es una etiqueta: la destrucción real depende del almacenamiento y sus copias.

## Casos reales

Pérdida de acceso por respaldos incompletos y robos por claves operativas expuestas en servidores o canalizaciones de integración.

## Glosario breve

**DEK**, **KEK**, **KMS**, **HSM**, **RPO**, **RTO**.

## Criterios de aceptación

Entregas inventario de claves con dueño, uso, estado y plan de recuperación probado.

## Fuentes primarias

- [NIST SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) (vigente) · [Rev. 6](https://csrc.nist.gov/pubs/sp/800/57/pt1/r6/ipd) (borrador)
- [OWASP Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 08](08-comunicaciones.md) · [➡️ 10 · Custodia y evidencia](10-custodia-y-evidencia.md)
