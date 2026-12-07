# Clase 2 · Decidir y comunicar sin vender humo

> **Clase independiente 2 de 66** · **Nivel:** Inicial · **Fuente base:** *Mastering Blockchain* (Bashir) y *The Blockchain and the New Architecture of Trust* (Werbach)
>
> [⬅️ Clase anterior](../00-orientacion/clase-01-que-problema-intenta-resolver-blockchain.md) · [📚 Índice de las 66 clases](../README.md) · [🗂️ Mapa del tema](README.md) · [➡️ Clase siguiente](../01-criptografia/clase-03-hashes-integridad-y-compromisos.md)

## Punto de partida

**Pregunta guía:** ¿Cómo se defiende una decisión técnica ante personas no técnicas?

**Caso que abre la clase:** Un equipo propone tokenizar puntos de fidelidad sin explicar qué confianza elimina.

Producto, finanzas, seguridad y legal examinan la misma propuesta desde incentivos distintos. Tres arquitecturas se comparan con criterios visibles y el ADR obliga a comunicar supuestos, renuncias y condición de abandono sin vender descentralización como una propiedad binaria.

## Gráfico pedagógico

Recorre el gráfico en voz alta: identifica supuestos, transformaciones y el punto exacto donde aparece evidencia.

```mermaid
flowchart TD
  C["Caso observado"] --> O{"¿Qué sabemos?"}
  O --> A["descentralización como espectro"]
  O --> B["supuestos y trade-offs"]
  A --> P["Probar: ADR y criterios de éxito"]
  B --> P
  P --> L["Conclusión con límites"]
```

## Fundamentos que sostienen la respuesta

1. **descentralización como espectro.** En esta clase delimita qué objeto o relación estamos observando antes de sacar conclusiones. Localízalo explícitamente en «Un equipo propone tokenizar puntos de fidelidad sin explicar qué confianza elimina.» y anota qué dato faltaría para refutar tu lectura.
2. **supuestos y trade-offs.** En esta clase explica el mecanismo que conecta la situación inicial con el cambio observable. Localízalo explícitamente en «Un equipo propone tokenizar puntos de fidelidad sin explicar qué confianza elimina.» y anota qué dato faltaría para refutar tu lectura.
3. **ADR y criterios de éxito.** En esta clase permite contrastar el resultado y formular el límite de la evidencia. Localízalo explícitamente en «Un equipo propone tokenizar puntos de fidelidad sin explicar qué confianza elimina.» y anota qué dato faltaría para refutar tu lectura.

### El espectro de descentralización y el coeficiente de Nakamoto

Decir "esta red es descentralizada" no es medir nada. El **coeficiente de Nakamoto**, propuesto por Balaji Srinivasan y Leland Lee en 2017, ofrece una métrica concreta: es el número mínimo de entidades independientes que tendrían que coludirse para comprometer un subsistema crítico de la red (producción de bloques, stake, clientes de software, hosting, gobernanza).

Ejemplo numérico: imagina una red PoS con 10 validadores cuyos pesos de stake son 30, 20, 15, 10, 8, 7, 4, 3, 2 y 1 (total = 100). Si comprometer el consenso requiere controlar más del 33 % del stake, basta con que coludan los dos mayores validadores (30 + 20 = 50 > 33). El coeficiente de Nakamoto de ese subsistema es **2**, por muchos que sean los nodos totales. La lección: el número de nodos no mide descentralización; la distribución del poder sí. Además, el coeficiente debe calcularse por subsistema — una red puede tener miles de validadores y depender de 2 o 3 proveedores de nube o de un único equipo de desarrollo del cliente mayoritario.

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

### De la comparación a una decisión defendible

Un ADR no premia la arquitectura más novedosa: registra el contexto, las fuerzas en tensión, la decisión y sus consecuencias. Para comparar una base administrada, una DLT permisionada y una red pública se mantienen constantes el proceso y los actores; luego se cambia una variable por vez: autoridad para corregir, visibilidad, reversibilidad, costo operativo y salida de un participante. La recomendación incluye una condición de abandono. Si el piloto no reduce el tiempo de conciliación o si la gobernanza concentra el mismo poder con mayor costo, continuar sería una decisión política, no una conclusión técnica.

Comunicar sin vender humo significa traducir el mecanismo. En lugar de decir «elimina confianza», indica qué tercero deja de ordenar el registro y qué nuevos supuestos aparecen en software, claves, validadores y gobierno. La audiencia puede entonces disentir del riesgo sin discutir eslóganes.

## Trabajo práctico

**Método propio:** clínica de decisiones con juego de roles.

**Actividad:** Comparar tres arquitecturas y exponer la recomendación en noventa segundos.

Trabaja en entorno local, regtest, signet o testnet según corresponda. Conserva entradas, comandos, salidas y bloque o instante de corte. Una captura aislada no demuestra reproducibilidad.

## Errores que esta clase corrige

- Tratar **descentralización como espectro** como una etiqueta suficiente, sin identificar actores, dato y frontera.
- Usar **supuestos y trade-offs** como explicación aunque el caso no aporte la evidencia necesaria.
- Dar por respondido «¿Cómo se defiende una decisión técnica ante personas no técnicas?» sin contrastar **ADR y criterios de éxito**.

Vuelve al caso inicial, elige el error más peligroso y describe una comprobación concreta que lo detectaría.

## Demostración de aprendizaje

**Entregable:** ADR breve con alternativa elegida, rechazada, riesgos y métrica de validación.

**Comprobación formativa:** Explica la recomendación sin usar las palabras innovación, revolución ni confianza.

Para aprobar debes conectar el hecho observado con el concepto correcto, descartar al menos una interpretación alternativa y redactar una conclusión cuyo alcance no exceda la prueba.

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
