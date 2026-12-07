# Clase 1 · Qué problema intenta resolver blockchain

> **Clase independiente 1 de 66** · **Nivel:** Inicial · **Fuente base:** *Mastering Blockchain* (Bashir) y *The Blockchain and the New Architecture of Trust* (Werbach)
>
> [⬅️ Clase anterior](../../README.md) · [📚 Índice de las 66 clases](../README.md) · [🗂️ Mapa del tema](README.md) · [➡️ Clase siguiente](../00-orientacion/clase-02-decidir-y-comunicar-sin-vender-humo.md)

## Punto de partida

**Pregunta guía:** ¿Cuándo un registro compartido necesita consenso y cuándo basta una base de datos?

**Caso que abre la clase:** Una cadena de suministro con tres empresas que discrepan sobre el estado de una orden.

La clase parte de una orden compartida entre organizaciones y obliga a identificar quién escribe, corrige y resuelve disputas antes de nombrar una tecnología. El contraste entre hoja compartida, base administrada y registro consensuado convierte blockchain en una decisión justificable, no en una consigna.

## Fundamentos que sostienen la respuesta

1. **blockchain, DLT y registro tradicional.** En esta clase delimita qué objeto o relación estamos observando antes de sacar conclusiones. Localízalo explícitamente en «Una cadena de suministro con tres empresas que discrepan sobre el estado de una orden.» y anota qué dato faltaría para refutar tu lectura.
2. **actores, confianza y autoridad.** En esta clase explica el mecanismo que conecta la situación inicial con el cambio observable. Localízalo explícitamente en «Una cadena de suministro con tres empresas que discrepan sobre el estado de una orden.» y anota qué dato faltaría para refutar tu lectura.
3. **costos de replicación y verificabilidad.** En esta clase permite contrastar el resultado y formular el límite de la evidencia. Localízalo explícitamente en «Una cadena de suministro con tres empresas que discrepan sobre el estado de una orden.» y anota qué dato faltaría para refutar tu lectura.

### Taxonomía de DLT más allá de la blockchain

No todo registro distribuido encadena bloques. La siguiente tabla resume las familias principales:

| Familia | Estructura de datos | Ejemplo | Rasgo distintivo |
|---------|--------------------|---------|------------------|
| Blockchain | Cadena lineal de bloques enlazados por hash | Bitcoin, Ethereum | Un solo historial canónico; bifurcaciones se resuelven por consenso |
| DAG | Grafo acíclico dirigido de transacciones | IOTA, Kaspa | Varias transacciones pueden confirmarse en paralelo sin bloques estrictos |
| Hashgraph | Grafo de eventos con "gossip sobre gossip" | Hedera | Consenso por timestamp virtual; patentado y con consejo de gobierno permisionado |
| Ledger permisionado sin cadena global | Canales o subledgers entre pares | Corda | Solo las partes de una transacción la ven; no hay difusión global |

Todas comparten replicación y verificación criptográfica, pero difieren en el modelo de consenso, la privacidad y quién puede participar. "Es un DLT" no implica "es una blockchain pública".

### Mini-caso real: TradeLens y el fracaso por gobernanza

**TradeLens**, la plataforma de blockchain permisionada para logística marítima creada por IBM y Maersk (lanzada en 2018), anunció su cierre en noviembre de 2022 y cesó operaciones a inicios de 2023. La tecnología funcionaba: procesaba documentos de embarque y eventos logísticos reales. El fallo fue de **gobernanza y de incentivos**: las navieras competidoras de Maersk tenían pocos motivos para volcar sus datos operativos en una plataforma cofundada y percibida como controlada por su mayor rival, por mucho que la infraestructura fuera "neutral" sobre el papel. Sin la masa crítica de escritores independientes — justamente la primera pregunta del árbol de decisión — el registro compartido no aportaba más valor que una base de datos bien administrada. Moraleja verificable: antes de evaluar la tecnología, evalúa si los participantes que deben escribir tienen incentivos reales para hacerlo bajo esa gobernanza (véase el anuncio oficial de Maersk: <https://www.maersk.com/it-it/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens/>).

### El árbol de decisión, aplicado a tres casos reales

Las seis preguntas de la unidad se vuelven útiles cuando se aplican a casos concretos y **la respuesta sale "no" la mayoría de las veces**. Eso no es un fallo del ejercicio: es el resultado honesto.

La cadena de decisión, en orden. Basta un "no" para detenerse:

1. ¿Hay **varias organizaciones** que escriben, no solo que leen?
2. ¿**Desconfían** entre sí lo suficiente como para no aceptar la base de datos de una de ellas?
3. ¿Es **inaceptable** poner a un tercero neutral (un notario, una cámara de compensación) en medio?
4. ¿El dato es **nativo digital**, o depende de que alguien afirme algo del mundo físico?
5. ¿Se puede vivir con **latencia y coste** mayores que los de una base de datos?
6. ¿Existe **presupuesto continuo** para operar, auditar y cumplir normativa?

| Caso | Dónde se detiene | Veredicto |
|---|---|---|
| **Historial médico de un hospital** | Pregunta 1: escribe una sola organización | Base de datos con auditoría y firma. Blockchain no aporta nada y añade riesgo de privacidad con datos irreversibles |
| **Trazabilidad de café de origen** | Pregunta 4: el dato entra cuando alguien escanea un saco | La cadena garantiza que el registro no se alteró, no que el saco contenga lo que dice. El problema real es el oráculo humano, y eso no lo resuelve la tecnología |
| **Liquidación entre bancos que no se fían** | Llega al final | Candidato legítimo: varios escritores, desconfianza mutua, dato nativo digital y presupuesto |

**El error de razonamiento más común** es responder que sí a la 1 confundiendo *leer* con *escribir*. Que diez empresas consulten un sistema no las convierte en escritoras; si una sola decide qué se guarda, hay una autoridad central y la pregunta ya está respondida.

**Y el segundo:** dar por hecha la 6. Un piloto lo paga un presupuesto de innovación; la operación continua —nodos, auditorías, cumplimiento— necesita una línea permanente. La mayoría de los proyectos que se abandonan no fracasan técnicamente: se quedan sin quien pague el mantenimiento.

> 💡 **En una frase:** la pregunta correcta no es "¿puedo usar blockchain?" sino "¿quién escribe, y por qué no aceptan la base de datos de otro?". Casi siempre la respuesta cierra el caso en el primer paso.

<details>
<summary><strong>🎓 Si ya dominas esto</strong> — el matiz que separa el análisis serio del entusiasmo</summary>

- **"Descentralizado" tiene al menos tres ejes** (Buterin): arquitectónico (cuántas máquinas), político (cuántas personas deciden) y lógico (si el sistema se comporta como una unidad). Una red con 10 000 nodos y tres desarrolladores que controlan las actualizaciones es arquitectónicamente descentralizada y políticamente centralizada. Sin especificar el eje, la palabra no informa.
- **Una permisionada suele ser una base de datos replicada con pasos extra.** Si los participantes están autorizados y se conocen, el problema bizantino casi desaparece y el argumento se apoya en la trazabilidad compartida — que puede lograrse con logs firmados y un tercero neutral. El caso a favor existe, pero hay que defenderlo, no asumirlo.
- **La inmutabilidad choca de frente con el derecho al olvido.** El RGPD reconoce el derecho de supresión; un dato personal on-chain no se puede borrar. Por eso el patrón correcto es guardar compromisos (hashes) on-chain y los datos fuera, donde sí se pueden eliminar.
- **El coste de coordinación es el que decide de verdad.** Montar un consorcio exige acordar gobernanza, reparto de costes y responsabilidad legal entre competidores. Ese trabajo, no el técnico, es donde mueren la mayoría de los proyectos empresariales — la lección de TradeLens que se estudia en las clases 35–36.

</details>

### De dónde viene la idea: cypherpunks, criptoanarquismo y tecnolibertarismo

<!-- clase:1 -->

Blockchain no apareció como una base de datos más. Llegó cargada de una discusión de décadas sobre privacidad, dinero y poder, y esa discusión explica por qué hoy hay personas que defienden una red como si defendieran una causa. Conviene separar tres corrientes que a menudo se mezclan.

| Corriente | Definición simple | Definición más precisa | Texto o hito de referencia |
|---|---|---|---|
| **Cypherpunk** | Programar privacidad en vez de pedirla | Movimiento de criptógrafos y programadores, articulado en una lista de correo desde 1992, que sostiene que la privacidad en redes abiertas debe garantizarse con criptografía desplegada | Eric Hughes, *A Cypherpunk's Manifesto* (1993) |
| **Criptoanarquismo** | La criptografía debilita el control del Estado | Tesis política según la cual el anonimato y los pagos no rastreables volverían impracticables parte de la fiscalidad y la censura | Timothy C. May, *The Crypto Anarchist Manifesto* (redactado en 1988) |
| **Tecnolibertarismo** | La tecnología como vía para más libertad individual y menos intermediación | Familia amplia de posiciones que combina ideas libertarias con optimismo tecnológico; no es una organización ni un programa único | John Perry Barlow, *A Declaration of the Independence of Cyberspace* (1996) |

No son sinónimos. Hughes define la privacidad como el poder de revelarse selectivamente al mundo: no pide secreto total ni abolir instituciones. May va más lejos y pronostica una transformación política. Y muchas personas que hoy construyen sobre blockchain no suscriben ninguna de las dos posturas: trabajan en liquidación bancaria, trazabilidad o identidad con supervisión pública, como verás en las clases 20 a 27.

**Los antecedentes técnicos** muestran que Bitcoin fue una síntesis más que un invento aislado:

| Año | Aporte | Qué resolvía | Qué dejaba abierto |
|---|---|---|---|
| 1983 | David Chaum, firmas ciegas | Dinero electrónico con privacidad del pagador | Exigía un banco emisor |
| 1991 | Haber y Stornetta, sellado de tiempo encadenado | Evidenciar alteraciones de documentos | Quién ordena y publica |
| 1997 | Adam Back, Hashcash | Imponer un coste computacional verificable | No era dinero transferible |
| 1998 | Wei Dai, b-money | Boceto de dinero mantenido por los participantes | Sin mecanismo implementable de acuerdo |
| 1998–2005 | Nick Szabo, bit gold | Escasez digital basada en trabajo | No llegó a desplegarse |
| 2004 | Hal Finney, RPOW | Pruebas de trabajo reutilizables | Dependía de un servidor confiable |
| 2008 | Satoshi Nakamoto, Bitcoin | Ordenar transacciones sin emisor ni servidor central | Escala, privacidad y gobierno |

```mermaid
timeline
  title Genealogía de ideas antes de Bitcoin
  1983 : Chaum, firmas ciegas
  1991 : Haber y Stornetta, sellado de tiempo
  1992 : Lista cypherpunk
  1993 : Manifiesto de Hughes
  1997 : Hashcash
  1998 : b-money y bit gold
  2004 : RPOW
  2008 : Whitepaper de Bitcoin
```

El propio whitepaper cita b-money, Hashcash, los trabajos de Haber y Stornetta y los árboles de Merkle. Satoshi lo difundió el 31 de octubre de 2008 en una lista de criptografía, heredera de ese mismo ambiente. Afirmar «Bitcoin nació del movimiento cypherpunk» es razonable como genealogía de ideas y personas; no autoriza a atribuir a Satoshi todas las opiniones de ese movimiento, porque el whitepaper es un texto técnico sobre pagos sin intermediario financiero y su doble gasto, no un manifiesto.

**Cómo leer estas fuentes.** Un manifiesto es evidencia de lo que su autor quería, no de que ocurriera. David Golumbia, en *The Politics of Bitcoin* (2016), sostiene que buena parte del discurso sobre Bitcoin reproduce teorías monetarias de la derecha radical estadounidense: es una interpretación académica influyente y discutida, no un resultado empírico sobre cada usuario. Y una encuesta representativa en Estados Unidos (Auer y Tercero-Lucas, BIS Working Paper 951, 2021) no halló que quienes invertían en criptomonedas desconfiaran del efectivo o de la banca más que el resto. La conclusión útil es doble: la desconfianza está en el origen intelectual del sistema, pero no puede suponerse como motivo de quien hoy lo compra.

> 🧪 **Ejercicio.** Toma una frase de cada manifiesto y clasifícala como *propiedad técnica comprobable*, *predicción* o *preferencia política*. Después indica qué observación permitiría darle o quitarle la razón. Si ninguna observación podría hacerlo, es una preferencia, y así debe presentarse.

### Descentralización y soberanía monetaria: mecanismo frente a aspiración

<!-- clase:1 -->

La palabra «descentralización» nombra a la vez una propiedad de diseño y un ideal social. Mezclarlas es el origen de muchas malas decisiones.

| Afirmación | Tipo | Cómo se comprueba | Límite |
|---|---|---|---|
| «Cualquiera puede ejecutar un nodo y validar las reglas» | Propiedad técnica | Instalarlo y sincronizar (clases 33–34) | Depende de requisitos de hardware y del software disponible |
| «Nadie puede crear más de 21 millones de BTC» | Regla de consenso vigente | Leer y ejecutar el código del nodo | Las reglas cambian si la comunidad adopta otro software |
| «Nadie puede censurar mi transacción» | Aspiración con soporte parcial | Medir concentración de productores de bloques | Un intermediario, una interfaz o un emisor de token sí pueden bloquear |
| «Esto democratiza las finanzas» | Expectativa social | Datos de acceso, concentración y pérdidas | No se deduce del protocolo |
| «Es dinero fuera del control de los gobiernos» | Tesis de soberanía monetaria | Observar rampas, custodia y regulación efectiva | La red puede ser autónoma y sus usuarios no |

**Soberanía monetaria** tiene dos sentidos opuestos que conviene no confundir. En derecho y economía suele significar la potestad de un Estado sobre su moneda (emisión, unidad de cuenta, política monetaria). En la cultura de Bitcoin suele significar lo contrario: la capacidad de una persona de guardar y transferir valor sin permiso de terceros, resumida en el lema *not your keys, not your coins*. Cuando El Salvador declaró bitcoin moneda de curso legal en 2021 —y en 2025 modificó la ley para retirar su aceptación obligatoria— ambas acepciones chocaron en un mismo debate. La autocustodia, además, traslada responsabilidades: perder la clave no tiene mesa de ayuda (clase 4 y clase 53).

**La cultura de código abierto** aporta el tercer ingrediente. El software publicado con licencia libre permite auditarlo, copiarlo y bifurcarlo. Eso crea una salida real para quien disiente, pero no reparte automáticamente el poder: unas pocas personas suelen revisar y fusionar los cambios, y copiar el código es mucho más fácil que trasladar usuarios, liquidez, infraestructura y reputación. Los procesos BIP y EIP son foros públicos de propuesta; un número asignado no equivale a aprobación ni a despliegue.

```mermaid
flowchart LR
  I["Ideas: privacidad, dinero sin emisor"] --> C["Código abierto"]
  C --> R["Reglas verificables por un nodo"]
  C --> K["Comunidad: valores, relatos, incentivos"]
  K -->|decide qué software ejecutar| R
  K --> E["Expectativas sobre libertad y riqueza"]
  R -.no garantiza.-> E
```

La flecha punteada es la lección de la clase: el protocolo garantiza reglas de validación bajo supuestos concretos; no garantiza adopción, precio, justicia ni libertad.

## Gráfico pedagógico

Recorre el gráfico en voz alta: identifica supuestos, transformaciones y el punto exacto donde aparece evidencia.

```mermaid
flowchart LR
  Q["Pregunta<br/>¿Cuándo un registro compartido necesita consenso y cuándo basta una base de datos?"] --> A["blockchain, DLT y registro tradicional"] --> B["actores, confianza y autoridad"] --> C["costos de replicación y verificabilidad"] --> E["Evidencia revisable"]
```

## Trabajo práctico

**Método propio:** diagnóstico guiado desde el problema.

**Actividad:** Dibujar actores, escrituras, lecturas y conflictos antes de elegir tecnología.

Trabaja en entorno local, regtest, signet o testnet según corresponda. Conserva entradas, comandos, salidas y bloque o instante de corte. Una captura aislada no demuestra reproducibilidad.

## Demostración de aprendizaje

**Entregable:** Matriz de decisión que justifique blockchain o descarte su uso con criterios explícitos.

**Comprobación formativa:** ¿Qué condición concreta haría preferible una base de datos administrada frente a un registro con consenso?

Para aprobar debes conectar el hecho observado con el concepto correcto, descartar al menos una interpretación alternativa y redactar una conclusión cuyo alcance no exceda la prueba.

## Errores que esta clase corrige

- Tratar **blockchain, DLT y registro tradicional** como una etiqueta suficiente, sin identificar actores, dato y frontera.
- Usar **actores, confianza y autoridad** como explicación aunque el caso no aporte la evidencia necesaria.
- Dar por respondido «¿Cuándo un registro compartido necesita consenso y cuándo basta una base de datos?» sin contrastar **costos de replicación y verificabilidad**.

Vuelve al caso inicial, elige el error más peligroso y describe una comprobación concreta que lo detectaría.

## Fuentes para comprobar y ampliar

- Imran Bashir, *Mastering Blockchain* — <https://www.packtpub.com/>
- Kevin Werbach, *The Blockchain and the New Architecture of Trust*, MIT Press — <https://mitpress.mit.edu/>
- Arvind Narayanan et al., *Bitcoin and Cryptocurrency Technologies* — <https://bitcoinbook.cs.princeton.edu/>
- Fuente primaria: Satoshi Nakamoto, *Bitcoin: A Peer-to-Peer Electronic Cash System* — <https://bitcoin.org/bitcoin.pdf>
- Eric Hughes, *A Cypherpunk's Manifesto* — <https://activism.net/cypherpunk/manifesto.html>
- Timothy C. May, *The Crypto Anarchist Manifesto* — <https://activism.net/cypherpunk/crypto-anarchy.html>
- J. P. Barlow, *A Declaration of the Independence of Cyberspace* — <https://www.eff.org/cyberspace-independence>
- Auer y Tercero-Lucas, *Distrust or speculation?*, BIS Working Paper 951 — <https://www.bis.org/publ/work951.htm>
- Jacob Evans, *Crypto-bros: anthropological and theological perspectives on cryptocurrency* (tesis, Oxford, 2024) — <https://ora.ox.ac.uk/objects/uuid:7c259f61-1032-490c-a076-2fc13446f90c>
- Merkley et al., *Crypto-influencers*, Review of Accounting Studies (2024) — <https://doi.org/10.1007/s11142-024-09838-4>
- A. Jagolinzer, *Market and regulatory implications of social identity cohorts*, Review of Accounting Studies (2024) — <https://doi.org/10.1007/s11142-024-09837-5>
- GameKyuubi, *I AM HODLING* (fuente primaria del término, 2013) — <https://bitcointalk.org/index.php?topic=375643.0>

Consulta además la [bibliografía razonada](../../docs/bibliografia.md), que declara procedencia y uso.

## Cierre de la clase

Responde otra vez la pregunta guía sin mirar notas. Si tu respuesta no menciona evidencia, supuesto y límite, todavía describe el tema pero no lo domina. Continúa solo cuando otra persona pueda reproducir tu entregable.
