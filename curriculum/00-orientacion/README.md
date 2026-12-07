# Orientación · Clases 1–2

> **Nivel:** Inicial · ⏱️ **Duración estimada:** 2 clases de 90 min · **Fuente:** *Mastering Blockchain* (Bashir) y *The Blockchain and the New Architecture of Trust* (Werbach)
> [⬅️ Currículo](../README.md) · [📚 Bibliografía](../../docs/bibliografia.md)
> 🧭 ⬅️ **Anterior:** [🏠 Programa](../../README.md) · [📚 Índice](../README.md) · ➡️ **Siguiente:** [Clases 3–4 · Criptografía aplicada](../01-criptografia/README.md)
> 📖 [Glosario de términos](../../docs/glosario.md) · 🌱 [¿Nuevo en esto? Empieza aquí](../../docs/empieza-aqui.md)

---

<!-- clases-independientes:inicio -->
## Las dos clases independientes de este tema

Esta página conserva el mapa, los conceptos compartidos y las referencias. La enseñanza evaluable ocurre en dos documentos separados; cada uno tiene fundamento, gráfico, caso, práctica, evidencia y fuentes propios.

### [Clase 1 · Qué problema intenta resolver blockchain](clase-01-que-problema-intenta-resolver-blockchain.md)

¿Cuándo un registro compartido necesita consenso y cuándo basta una base de datos?

**Experiencia propia:** diagnóstico guiado desde el problema. **Evidencia:** Matriz de decisión que justifique blockchain o descarte su uso con criterios explícitos.

### [Clase 2 · Decidir y comunicar sin vender humo](clase-02-decidir-y-comunicar-sin-vender-humo.md)

¿Cómo se defiende una decisión técnica ante personas no técnicas?

**Experiencia propia:** clínica de decisiones con juego de roles. **Evidencia:** ADR breve con alternativa elegida, rechazada, riesgos y métrica de validación.
<!-- clases-independientes:fin -->

---

## 🎯 Objetivos

- Distinguir con precisión los conceptos de blockchain, DLT, criptomoneda y contrato inteligente.
- Situar la descentralización como un espectro (técnico, político y arquitectónico), no como un valor binario.
- Aplicar un conjunto de preguntas de diseño para decidir si un problema justifica una blockchain.
- Reconocer cuándo una base de datos tradicional es la opción más adecuada.
- Documentar una decisión técnica con criterios explícitos y trazables.

## 📚 Resultados de aprendizaje

Al finalizar, el estudiante podrá:

1. **Diferenciar** blockchain, DLT, criptomoneda y contrato inteligente con ejemplos propios.
2. **Clasificar** un sistema según su grado de descentralización en varias dimensiones.
3. **Evaluar** un caso de uso con seis preguntas de decisión estructuradas.
4. **Justificar** por qué una base de datos centralizada suele bastar cuando una sola organización controla la escritura.
5. **Producir** una matriz de decisión defendible para tres casos reales.

## 🗺️ Temas

| # | Tema | Por qué importa |
|---|------|-----------------|
| 1 | Blockchain vs. DLT | Toda blockchain es un DLT, pero no todo DLT encadena bloques con hash. |
| 2 | Criptomoneda vs. token vs. contrato | Separar el activo del programa evita confusiones frecuentes. |
| 3 | Descentralización como espectro | Permite medir en vez de etiquetar "descentralizado". |
| 4 | Permisionadas vs. públicas | Define quién puede leer, escribir y validar. |
| 5 | Modelo de confianza | La blockchain reubica la confianza, no la elimina. |
| 6 | Cuándo NO usar blockchain | Evita sobreingeniería y costos innecesarios. |
| 7 | Costos y compensaciones | La redundancia y el consenso tienen un precio real. |

## 🧠 Modelo mental

Piensa en una blockchain como un libro contable compartido que muchas partes que no se conocen mantienen simultáneamente, donde cada página nueva referencia criptográficamente la anterior. Nadie es dueño del cuaderno y cambiar una página pasada obligaría a reescribir todas las siguientes ante la vista de todos. Esta analogía explica bien la inmutabilidad y la ausencia de un administrador único.

El límite de la analogía es importante: un cuaderno compartido no dice por sí mismo qué versión es la verdadera cuando dos personas escriben a la vez, ni impide que alguien registre un dato falso pero bien formado. Resolver "cuál historia es la válida" es trabajo del consenso (clases 7–8), y garantizar que el dato de entrada sea cierto es un problema externo que la cadena no resuelve.

## 🧩 Esquema visual

El siguiente árbol de decisión resume las preguntas clave para determinar si un problema justifica una blockchain o si basta con una base de datos tradicional.

```mermaid
flowchart TD
    A["¿Hay múltiples escritores independientes?"] -->|"No"| B["Base de datos tradicional"]
    A -->|"Sí"| C["¿Confían todos en una autoridad común?"]
    C -->|"Sí"| D["¿Esa autoridad puede operar el registro de forma auditable?"]
    D -->|"Sí"| B
    D -->|"No"| E["Blockchain permisionada"]
    C -->|"No"| F["¿Se necesita verificabilidad pública y resistencia a la censura?"]
    F -->|"No"| E
    F -->|"Sí"| G["Blockchain pública"]
```

## 📖 Conceptos y definiciones

- **Blockchain**: estructura de datos de bloques enlazados por hash y replicada entre nodos; ejemplo: Bitcoin, Ethereum.
- **DLT (Distributed Ledger Technology)**: categoría amplia de registros distribuidos; no todos usan cadena de bloques (por ejemplo, los DAG).
- **Criptomoneda**: activo digital nativo de una red usado para transferir valor y pagar comisiones; ejemplo: ether (ETH).
- **Token**: unidad de valor definida por un contrato sobre una red existente, no nativa del protocolo base.
- **Contrato inteligente**: programa determinista que se ejecuta en la red y automatiza reglas sin intermediario.
- **Descentralización**: distribución del control entre múltiples partes independientes; se mide, no se afirma.
- **Red permisionada**: solo participantes autorizados validan o escriben; útil en consorcios.
- **Inmutabilidad**: dificultad práctica y económica de alterar el historial ya confirmado.
- **Resistencia a la censura**: propiedad de que ninguna parte pueda impedir transacciones válidas.
- **Oráculo (adelanto)**: mecanismo que introduce datos externos; la cadena no verifica su veracidad.

## 🔬 Profundización

### El espectro de descentralización y el coeficiente de Nakamoto

Decir "esta red es descentralizada" no es medir nada. El **coeficiente de Nakamoto**, propuesto por Balaji Srinivasan y Leland Lee en 2017, ofrece una métrica concreta: es el número mínimo de entidades independientes que tendrían que coludirse para comprometer un subsistema crítico de la red (producción de bloques, stake, clientes de software, hosting, gobernanza).

Ejemplo numérico: imagina una red PoS con 10 validadores cuyos pesos de stake son 30, 20, 15, 10, 8, 7, 4, 3, 2 y 1 (total = 100). Si comprometer el consenso requiere controlar más del 33 % del stake, basta con que coludan los dos mayores validadores (30 + 20 = 50 > 33). El coeficiente de Nakamoto de ese subsistema es **2**, por muchos que sean los nodos totales. La lección: el número de nodos no mide descentralización; la distribución del poder sí. Además, el coeficiente debe calcularse por subsistema — una red puede tener miles de validadores y depender de 2 o 3 proveedores de nube o de un único equipo de desarrollo del cliente mayoritario.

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

### Comunidades y participantes: no todas las etiquetas son del mismo tipo

<!-- clase:2 -->

Para decidir y comunicar necesitas saber quién habla. El error habitual es poner en una sola lista a un validador, un maximalista y un «crypto bro», como si fueran especies comparables. Aquí se separan cinco tipos de categoría, y una misma persona puede ocupar varias a la vez.

| Tipo de categoría | Responde a | Ejemplos | Cómo se evidencia |
|---|---|---|---|
| **Rol técnico** | Qué función cumple en el sistema | desarrollador, operador de nodo, minero, validador, auditor | Código, bloques, firmas, informes |
| **Función económica** | Qué posición tiene en el mercado | proveedor de liquidez, emisor, intermediario, ballena | Saldos y flujos, con incertidumbre de atribución |
| **Movimiento o ideología** | Qué quiere que ocurra en la sociedad | cypherpunk, criptoanarquismo, tecnolibertarismo | Textos, organizaciones, argumentos |
| **Subcultura o identidad** | Con quién se identifica y cómo habla | bitcoiners, comunidad Ethereum, comunidades NFT | Lenguaje, rituales, símbolos, pertenencia declarada |
| **Etiqueta coloquial** | Cómo lo llaman, a menudo para burlarse o elogiar | crypto bro, degen, nocoiner, shiller, bagholder | Solo el uso del lenguaje; no diagnostica a nadie |

```mermaid
flowchart TD
  P["Una misma persona"] --> T["Rol técnico: qué hace en el sistema"]
  P --> E["Función económica: qué posición tiene"]
  P --> M["Ideología: qué quiere que ocurra"]
  P --> S["Subcultura: con quién se identifica"]
  P --> C["Etiqueta coloquial: cómo la llaman"]
  T --> V["Evidencia verificable"]
  E --> V
  M --> D["Textos y argumentos"]
  S --> D
  C --> J["Solo describe el lenguaje"]
```

El mapa de las etiquetas que escucharás:

| Término | Significado habitual | Tipo | Precaución |
|---|---|---|---|
| **Crypto OG** | Participante de las primeras etapas | Identidad, estatus | La antigüedad no equivale a competencia |
| **HODLer** | Quien mantiene el activo pese a las caídas | Conducta convertida en identidad | Mantener no es en sí prudente ni imprudente |
| **Bitcoin maximalist** | Sostiene que solo Bitcoin tiene legitimidad monetaria | Posición ideológica y técnica | Va desde argumentos sobre seguridad hasta hostilidad tribal |
| **Ethereum maximalist** | Ve en Ethereum la plataforma que debe concentrar la actividad | Posición análoga, menos usada | Suele ser un rótulo que ponen otros |
| **Web3 evangelist** | Promueve la visión de una web con propiedad basada en tokens | Rol de divulgación o marketing | Preguntar quién financia y qué posee |
| **Crypto bro** | Estereotipo de entusiasta ruidoso, masculinizado y centrado en ganar dinero | Etiqueta coloquial, a menudo peyorativa | Aplicada a una persona concreta es un juicio, no un dato |
| **NFT bro** | Variante del anterior ligada a colecciones | Etiqueta coloquial | No describe al conjunto de artistas o coleccionistas |
| **DeFi degen** | Quien asume riesgos altos en protocolos nuevos; a veces se autodenomina así | Subcultura y autoironía | La broma puede normalizar pérdidas |
| **Airdrop hunter** | Opera protocolos para optar a repartos de tokens | Estrategia económica | Si simula muchas identidades es un ataque Sybil (clase 18) |
| **Whale (ballena)** | Entidad con una posición grande | Función económica | El umbral es convencional y una dirección no es una persona (clase 58) |
| **Bagholder** | Quien se queda con un activo muy depreciado | Etiqueta coloquial | Describe un resultado, a veces para ridiculizar a la víctima |
| **Shiller** | Quien promociona un activo, a menudo con interés no declarado | Conducta | El pago oculto puede ser ilícito según la jurisdicción |
| **Crypto influencer** | Creador de contenido con audiencia sobre criptoactivos | Rol mediático | Audiencia no es pericia |
| **Nocoiner** | Quien no posee criptoactivos y suele criticarlos | Etiqueta del grupo interno hacia fuera | Convierte una postura en defecto personal |
| **Crypto skeptic** | Cuestiona utilidad, riesgos o afirmaciones del sector | Posición intelectual | No es ignorancia: incluye académicos, ingenieros y supervisores |

También encontrarás *builders* (autoidentificación de quienes desarrollan, usada para distanciarse de la especulación), *flippers* (reventa rápida), *normies* (ajenos a la subcultura), *exit liquidity* (compradores que permiten salir a quien entró antes) y *anon* o participante seudónimo con reputación propia.

Los estudios dan matices que las etiquetas borran. La tesis de maestría de Jacob Evans en Oxford (*Crypto-bros*, 2024) es una etnografía digital con lentes antropológicas y teológicas que interpreta la criptomoneda como un fenómeno esencialmente social, sostenido por comunidades en línea que se definen frente a las finanzas centralizadas. Es una lectura interpretativa de las comunidades observadas, no una medición de la población que posee criptoactivos.

### Lenguaje, memes e identidad colectiva

<!-- clase:2 -->

Una jerga compartida hace tres cosas: abrevia, señala pertenencia y desalienta ciertas preguntas. Aprende a detectar la tercera.

| Expresión | Origen o sentido | Función social | Pregunta que puede estar tapando |
|---|---|---|---|
| **HODL** | Errata de *holding* en un hilo del foro Bitcointalk, diciembre de 2013; la lectura *hold on for dear life* es posterior | Convertir aguantar en virtud | ¿Cuál es el motivo para mantener y cuándo dejaría de valer? |
| **WAGMI / NGMI** | *We're all gonna make it* / *not gonna make it* | Premiar la lealtad y marcar al que duda | ¿Quiénes son «todos» y quién vende a quién? |
| **FOMO** | *Fear of missing out*: miedo a quedar fuera | Acelerar la decisión | ¿Qué pasa si espero una semana? |
| **FUD** | *Fear, uncertainty and doubt*, expresión anterior a las criptomonedas | Desacreditar la crítica | ¿La objeción es falsa o solo incómoda? |
| **Diamond hands / paper hands** | Quien no vende / quien vende ante la caída | Premiar el riesgo y avergonzar la salida | ¿Quién gana si yo no vendo? |
| **To the moon** | Expectativa de subida extrema | Celebrar en grupo | ¿Sobre qué mecanismo descansa la expectativa? |
| **gm, ser, fren** | Saludos y registro afectuoso propios del ambiente | Rito de pertenencia | Ninguna por sí misma: no todo es manipulación |

```mermaid
flowchart LR
  A["Relato de riqueza o libertad"] --> B["Atención y FOMO"]
  B --> C["Compra"]
  C --> D["Identidad de grupo: HODL, WAGMI"]
  D --> E["La crítica se descarta como FUD"]
  E --> F["Cuesta más salir"]
  D --> A
```

**Memes y memecoins.** Un meme es una unidad cultural que se copia y transforma; una memecoin usa uno como punto de coordinación. Dogecoin nació en 2013 como parodia y desarrolló comunidad, donaciones y uso propios. El meme explica la atención; no crea derechos, ingresos ni liquidez (clase 18 y clase 39).

**Identidad social y tribalismo.** La teoría de la identidad social (Tajfel y Turner) propone que las personas derivan parte de su autoestima de los grupos a los que pertenecen y tienden a favorecer al propio. Aplicada aquí es una **hipótesis explicativa** razonable de por qué una crítica técnica se vive como agresión. Alan Jagolinzer, comentando la investigación sobre influencers en *Review of Accounting Studies* (2024), argumenta que para algunos inversores participar satisface necesidades de identidad además de las financieras, y pide investigar si esas cohortes influyen en precios y en la confianza en los reguladores: es una discusión teórica que propone preguntas, no una prueba de causalidad.

**Qué se ha medido sobre influencers.** Merkley, Pacelli, Piorkowski y Williams (*Review of Accounting Studies*, 2024) analizaron cerca de 36.000 mensajes de 180 cuentas influyentes sobre más de 1.600 criptoactivos hasta diciembre de 2022. Encontraron retornos iniciales positivos seguidos de retornos significativamente negativos en horizontes más largos, con peor resultado en quienes se presentaban como expertos. Los autores señalan que el patrón es compatible con esquemas de inflar y vender, y que como mínimo los consejos tienen poco valor de inversión a largo plazo; no demuestran la intención de cada autor.

**Narrativas de riqueza, libertad y descentralización.** Las tres son poderosas porque cada una tiene un núcleo verdadero: algunas personas ganaron mucho, la autocustodia permite transferir sin intermediario y existen redes sin operador único. El salto engañoso es generalizar: de «hubo ganadores» a «ganarás», de «puedo firmar solo» a «soy libre», de «hay miles de nodos» a «nadie manda».

> 🧪 **Ejercicio.** Elige una publicación promocional ficticia o anonimizada. Subraya en tres colores las afirmaciones **verificables**, las **expectativas** y las **señales de pertenencia o urgencia**. Reescríbela para un comité no técnico conservando solo lo que puedas respaldar, y declara quién se beneficia si la audiencia actúa. No investigues ni etiquetes a personas reales.

#### Cómo clasificar lo que lees sobre cultura blockchain

```mermaid
flowchart BT
  O["Opinión o promoción"] --> H["Hipótesis"]
  H --> I["Interpretación sociológica"]
  I --> R["Resultado empírico con muestra y periodo"]
```

| Nivel de evidencia | Ejemplo de esta clase | Qué puedes concluir |
|---|---|---|
| **Resultado empírico** | Retornos posteriores a mensajes de influencers; encuesta sobre desconfianza | Lo observado en esa muestra y periodo |
| **Interpretación sociológica** | Etnografía de comunidades; lectura política de Golumbia | Un marco para entender, discutible |
| **Hipótesis** | La identidad de grupo reduce la disposición a vender | Algo que aún habría que contrastar |
| **Opinión o promoción** | «Esta comunidad cambiará el mundo» | Que alguien lo dice, y con qué interés |

## 🧪 Laboratorio guiado

> 🧪 Estas prácticas están catalogadas y **resueltas paso a paso** en el [catálogo de laboratorios](../../labs/CATALOG.md).

Esta unidad de clases es de análisis: no ejecuta código. Construirás una matriz de decisión para tres casos.

1. Para cada caso responde las seis preguntas de decisión: (a) ¿hay múltiples escritores independientes?, (b) ¿existe una autoridad confiable disponible?, (c) ¿se necesita resistencia a la censura?, (d) ¿quién corrige errores?, (e) ¿qué datos jamás deberían ser públicos?, (f) ¿el beneficio supera el costo de operar una red distribuida?
2. Aplica las preguntas al **registro académico** de una universidad.
3. Aplica las preguntas a los **pagos internacionales** entre entidades sin confianza mutua.
4. Aplica las preguntas a un programa de **puntos de fidelidad** de una sola empresa.
5. Registra tu veredicto por caso en una tabla como la siguiente:

```text
Caso | Escritores | Autoridad | Censura | Corrige | Datos privados | Veredicto
-----|------------|-----------|---------|---------|----------------|----------
...  | ...        | ...       | ...     | ...     | ...            | BD / Blockchain
```

6. Concluye para cada caso si una base de datos tradicional es preferible o si se justifica una blockchain.

## 📝 Reto verificable

Redacta una recomendación de una página por cada uno de los tres casos, respondiendo las seis preguntas y cerrando con una decisión.

**Criterio de aceptación:** para el caso de puntos de fidelidad la recomendación debe ser una base de datos tradicional, con la justificación explícita de que una sola organización controla la escritura y no requiere resistencia a la censura ni múltiples escritores independientes.

## ⚠️ Errores frecuentes

| Síntoma | Causa y cómo comprobarlo |
|---------|--------------------------|
| "Todo problema mejora con blockchain" | Falta el análisis de escritores/autoridad; revísalo con las seis preguntas. |
| Confundir blockchain con base de datos | No distingues replicación sin confianza vs. control único; contrasta quién valida. |
| Igualar criptomoneda con blockchain | La moneda es un uso; la cadena es la infraestructura. Sepáralos con ejemplos. |
| Asumir que "descentralizado" es binario | No mides dimensiones; clasifícalo en técnico, político y arquitectónico. |
| Creer que la cadena garantiza datos verdaderos | Ignoras el problema del oráculo; comprueba de dónde viene el dato. |

## 🛡️ Seguridad y ética

- Trabaja siempre en entorno local o testnet; en esta unidad de clases no se usan claves ni fondos reales.
- No introduzcas datos personales reales en los ejercicios de análisis.
- Reconoce que registrar datos inmutables puede entrar en conflicto con el derecho al olvido y la privacidad.
- Evalúa el costo energético y operativo como parte de la ética de la decisión técnica.
- Documenta tus supuestos: una recomendación honesta expone sus límites.

## 🔗 Referencias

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

## ✅ Criterio de dominio

- Entregas la matriz de decisión de los tres casos con veredicto justificado.
- Explicas sin ambigüedad la diferencia entre blockchain, DLT, criptomoneda y contrato inteligente.
- Argumentas al menos un escenario en el que una base de datos tradicional es superior.

---

## 🧭 Navegación

⬅️ [🏠 Inicio del programa](../../README.md) · [📚 Índice del currículo](../README.md) · ➡️ [Clases 3–4 · Criptografía aplicada](../01-criptografia/README.md)
