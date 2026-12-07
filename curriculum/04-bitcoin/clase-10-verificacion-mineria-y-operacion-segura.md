# Clase 10 · Verificación, minería y operación segura

> **Clase independiente 10 de 66** · **Nivel:** Intermedio · **Fuente base:** *Mastering Bitcoin* (Antonopoulos) y *Mastering the Lightning Network* (Antonopoulos, Osuntokun, Pickhardt)
>
> [⬅️ Clase anterior](../04-bitcoin/clase-09-utxo-y-anatomia-de-una-transaccion.md) · [📚 Índice de las 66 clases](../README.md) · [🗂️ Mapa del tema](README.md) · [➡️ Clase siguiente](../05-ethereum-evm/clase-11-cuentas-estado-y-transacciones-ethereum.md)

## Punto de partida

**Pregunta guía:** ¿Qué comprueba un nodo propio y qué delega un cliente ligero?

**Caso que abre la clase:** Un comercio decide cuántas confirmaciones exigir según importe y riesgo.

El estudiante genera bloques y observa cómo una operación acumula confirmaciones. Después ajusta una política de aceptación según valor, amenaza y tolerancia a reorganizaciones.

## Trabajo práctico

**Método propio:** laboratorio regtest con política de riesgo.

**Actividad:** Generar bloques, observar confirmaciones y provocar gasto de cambio en regtest.

Trabaja en entorno local, regtest, signet o testnet según corresponda. Conserva entradas, comandos, salidas y bloque o instante de corte. Una captura aislada no demuestra reproducibilidad.

## Fundamentos que sostienen la respuesta

1. **full node y SPV.** En esta clase delimita qué objeto o relación estamos observando antes de sacar conclusiones. Localízalo explícitamente en «Un comercio decide cuántas confirmaciones exigir según importe y riesgo.» y anota qué dato faltaría para refutar tu lectura.
2. **mempool, confirmaciones y reorganización.** En esta clase explica el mecanismo que conecta la situación inicial con el cambio observable. Localízalo explícitamente en «Un comercio decide cuántas confirmaciones exigir según importe y riesgo.» y anota qué dato faltaría para refutar tu lectura.
3. **emisión, dificultad y Lightning.** En esta clase permite contrastar el resultado y formular el límite de la evidencia. Localízalo explícitamente en «Un comercio decide cuántas confirmaciones exigir según importe y riesgo.» y anota qué dato faltaría para refutar tu lectura.

### Emisión: halvings y el límite de 21 millones

El subsidio por bloque se reduce a la mitad cada 210 000 bloques (≈ 4 años): 50 BTC en 2009, 25 tras el halving de noviembre de 2012, 12,5 en julio de 2016, 6,25 en mayo de 2020 y **3,125 BTC desde abril de 2024**, el subsidio vigente. El siguiente halving se espera hacia 2028.

Como cada término de la serie es la mitad del anterior, la suma converge: 210 000 × 50 × (1 + 1/2 + 1/4 + …) ≈ 21 millones de BTC, que nunca se alcanzan exactamente por el redondeo a satoshis. Más del 94 % del suministro ya fue emitido; la emisión restante se extiende hasta aproximadamente el año 2140, cuando la seguridad dependerá solo de las comisiones.

### Historia cultural de Bitcoin: del bloque génesis a las guerras del tamaño de bloque

<!-- clase:10 -->

La clase 1 presentó los antecedentes cypherpunk. Aquí interesa qué hizo la comunidad una vez que la red existía, porque **las reglas que verifica tu nodo son también el resultado de conflictos sociales**.

| Fecha | Hito | Qué es verificable | Qué significado le dio la comunidad |
|---|---|---|---|
| 3 de enero de 2009 | Bloque génesis | Su coinbase contiene el titular de *The Times* sobre un segundo rescate bancario | Se lee como sello de fecha y como crítica al sistema financiero; la segunda lectura es interpretación |
| Enero de 2009 | Primera transferencia a Hal Finney | Está en la cadena | Mito fundacional de la comunidad técnica |
| 22 de mayo de 2010 | Dos pizzas por 10.000 BTC | Intercambio documentado en el foro | *Pizza Day*: relato sobre adopción, y también sobre arrepentirse de gastar |
| 2010–2011 | Satoshi se retira | Cesan sus mensajes públicos | La ausencia de fundador se vuelve argumento de neutralidad |
| Diciembre de 2013 | Hilo *I AM HODLING* | La errata está publicada | Nace una ética de aguantar (clase 2) |
| 2014 | Colapso de Mt. Gox | Quiebra de un intercambio custodial | Refuerza la consigna de autocustodia |
| 2015–2017 | Disputa por el tamaño de bloque | BIP, versiones de software y bloques minados | Dos ideas de lo que Bitcoin debía ser |

```mermaid
timeline
  title De red nueva a comunidades enfrentadas
  2009 : Bloque génesis
  2010 : Pizza Day
  2013 : HODL
  2014 : Colapso de Mt. Gox
  2015 : Empieza la disputa del bloque
  2017 : SegWit : Bitcoin Cash : Se suspende SegWit2x
```

**La disputa del tamaño de bloque** es el mejor caso para ver cultura dentro de la tecnología. El límite de aproximadamente 1 MB restringía cuántas transacciones cabían.

| Postura | Argumento principal | Riesgo que priorizaba |
|---|---|---|
| Bloques mayores | Comisiones bajas para usarlo como medio de pago | Perder utilidad y usuarios |
| Bloques contenidos y capas superiores | Mantener barato validar con un nodo propio; escalar con SegWit y canales | Centralizar la validación |

El desenlace no fue una votación única. SegWit se activó en agosto de 2017, después de una campaña de usuarios que anunciaban que sus nodos exigirían la señal (BIP 148). El 1 de agosto de 2017 una parte bifurcó la cadena y creó Bitcoin Cash con bloques mayores. En noviembre se suspendió SegWit2x, un acuerdo entre empresas y mineros que preveía ampliar el bloque. Una interpretación extendida es que quedó demostrado que mineros y empresas no pueden imponer solos las reglas; es una lectura de un episodio, no una ley general, y otros participantes lo explican por incentivos de mercado y coordinación.

```mermaid
flowchart TD
  P["Propuesta de cambio de reglas"] --> D{"¿Quién la ejecuta?"}
  D --> N["Nodos: validan o rechazan"]
  D --> M["Mineros: producen bloques"]
  D --> E["Intercambios y servicios: deciden qué llamar BTC"]
  D --> U["Usuarios y mercado: dan valor"]
  N & M & E & U --> R{"¿Convergen?"}
  R -->|sí| A["Actualización adoptada"]
  R -->|no| F["Bifurcación: dos historias, dos comunidades"]
```

**Soft fork y hard fork** (clases 7–8) describen compatibilidad técnica, no legitimidad. Qué rama conserva el nombre, la liquidez y la atención es un resultado social que ningún algoritmo decide.

**Maximalismo.** El argumento fuerte de quien solo defiende Bitcoin es técnico y económico: prioridad a la estabilidad de reglas, validación barata, emisión predecible y efecto de red monetario. Su forma tribal descalifica cualquier otra cosa sin examinarla. Evalúa el primero con evidencia; reconoce la segunda como identidad.

> 🧪 **Ejercicio.** Para la disputa de 2017, construye una tabla con actor, preferencia, poder real (validar, producir, listar, comprar) y coste de perder. Señala qué filas puedes sustentar con datos on-chain o documentos y cuáles son reconstrucciones. Concluye por qué «manda quien tiene más hash» es una explicación incompleta.

### Qué verifica realmente un nodo

Un nodo completo recibe bloques y transacciones, ejecuta las reglas de consenso y rechaza por sí mismo lo inválido. No pregunta a un explorador cuál es el saldo: deriva el estado desde el historial que validó. Un cliente ligero reduce costo al verificar encabezados y pruebas, pero depende de pares o servidores para descubrir transacciones relevantes. Esa diferencia no vuelve inútil al cliente ligero; obliga a declarar el modelo de confianza.

La política de confirmaciones conecta amenaza y operación. Una transacción en mempool puede ser reemplazada o desaparecer; una incluida puede quedar fuera por reorganización. El riesgo depende del valor, la capacidad adversarial, la latencia tolerable y la posibilidad de revertir el servicio entregado. «Seis confirmaciones» es una decisión conservadora frecuente, no una constante que el protocolo garantice para todo pago.

### Wallets dentro del problema

La operación segura conecta wallet y nodo: transmitir no equivale a confirmar. La política declara qué verifica localmente y qué delega a proveedores o clientes ligeros.

## Gráfico pedagógico

Recorre el gráfico en voz alta: identifica supuestos, transformaciones y el punto exacto donde aparece evidencia.

```mermaid
flowchart TB
  F["Hecho observable"] --> I["Interpretar con full node y SPV"]
  I --> H["Hipótesis usando mempool, confirmaciones y reorganización"]
  H --> V["Verificar mediante emisión, dificultad y Lightning"]
  V --> C["Conclusión proporcional"]
```

## Errores que esta clase corrige

- Tratar **full node y SPV** como una etiqueta suficiente, sin identificar actores, dato y frontera.
- Usar **mempool, confirmaciones y reorganización** como explicación aunque el caso no aporte la evidencia necesaria.
- Dar por respondido «¿Qué comprueba un nodo propio y qué delega un cliente ligero?» sin contrastar **emisión, dificultad y Lightning**.

Vuelve al caso inicial, elige el error más peligroso y describe una comprobación concreta que lo detectaría.

## Demostración de aprendizaje

**Entregable:** Política de aceptación que relacione amenaza, monto y profundidad.

**Comprobación formativa:** ¿Por qué seis confirmaciones son una política y no una constante universal del protocolo?

Para aprobar debes conectar el hecho observado con el concepto correcto, descartar al menos una interpretación alternativa y redactar una conclusión cuyo alcance no exceda la prueba.

## Criptografía aplicada en esta clase

El nodo verifica firmas y reglas por sí mismo; protege además su RPC. Distingue regla de consenso de política de retransmisión al hablar de maleabilidad.

Profundiza en la [unidad 04 de criptografía aplicada](../../criptografia-aplicada/04-firmas-y-repeticion.md).

## Fuentes para comprobar y ampliar

- Antonopoulos, *Mastering Bitcoin*, 3.ª ed., cap. sobre transacciones y UTXO — <https://github.com/bitcoinbook/bitcoinbook>
- Antonopoulos, Osuntokun y Pickhardt, *Mastering the Lightning Network*, cap. introductorio — <https://github.com/lnbook/lnbook>
- Fuente primaria: whitepaper de Bitcoin — <https://bitcoin.org/bitcoin.pdf>
- Fuente primaria: repositorio de BIPs — <https://github.com/bitcoin/bips>
- BIP 141, *Segregated Witness* — <https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki>
- BIP 148, activación obligatoria de SegWit por los usuarios — <https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki>
- GameKyuubi, *I AM HODLING* (fuente primaria del término, 2013) — <https://bitcointalk.org/index.php?topic=375643.0>

Consulta además la [bibliografía razonada](../../docs/bibliografia.md), que declara procedencia y uso.

## Cierre de la clase

Responde otra vez la pregunta guía sin mirar notas. Si tu respuesta no menciona evidencia, supuesto y límite, todavía describe el tema pero no lo domina. Continúa solo cuando otra persona pueda reproducir tu entregable.
