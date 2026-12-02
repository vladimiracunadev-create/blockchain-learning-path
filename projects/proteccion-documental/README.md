# 🏁 Proyecto integrador · Protección documental con blockchain

> [🔐 Criptografía aplicada](../../criptografia-aplicada/README.md) · [🎓 Capstone custodial](../../capstone/README.md) · [🏠 Programa](../../README.md)

Complementa el caso custodial del capstone; **no lo sustituye**. Todo es sintético y local.

## En palabras sencillas

Guardas un expediente cifrado en tu almacén, apuntas en la cadena una huella que no revela su contenido y entregas copias cifradas solo a quien está autorizado.

```mermaid
sequenceDiagram
  participant E as Emisor
  participant B as Bóveda
  participant K as KMS simulado
  participant C as Registro en cadena
  participant L as Lector
  E->>B: documento sintético
  B->>K: envolver clave de datos
  B->>B: cifrar y guardar fuera de la cadena
  B->>C: compromiso con sal
  L->>B: solicita
  B->>B: comprobar permiso e integridad
  B->>L: copia cifrada con HPKE
  B->>B: anotar en bitácora firmada
```

## Qué demuestra y dónde

| Requisito | Implementación | Prueba |
|---|---|---|
| Cifrado autenticado | AES-256-GCM, una DEK por versión | `caso.test.mjs` |
| Almacenamiento fuera de la cadena | mapa `almacen` | idem |
| Protección de claves | KMS simulado con KEK | idem |
| Compromiso en cadena | `src/DocumentRegistry.sol` | `test/DocumentRegistry.t.sol` |
| Integridad y rechazo de alteración | compromiso y etiqueta | ambas |
| Autorización para descifrar | lista de lectores y HPKE | `caso.test.mjs` |
| Auditoría y trazabilidad | bitácora encadenada y firmada | idem |
| Rotación | `rotarKek()` | idem |
| Recuperación | `respaldar()` y `recuperar()` | idem |

## Ejecutar

```bash
pnpm lab:documentos
node --test projects/proteccion-documental/caso.test.mjs
```

Contrato (requiere Foundry):

```bash
cd projects/proteccion-documental
forge install foundry-rs/forge-std
forge test -vv
```

**Salida esperada de `pnpm lab:documentos`:** Ana lee el acta, Beto recibe «lector no autorizado», se muestra un compromiso de 64 caracteres, la recuperación es `true`, el documento alterado se rechaza y la bitácora queda `íntegra`.

## Decisiones de diseño

- El flujo de Node usa un **registro en memoria** con las mismas reglas esenciales que el contrato; no despliega ni envía transacciones.
- En la cadena solo van un identificador opaco y un compromiso con sal. Un identificador real no debe ser derivable de datos personales.
- La sal vive fuera de la cadena; sin ella no se puede adivinar el documento por enumeración.
- Las claves de firma de auditoría y las de cifrado son distintas.
- El respaldo conserva los documentos; permisos, bitácora y claves de la bóveda anterior no se restauran. Una recuperación **nueva** genera compromisos nuevos: en un sistema real habría que respaldar también las sales y comprobar contra el registro original.

## Hallazgos de Slither revisados

| Detector | Dónde | Decisión |
|---|---|---|
| `missing-zero-check` | `transferAdmin` | intencionado: proponer la dirección cero cancela un cambio pendiente y nadie puede aceptarlo |
| `timestamp` | plazo de `registerWithSignature` | aceptado: un desfase de segundos del bloque no es relevante para un vencimiento |

## Ejercicios

1. Respalda también las sales y exige que la recuperación coincida con el compromiso original.
2. Añade caducidad a las autorizaciones.
3. Haz que la revocación quede registrada en el contrato y discute qué metadatos revela.

<details><summary>Orientación</summary>

1. Incluye `sal` en el contenido cifrado del respaldo y compara con `registro.consultar`.
2. Guarda `vence` junto a la clave pública y comprueba el reloj inyectado.
3. Revela cuándo y sobre qué documento cambió el acceso; evalúa si hace falta publicarlo.

</details>

## Límites

Revocar no borra las copias que un lector ya descifró. El KMS es un objeto en memoria. El contrato no está auditado. Ver [amenazas residuales](../../criptografia-aplicada/AMENAZAS-RESIDUALES.md).

## Criterios de aceptación

Las pruebas pasan, no hay datos reales ni claves en el repositorio y puedes explicar cada rechazo.
