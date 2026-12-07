<div align="center">

# ⛓️ Blockchain Learning Path

## **66 clases · 91 prácticas · de novato a profesional en blockchain, custodia y auditoría**

**Programa integral y progresivo en español: fundamentos, desarrollo, seguridad, infraestructura y empresa; finanzas on-chain sin convertir el programa en un curso financiero; y una especialización profesional en exchanges, custodia, contabilidad blockchain, Proof of Reserves/Liabilities, conciliación, forensics, auditoría, gobernanza y regulación. Con laboratorios ejecutables y un caso custodial integrador.**

[![CI](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/ci.yml)
[![Security](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/security.yml)
[![Deploy Pages](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/vladimiracunadev-create/blockchain-learning-path/actions/workflows/deploy-pages.yml)

[![Versión](https://img.shields.io/badge/versión-0.17.1-7c5cff?style=for-the-badge)](CHANGELOG.md)
[![Clases](https://img.shields.io/badge/clases-66-7c5cff?style=for-the-badge)](curriculum/README.md)
[![Prácticas](https://img.shields.io/badge/prácticas-91-2e8b57?style=for-the-badge)](labs/CATALOG.md)
[![Nivel](https://img.shields.io/badge/nivel-novato%20→%20profesional-e67e22?style=for-the-badge)](ROADMAP.md)
[![Idioma](https://img.shields.io/badge/idioma-español-blue?style=for-the-badge)](README.md)
[![License](https://img.shields.io/badge/code-MIT-3fb950?style=for-the-badge)](LICENSE)
[![Content](https://img.shields.io/badge/contenido-CC%20BY--NC--SA%204.0-3fb950?style=for-the-badge)](LICENSE-CONTENT)

[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=flat-square&logo=pnpm&logoColor=white)](pnpm-workspace.yaml)
[![Solidity](https://img.shields.io/badge/Solidity-contratos-363636?style=flat-square&logo=solidity&logoColor=white)](labs/06-solidity-vault)
[![Foundry](https://img.shields.io/badge/Foundry-pruebas-000000?style=flat-square)](labs/06-solidity-vault)
[![viem](https://img.shields.io/badge/viem-dApps-2e8b57?style=flat-square)](apps/community-funding-web)
[![TypeScript](https://img.shields.io/badge/TypeScript-dApp%20%26%20indexer-3178C6?style=flat-square&logo=typescript&logoColor=white)](apps)

[🌱 Empieza aquí](docs/empieza-aqui.md) · [🎮 Andes Quest Assets](docs/andes-quest-activos-tokenizados.md) · [📣 Economía de token viral](docs/economia-token-viral.md) · [📖 Glosario](docs/glosario.md) · [🌐 Sitio](https://vladimiracunadev-create.github.io/blockchain-learning-path/) · [📕 Manual (PDF)](https://vladimiracunadev-create.github.io/blockchain-learning-path/manual/MANUAL.pdf) · [🎤 Presentación](#-presenta-el-programa-hoy-diapositivas-demo-y-pauta) · [📥 Apps](#-llévate-el-curso-apps-y-manual) · [📚 Currículo](curriculum/README.md) · [🏭 Industria](industria/README.md) · [🧪 Laboratorios](labs/CATALOG.md) · [⚖️ Regulación](regulation/README.md) · [📁 Casos reales](docs/casos-reales/README.md) · [🚧 ¿Y si cruzas la línea?](docs/y-si-cruzas-la-linea-blockchain.md) · [🎯 Competencias](docs/skills-matrix.md) · [🗺️ Roadmap](ROADMAP.md) · [🧭 Rutas por rol](learning-paths/README.md) · [🤝 Contribuir](CONTRIBUTING.md) · [🔐 Seguridad](SECURITY.md)

</div>

---

<div align="center">

## 🌱 ¿Es tu primer contacto con blockchain?

### **[👉 EMPIEZA AQUÍ](docs/empieza-aqui.md)**

**No hace falta que sepas nada todavía.** Esa página te dice qué necesitas antes de arrancar, qué instalar y en qué momento, cómo se estudia una clase, qué hacer cuando te atasques — y te deja en la puerta de la [clase 1](curriculum/00-orientacion/clase-01-que-problema-intenta-resolver-blockchain.md), que es por donde se empieza.

Ten a mano el **[📖 glosario](docs/glosario.md)**, enlazado desde todas las clases, para cuando una palabra te frene.

Las wallets se aprenden dentro de las clases que las necesitan: claves en la 4,
UTXO en 9–10, cuentas Ethereum en la 11, consentimiento en la 16 y custodia en
53–54 y 59–60. **[👛 Wallets desde cero](docs/wallets-desde-cero.md)** queda como
guía de consulta y emergencia; no añade clases ni altera la secuencia 1–66.

</div>

---

> **Blockchain no es sinónimo de criptomoneda.** En este recorrido aprenderás cuándo una cadena de bloques aporta valor, cuándo una base de datos tradicional es mejor y cómo construir —y llevar a producción— sistemas descentralizados de forma responsable.

El caso transversal **[Andes Quest Assets](docs/andes-quest-activos-tokenizados.md)**
lleva esa decisión a activos de videojuego: compara inventario PostgreSQL,
transferencia interna, ERC-20/721/1155, marketplace y puente sin presentar NFT ni
play-to-earn como mejoras automáticas. Incluye un
[laboratorio local con Foundry](labs/23-andes-quest-assets/README.md), sin red pública,
claves reales ni dinero.

La modalidad transversal **[Economía de un token viral](docs/economia-token-viral.md)**
integra las clases existentes de tokens, seguridad, AMM y analítica: creación local de un
ERC-20, narrativa responsable, lanzamiento y crecimiento social sintéticos, actividad
on-chain, liquidez, market cap/FDV, subida y drawdown, riesgos y post-mortem. No añade un
curso paralelo, no toca mainnet y no enseña manipulación de mercado.

## 🎯 Qué es esto

Un currículo **secuencial** que cubre el espectro completo de blockchain, paso a paso, en **66 documentos de clase independientes**, diez etapas y un proyecto final. Las 33 rutas anteriores se conservan únicamente como mapas temáticos para no romper enlaces; cada clase tiene su propia URL, desarrollo y evaluación con:

- 🎯 **Objetivos** medibles y **resultados de aprendizaje** verificables.
- 🗺️ **Temas** con el porqué de cada uno y **conceptos** con definiciones.
- 🧩 **Esquema visual** (diagramas Mermaid que GitHub renderiza nativamente).
- 🧠 **Modelo mental** con su analogía y los **límites** de la analogía.
- 🔬 **Profundización** con ejemplos numéricos y casos reales verificables.
- 🧪 **Laboratorio guiado** ejecutable y un **reto verificable** con criterio de aceptación.
- ⚠️ **Errores frecuentes** (síntoma → causa) y 🛡️ **seguridad y ética**.
- 🔗 **Referencias** a los libros y fuentes primarias del área.

No enseña a especular: enseña a decidir **cuándo** usar la tecnología, a **construirla** con pruebas, a **llevarla a una empresa** con infraestructura y costos, y a entender **qué cambia y qué no** cuando el dinero, los pagos y los valores se vuelven programables.

### 🚧 La capacidad técnica no concede permiso

El programa enseña también el peso humano y legal de una acción con criptoactivos. La
guía transversal **[¿Y si cruzas la línea?](docs/y-si-cruzas-la-linea-blockchain.md)**
conecta wallets, contratos, custodia, PoR, forensics y cumplimiento con una pregunta
profesional: **¿quién autorizó esta acción y qué evidencia permite defenderla?** Incluye
conductas y daños, mitos, consecuencias, casos judiciales documentados y un ejercicio de
equipo para detener, preservar y escalar. No entrega instrucciones para delinquir y no
añade una clase oculta: acompaña las 66 clases donde una capacidad puede afectar a otra
persona.

## 📚 Pauta derivada de los mejores libros

Cada etapa se apoya explícitamente en la literatura de referencia del sector; el contenido es **original en su redacción** y **no reproduce** las obras.

| Área | Libros y fuentes de referencia |
|---|---|
| **Fundamentos y panorama** | Bashir — *Mastering Blockchain* · Narayanan et al. — *Bitcoin and Cryptocurrency Technologies* · Werbach — *The Blockchain and the New Architecture of Trust* |
| **Criptografía** | Aumasson — *Serious Cryptography* · Katz, Lindell — *Introduction to Modern Cryptography* · Ferguson/Schneier/Kohno — *Cryptography Engineering* |
| **Sistemas distribuidos y consenso** | Cachin, Guerraoui, Rodrigues — *Reliable and Secure Distributed Programming* · Nakamoto (whitepaper) · Castro, Liskov — *PBFT* |
| **Bitcoin y Ethereum** | Antonopoulos — *Mastering Bitcoin* · Antonopoulos, Wood — *Mastering Ethereum* · Wood — *Yellow Paper* |
| **Contratos y seguridad** | Docs de Solidity · The Foundry Book · Trail of Bits — *Building Secure Contracts* · ConsenSys — *Smart Contract Best Practices* |
| **Escalabilidad, ZK y arquitectura** | Buterin — *An Incomplete Guide to Rollups* · Thaler — *Proofs, Arguments, and Zero-Knowledge* · ERC-4337 · Flashbots |
| **Empresa e infraestructura** | BIS · World Economic Forum · documentación de clientes de nodo y de nube |

> **¿Dónde se usa cada libro?** La bibliografía incluye la tabla [qué obra sustenta cada clase](docs/bibliografia.md#-qué-obra-sustenta-cada-clase): enlaza cada obra con su fuente oficial y con las clases concretas que la usan. Varias de las obras clave —*Mastering Bitcoin*, *Mastering Ethereum*, *Proofs, Arguments, and Zero-Knowledge*— tienen **edición legalmente gratuita**: el programa completo se puede seguir sin comprar un solo libro.
>
> La bibliografía recoge además los **hitos recientes** del ecosistema (Merge, Dencun/EIP-4844, Pectra/EIP-7702).

## 📥 Llévate el curso: apps y manual

Todo el contenido —las 66 clases, la industria, los laboratorios, la regulación, los casos reales, los ADR y el proyecto final— viaja contigo. **Las apps funcionan sin conexión**: sirven para estudiar en el metro o en un aula sin wifi.

| Formato | Descarga | Notas |
|---|---|---|
| 🖥️ **Windows** | [Instalador o portable](https://github.com/vladimiracunadev-create/blockchain-learning-path/releases/latest) | Curso completo dentro del ejecutable · [cómo está hecha](apps/desktop/README.md) |
| 📱 **Android** | [APK](https://github.com/vladimiracunadev-create/blockchain-learning-path/releases/latest) | Curso completo dentro del APK · [cómo está hecha](apps/android/README.md) |
| 📕 **Manual PDF** | [MANUAL.pdf (~500 páginas)](https://vladimiracunadev-create.github.io/blockchain-learning-path/manual/MANUAL.pdf) | Edición de estudio con clases, rutas profesionales y enlaces internos; también adjunta en cada release |
| 🌐 **Web** | [Sitio del programa](https://vladimiracunadev-create.github.io/blockchain-learning-path/) | Con buscador, progreso y autoevaluación |

Las tres versiones salen del **mismo build**, así que ninguna se queda atrás. Cada binario se verifica en CI abriéndolo y contando las clases, las páginas y las preguntas que lleva dentro: un build en verde no prueba que el artefacto contenga el curso.

> Los binarios **no están firmados** con certificado de código (cuesta cientos de dólares al año), así que Windows SmartScreen y Android avisarán del origen desconocido. Compara el `SHA256` publicado en la release antes de ejecutarlos.

Para generarlo todo desde el repositorio: `pnpm build:manual`, `pnpm app:windows`, `pnpm app:android`.

## 🎤 Presenta el programa hoy: diapositivas, demo y pauta

¿Tienes que **mostrar el programa** esta tarde —en una clase, un comité o una charla— y no quieres preparar nada? Está todo hecho y listo para proyectar:

- **7 diapositivas** con letra grande y lo esencial del recorrido, en 16:9.
- Una **demo en vivo de 90 segundos** (`pnpm lab:hash` y `pnpm lab:remesa`) **con sus resultados impresos en la lámina**: si la terminal falla delante del público, señalas la tabla y sigues.
- Una **pauta del expositor escrita como un libreto de televisión**: en cada lámina, **lo que dices** va aparte —palabra por palabra, en intervenciones numeradas para no perder el sitio al levantar la vista— y **lo que haces** va aparte —qué abrir, dónde detenerte, qué recortar—, en un bloque gris que no se pronuncia nunca. Son dos cosas distintas y no se leen igual.
- Y **4 anexos** que son los que salvan una exposición: la comprobación de los diez minutos previos, qué recortar si tienes 10, 20 o 50 minutos en vez de 35, las preguntas que te va a hacer el público con la respuesta ya redactada, y lo que no hay que prometer.

La charla completa dura **≈35 minutos**, así que cabe holgada en una franja de 45 con preguntas.

| Documento | Descarga | Para qué sirve |
|---|---|---|
| 🎞️ **Diapositivas (PDF)** | [PRESENTACION.pdf (7 diapositivas)](https://vladimiracunadev-create.github.io/blockchain-learning-path/presentacion/PRESENTACION.pdf) | Proyectar sin conexión y repartir como material |
| 🧾 **Pauta del expositor (PDF)** | [PAUTA.pdf](https://vladimiracunadev-create.github.io/blockchain-learning-path/presentacion/PAUTA.pdf) | Guion, tiempos, anexos y qué decir en cada diapositiva |
| 🖥️ **Diapositivas en el navegador** | [Ver online](https://vladimiracunadev-create.github.io/blockchain-learning-path/presentacion/presentacion.html) | Proyectar desde el navegador, sin instalar nada |
| ✍️ **Guion editable** | [docs/presentacion.md](docs/presentacion.md) | La fuente: edítala y regenera los tres formatos |

**Diez minutos antes de exponer:** descarga los dos PDF; proyecta `PRESENTACION.pdf` a pantalla completa y deja `PAUTA.pdf` impreso o en el segundo monitor; abre una terminal en el repo con letra grande y **ejecuta una vez** `pnpm lab:hash` y `pnpm lab:remesa` antes de que entre el público —la primera ejecución siempre tarda más, y ese silencio se hace largo—. El resto está en el primer anexo de la pauta.

Los tres formatos salen del **mismo archivo** ([docs/presentacion.md](docs/presentacion.md)), así que el guion y las láminas no se separan a la segunda edición; las cifras del pie de cada lámina se cuentan de los archivos del repositorio, no se escriben a mano. Para regenerarlos: `pnpm build:presentacion`.

## 🗂️ Las 66 clases en diez etapas

Cada etapa tiene su [índice de currículo](curriculum/README.md) con mapa visual. Estudia las clases **en orden**: cada una prepara la siguiente.

| Etapa | Clases | Foco | Resultado |
|---|---|---|---|
| **Orientación** | [1–2](curriculum/00-orientacion/README.md) | ¿Necesito blockchain? | Distinguir blockchain de una base de datos |
| **Fundamentos** | [3](curriculum/01-criptografia/README.md)–[8](curriculum/03-consenso/README.md) | Criptografía, redes P2P, consenso | Entender qué hace verificable a una cadena |
| **Desarrollo** | [9](curriculum/04-bitcoin/README.md)–[16](curriculum/07-dapps/README.md) | Bitcoin, EVM, Solidity, dApps | Crear y probar contratos y una dApp |
| **Profesional** | [17](curriculum/08-tokens/README.md)–[24](curriculum/11-dao-gobernanza/README.md) | Tokens, seguridad, oráculos, DAO | Diseñar protocolos seguros y gobernados |
| **Avanzado** | [25](curriculum/12-escalabilidad/README.md)–[32](curriculum/15-arquitectura-avanzada/README.md) | L2, interoperabilidad, ZK, arquitectura | Auditar, investigar y decidir arquitectura |
| **Producción** | [33](curriculum/16-infraestructura-nodos/README.md)–[38](curriculum/18-implementacion-empresarial/README.md) | Infraestructura, empresa, implementación | Llevar la tecnología a una empresa real |
| **Finanzas on-chain** | [39](curriculum/19-defi/README.md)–[52](curriculum/25-mercados-capitales-onchain/README.md) | DeFi, dinero y liquidación, stablecoins, MDBC, pagos y FX, tokenización, mercados | Entender qué cambia al programar el dinero y los valores |
| **Institucional** | [53](curriculum/26-custodia-identidad/README.md)–[56](curriculum/27-regulacion-cumplimiento/README.md) | Custodia, identidad digital, regulación y cumplimiento | Diseñar con custodia y cumplimiento desde el primer día |
| **Analítica de datos** | [57–58](curriculum/28-data-analytics-onchain/README.md) | Minería de datos on-chain, grafos, patrones y detección | Analizar una cadena y defender las conclusiones con sus límites |
| **Custodia, auditoría y forensics** | [59](curriculum/29-exchanges-operaciones-custodia/README.md)–[66](curriculum/32-forensics-auditoria-gobernanza/README.md) | Exchanges, wallets, contabilidad, PoR/PoL, conciliación, forensics y gobernanza | Contrastar ledger, realidad del exchange y estado blockchain |
| **Proyecto final** | [capstone](capstone/README.md) | Integración | Protocolo o caso custodial documentado y probado |

> 👛 **Wallets sin clases ocultas:** el contenido se integra en las clases 4, 9–11,
> 16, 53–54 y 59–60. [Wallets desde cero](docs/wallets-desde-cero.md) es una guía
> complementaria de consulta; el programa sigue teniendo exactamente 66 clases.

## 🧪 Laboratorios y proyectos ejecutables

- **91 prácticas** guiadas con actividad, evidencia y criterio de aceptación ([catálogo](labs/CATALOG.md)).
- **Contratos con Foundry**: vault, protocolos, token, activos de juego, oráculo y gobernador con timelock, con pruebas, fuzzing e invariantes.
- **Andes Quest Assets**: caso y laboratorio que comparan inventario off-chain, entitlement, ERC-20/721/1155, metadata, marketplace, custodia, indexación y regulación sin asumir que tokenizar mejora el juego ([caso](docs/andes-quest-activos-tokenizados.md) · [lab](labs/23-andes-quest-assets/README.md)).
- **Retos de seguridad**: contratos vulnerables y sus correcciones ([security-challenges](security-challenges/README.md)).
- **dApp** de financiamiento comunitario (viem/TypeScript), **indexador** de eventos y **panel** de progreso.
- **Bitcoin Core en `regtest`** y un **nodo Geth real en Docker** para operar infraestructura.
- **Mercado tokenizado en Solidity**: dinero mayorista simulado, bono con transferencia restringida y **entrega contra pago atómica**, con 18 pruebas ([laboratorio](labs/22-cbdc-mercado-tokenizado/README.md)).
- **Simulaciones financieras deterministas** en Node —AMM y pérdida impermanente, factor de salud, paridad de una stablecoin, coste real de una remesa, PvP, DvP, cuórum de custodia y cribado de cumplimiento— sin red, sin claves y sin fondos.
- **Ciclo de token viral sintético**: audiencia, búsquedas, nuevas wallets, holders, volumen, market cap, FDV, liquidez, máximo y drawdown con el principio verificable `MARKET CAP ≠ LIQUIDEZ ≠ DINERO RETIRABLE` ([guía](docs/economia-token-viral.md) · `pnpm lab:token-viral`).
- **Especialización custodial determinista**: CEX/DEX, tres registros, Merkle Tree de pasivos, assets vs liabilities, grafos forenses y el caso ficticio [Aurora Custody](capstone/empresa-custodial/README.md).
- **Especialización avanzada de seguridad y custodia**: ocho laboratorios LE1–LE8 (billeteras de prueba, firmas, transferencias, delegación EIP-7702, detector de delegaciones, explorador, flujos entre cadenas y monitor para custodios) con su propio núcleo criptográfico en Node, sin red y sin dependencias ([especialización](especializacion-seguridad-custodia/README.md)).

### El principio que atraviesa la especialización

```text
Internal Ledger ≠ Exchange Reality ≠ Blockchain State
```

El ledger dice qué reconoce la empresa; el export de un exchange dice qué reconoce un tercero; la cadena muestra estado de direcciones y contratos. El trabajo profesional consiste en probar cómo se relacionan, con el mismo activo y corte, sin confundir ninguno con una auditoría completa.

```bash
git clone https://github.com/vladimiracunadev-create/blockchain-learning-path.git
cd blockchain-learning-path
corepack enable && pnpm install
pnpm check      # valida estructura, enlaces y conteos
pnpm test       # pruebas de Node y de scripts
pnpm lab:hash   # tu primer laboratorio
pnpm serve      # panel de seguimiento
```

> 💻 **Sin instalar nada:** abre el repo en [GitHub Codespaces](https://codespaces.new/vladimiracunadev-create/blockchain-learning-path) — el [devcontainer](.devcontainer/devcontainer.json) deja listos Node, pnpm, Foundry y Docker.

Luego empieza por [curriculum/00-orientacion](curriculum/00-orientacion/README.md). Cada una de las 91 prácticas trae su **resolución explicada** —cómo se implementa, el comando, la salida esperada y su interpretación— en el [cuaderno de laboratorios](labs/guides/README.md).

## 💵 Del token al sistema financiero

La segunda mitad del programa (clases [39](curriculum/19-defi/README.md#clase-39--amm-liquidez-y-formación-de-precio)–[56](curriculum/27-regulacion-cumplimiento/README.md#clase-56--cumplimiento-basado-en-riesgo)) construye el puente que casi siempre falta:

```text
Finanzas tradicionales → infraestructura financiera digital → blockchain → finanzas on-chain
```

Cada tema se presenta en tres pasos: **cómo funciona hoy**, **qué cambia al llevarlo a una cadena** y —el que más se olvida— **qué NO cambia**. Ningún apartado presenta la versión on-chain como superior: todas las comparativas traen su columna de límites y de riesgos nuevos.

| Bloque | Qué responde |
|---|---|
| [DeFi](curriculum/19-defi/README.md) | ¿Cómo funciona un mercado cuando nadie lleva el libro de órdenes? |
| [Dinero, banca y liquidación](curriculum/20-dinero-banca-liquidacion/README.md) | Cuando pagas, ¿qué se mueve, quién debe qué y cuándo es irreversible? |
| [Stablecoins](curriculum/21-stablecoins/README.md) · [Depósitos tokenizados y MDBC](curriculum/22-deposito-tokenizado-cbdc/README.md) | ¿De quién es el pasivo y qué derecho tienes tú? |
| [Pagos, cross-border y FX](curriculum/23-pagos-fx-onchain/README.md) | ¿Por qué una remesa cuesta el 6 % y qué parte arregla la cadena? |
| [Tokenización y RWA](curriculum/24-tokenizacion-rwa/README.md) · [Mercados de capitales](curriculum/25-mercados-capitales-onchain/README.md) | ¿Qué del activo viaja al token, y qué pasa si el registro y la cadena divergen? |
| [Custodia e identidad](curriculum/26-custodia-identidad/README.md) · [Regulación](curriculum/27-regulacion-cumplimiento/README.md) | ¿Quién puede firmar, y qué actividad regulada estás realizando? |

Se apoya en dos recursos propios: la carpeta de **[regulación](regulation/README.md)** —Chile, MiCA, EE. UU., LatAm y estándares internacionales, donde cada afirmación declara su **rango** (ley, norma, guía, propuesta), su fuente oficial y su fecha— y la biblioteca de **[casos reales](docs/casos-reales/README.md)**, que analiza fracasos documentados preguntando siempre qué control faltaba.

> **No duplica un curso de finanzas.** Los conceptos financieros entran solo hasta donde hacen falta para entender su transformación mediante blockchain. Nada de este material es asesoría financiera, legal ni tributaria.

## 🏭 La industria por dentro

Además del currículo, la sección [Industria](industria/README.md) es la lectura profesional extendida: cómo se **construye** una red, el **stack** real del ecosistema, cómo trabajan y se **comunican** los equipos, **casos empresariales** (éxitos y fracasos) y **modelos de negocio**. Y para llevarlo a la práctica, las clases 33–38 lo convierten en laboratorios: infraestructura real, caso de negocio con costos e implementación end-to-end. Incluye una guía dedicada de [**cómo explicar blockchain a clientes y personas no técnicas**](docs/explicar-blockchain-a-no-tecnicos.md): discurso de 30 segundos, traducción de jerga y manejo de objeciones.

## 🛡️ Especialización avanzada: seguridad blockchain, custodia e incidentes

Después de las 66 clases, una ruta avanzada y autónoma sobre cómo se **protege, se ataca y se investiga** la custodia de activos digitales. Se apoya en un estudio de caso real y reciente —el [incidente de Binance del 29 de octubre de 2026](especializacion-seguridad-custodia/bloques/09-caso-binance-2026-10-29.md)— que **separa hechos confirmados, hipótesis y desconocidos** mientras la causa raíz sigue sin publicarse.

| Qué incluye | Dónde |
|---|---|
| 9 bloques: firmas, cuentas y EIP-7702/ERC-4337, custodia y políticas de firma, delegación de permisos, rastreo en Ethereum/Bitcoin/Tron/L2, congelamientos, logs y pruebas de reservas | [Portada](especializacion-seguridad-custodia/README.md) |
| 8 laboratorios ejecutables y comprobados (LE1–LE8), con soluciones | [Laboratorios](especializacion-seguridad-custodia/laboratorios/README.md) |
| Cómo se acopla a cada una de las 33 unidades, sin cambiar la numeración | [Matriz de integración](especializacion-seguridad-custodia/MATRIZ-INTEGRACION.md) |
| Cuestionarios, rúbricas, banco de preguntas y glosario | [Evaluación](especializacion-seguridad-custodia/evaluacion/README.md) · [Glosario](especializacion-seguridad-custodia/glosario.md) |

Conserva intactas las 66 clases y las 91 prácticas, y mantiene la autonomía del repositorio: no se fusiona con otros programas.

## 🔐 Criptografía aplicada y confianza digital

Integración transversal sobre las mismas 66 clases: [diez unidades](criptografia-aplicada/README.md), veinte prácticas ejecutables **CA01–CA20** (`pnpm lab:ca01` … `pnpm lab:ca20`) y el proyecto de [protección documental con blockchain](projects/proteccion-documental/README.md). Cubre hashes y HMAC, cifrado autenticado, HPKE, derivación de claves, firmas y repetición, seguridad de contratos con OWASP, privacidad, poscuántica, comunicaciones, claves y respaldos, custodia umbral y evidencia. Datos sintéticos, sin redes ni fondos reales.

> Una cadena de bloques **no cifra** por sí sola sus datos, y los algoritmos poscuánticos **no** son sustitutos automáticos en Bitcoin o Ethereum.

## 👩‍🏫 Para instructores

El programa está listo para el aula: [guía del instructor](instructor/README.md), [syllabus de 26 semanas](instructor/syllabus.md), [checklist de laboratorios](instructor/lab-checklist.md) y [rúbricas de evaluación](docs/evaluacion.md). Los archivos de [`solutions/`](solutions/conceptual-guide.md) son **criterios de revisión, no respuestas para copiar**. El estudiante lleva su avance en una copia de `student/progress.example.json`.

## 🚀 Cómo usar el programa

1. **Sigue el orden.** La numeración 1→66 es secuencial por diseño: cada clase prepara la siguiente.
2. **Aplica el ciclo** de cada clase: comprender → experimentar → explicar → construir → verificar.
3. **Ejecuta los laboratorios** en local (Anvil) o testnet; registra la evidencia en tu bitácora de progreso.
4. **Produce la evidencia verificable** de cada clase: ahí se fija el aprendizaje con un criterio de aceptación explícito.
5. **Comprueba tu trabajo sin depender de nadie:** 62 de las 91 prácticas traen verificación ejecutable (`pnpm test`, `forge test`), así que estudiando solo tienes señal inmediata de si tu solución funciona. El resto produce una evidencia revisable con rúbrica.
6. **Cierra cada clase con su comprobación formativa** y cada unidad con su autoevaluación (al menos 3 preguntas, también en el sitio y en las apps). Cada opción incorrecta corresponde a un error frecuente documentado: si fallas, la explicación te dice exactamente qué releer. Al terminar el programa, el [quiz global](https://vladimiracunadev-create.github.io/blockchain-learning-path/autoevaluacion.html) repasa todo el recorrido.
7. **Usa los libros de referencia** de cada área para profundizar, y la [matriz de competencias](docs/skills-matrix.md) para saber qué nivel has alcanzado y con qué evidencia lo demuestras.

Plan completo en el [ROADMAP de 26 semanas](ROADMAP.md) · ruta intensiva en [docs/ruta-rapida.md](docs/ruta-rapida.md).

## 🧭 Rutas de aprendizaje por rol profesional

Las [13 rutas profesionales](learning-paths/README.md) convierten el currículo común en recorridos verificables para las familias de **desarrollo; arquitectura e ingeniería; infraestructura y operaciones; seguridad; finanzas digitales; gobernanza; cumplimiento; producto, gestión y consultoría; investigación y datos; y educación**.

Cada ficha declara denominaciones habituales, propósito, trabajo cotidiano, prerrequisitos, competencias, herramientas, clases obligatorias y complementarias, prácticas esenciales y avanzadas, cinco niveles de desempeño y un proyecto de portafolio con rúbrica. La [matriz de trazabilidad](learning-paths/TRACEABILITY.md) conecta **rol → competencia → clase → laboratorio → evidencia → evaluación** usando los identificadores reales, sin copiar físicamente recursos.

Puedes recorrer las 66 clases completas o elegir una ruta sin perder el tronco común. El sitio y las aplicaciones muestran el progreso de cada ruta a partir de las clases marcadas como leídas; ese dato permanece local y funciona offline.

> Completar una ruta es **capacitación** y puede demostrar competencias mediante evidencias. No equivale a certificación oficial, seniority, experiencia laboral real ni promesa de empleo. Consulta también el [inventario de cargos y consolidaciones](learning-paths/ROLE_INVENTORY.md).

## ✅ Calidad y CI

- **CI**: lint de Markdown, JavaScript (ESLint) y Solidity (`forge fmt`), validación de estructura, enlaces, catálogo de 66 clases, autoevaluación y cadena de unidades (`pnpm check`), pruebas de Node y de contratos con Foundry, y análisis estático con Slither.
- **Security**: escaneo de secretos con `gitleaks` en cada push y semanalmente, más CodeQL sobre el JavaScript.
- **Enlaces**: revisión semanal de todos los enlaces externos del material; si alguno muere, se abre un issue.
- **Apps**: cada binario se construye y se **abre** en CI para contar las clases, las páginas y las preguntas que lleva dentro. Compilar no es evidencia de que el artefacto contenga el curso.
- **Deploy Pages**: el [sitio](https://vladimiracunadev-create.github.io/blockchain-learning-path/) y el manual en PDF se generan desde el repo y se publican automáticamente.
- **Dependabot** mantiene al día las dependencias y las GitHub Actions.

Consulta la [guía de contribución](CONTRIBUTING.md), el [código de conducta](CODE_OF_CONDUCT.md) y la [política de seguridad](SECURITY.md).

> 🔍 **Cómo llegó el programa hasta aquí.** La [auditoría](docs/audit/README.md) documenta el estado previo medido con comandos, las brechas encontradas con su criterio de medición, qué contenido se reutilizó en lugar de duplicarse y cómo se ejecutó la ampliación sin romper un solo enlace.

## 🎯 Qué es y qué no es este programa

### ✅ Lo que sí es

- Un currículo para **entender, construir y llevar a producción** blockchain de forma responsable.
- Material **original**, con fuentes citadas y actualizado a los hitos recientes del ecosistema.
- Laboratorios **ejecutables** en local/testnet, con criterios de aceptación verificables.

### ❌ Lo que no es

- **No es asesoría** financiera, tributaria ni legal, ni promete rentabilidad alguna.
- **No es una guía para especular** con criptomonedas ni para operar con fondos reales.
- **No sustituye** una auditoría profesional ni la operación real de una infraestructura.
- **No es asesoría regulatoria**: la normativa citada lleva fuente y fecha, pero cambia y depende de cada jurisdicción.

## 💡 Idea fuerza

La madurez técnica no se demuestra usando blockchain en todo, sino sabiendo **cuándo aporta valor, cuándo una base de datos es mejor, y cómo llevar a producción con seguridad** aquello que sí lo justifica.

## Licencias y propiedad intelectual

Este es un programa público de aprendizaje creado por **Vladimir Acuña** ([GitHub: vladimiracunadev-create](https://github.com/vladimiracunadev-create)). La licencia depende del componente y de la versión consultada:

| Componente | Licencia | Uso comercial | Atribución |
|---|---|---|---|
| Código original, scripts, contratos y configuración técnica | [MIT](LICENSE) | Permitido según MIT | Conservar aviso de copyright y licencia |
| Currículo, clases, explicaciones, ejercicios, rutas, casos redactados y diagramas educativos originales de esta distribución | [CC BY-NC-SA 4.0](LICENSE-CONTENT) | No bajo esta oferta; consultar [historial](docs/LICENSING_HISTORY.md) para permisos anteriores | Vladimir Acuña, enlace al repositorio y a la licencia, e indicar cambios |
| Datos de ejemplo y metadatos | [Según inventario](DATA_LICENSES.md) | Depende del conjunto y de permisos históricos | Según el inventario y licencia aplicable |
| Icono, diagramas, manual y otros activos | [Según inventario](ASSET_LICENSES.md) | Depende del activo y de permisos históricos | Según el inventario y licencia aplicable |
| Dependencias, obras y marcas ajenas | [Licencias y titulares propios](THIRD_PARTY_NOTICES.md) | Según sus titulares | Según sus condiciones |

La política nueva se incorpora después de `v0.13.0`. Las ofertas [MIT y CC BY 4.0 anteriores](docs/LICENSING_HISTORY.md) no se revocan; las copias históricas pueden seguir usándose bajo ellas. La licencia de contenido se limita a la expresión original sobre la que Vladimir Acuña tiene derechos. El [nombre y la identidad](TRADEMARKS.md) no se conceden automáticamente como marca.

Blockchain, Bitcoin, Ethereum, estándares, protocolos y documentación externa corresponden a sus respectivos proyectos y titulares. Las fuentes se citan para estudiar la materia, sin atribuir su propiedad al autor del programa.

---

<div align="center">

**Hecho para quien quiere entender el sistema completo, no solo el token de moda.**

[⬆️ Empezar por la clase 1](curriculum/00-orientacion/README.md#clase-1--qué-problema-intenta-resolver-blockchain) ·
[🌐 Sitio de estudio](https://vladimiracunadev-create.github.io/blockchain-learning-path/) ·
[📖 Glosario](docs/glosario.md) ·
[📕 Programa completo en PDF](https://vladimiracunadev-create.github.io/blockchain-learning-path/manual/MANUAL.pdf) ·
[🎤 Presentación y pauta](https://vladimiracunadev-create.github.io/blockchain-learning-path/presentacion/PRESENTACION.pdf) ·
[🗺️ Roadmap](ROADMAP.md)

<br>

**¿Te resulta útil? ⭐ Dale una estrella al repo.**

[![GitHub stars](https://img.shields.io/github/stars/vladimiracunadev-create/blockchain-learning-path?style=social)](https://github.com/vladimiracunadev-create/blockchain-learning-path)
[![GitHub forks](https://img.shields.io/github/forks/vladimiracunadev-create/blockchain-learning-path?style=social)](https://github.com/vladimiracunadev-create/blockchain-learning-path/network/members)
[![Follow](https://img.shields.io/github/followers/vladimiracunadev-create?style=social&label=Follow)](https://github.com/vladimiracunadev-create)

Hecho con ⛓️ y ☕ por [Vladimir Acuña](https://github.com/vladimiracunadev-create)

</div>
