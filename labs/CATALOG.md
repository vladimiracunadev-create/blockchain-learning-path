# 🧪 Catálogo de 91 prácticas

> [⬅️ Cuaderno de laboratorios](guides/README.md) · [📚 Currículo](../curriculum/README.md) · [🏠 Programa](../README.md)

Las 91 prácticas del programa, agrupadas por bloque. Cada fila enlaza a las **clases**
del currículo que la sustenta y a su **resolución explicada** (cómo se resuelve, el
comando, la salida esperada y el error común).

**Cómo moverte:** elige una práctica → abre su **Resolución** para ver el paso a paso →
vuelve a la **clase** para la teoría. Las marcadas **auto** traen verificación ejecutable
(`pnpm lab:*` o `node --test`); el resto produce una evidencia revisable con rúbrica.

| Marca | Significado |
|---|---|
| **auto** | Tiene verificación ejecutable incluida |
| Clases | Enlace a la unidad del currículo que da la teoría |
| Resolución | Enlace a la guía con el paso a paso y la salida esperada |

## Prácticas 01–10 · Fundamentos

📖 Resolución explicada del bloque: [01-foundations.md](guides/01-foundations.md) · Teoría: clases 3–8.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 01 | Matriz blockchain vs. base tradicional | inicial | ADR | [1–2](../curriculum/00-orientacion/README.md) | [ver](guides/01-foundations.md) |
| 02 | Historia anotada de sistemas de dinero digital | inicial | línea temporal | [1–2](../curriculum/00-orientacion/README.md) | [ver](guides/01-foundations.md) |
| 03 | Propiedades y límites de SHA-256 | inicial | **auto** | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 04 | Cadena de hashes manipulada | inicial | **auto** | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 05 | Árbol y raíz de Merkle | inicial | **auto** | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 06 | Prueba de inclusión Merkle | inicial | **auto** | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 07 | Firma y verificación Ed25519 | inicial | **auto** | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 08 | Amenazas de custodia de claves | inicial | threat model | [3–4](../curriculum/01-criptografia/README.md) | [ver](guides/01-foundations.md) |
| 09 | Propagación P2P con retrasos | inicial | **auto** | [5–6](../curriculum/02-sistemas-distribuidos/README.md) | [ver](guides/01-foundations.md) |
| 10 | Partición y reconciliación | inicial | **auto** | [5–6](../curriculum/02-sistemas-distribuidos/README.md) | [ver](guides/01-foundations.md) |

## Prácticas 11–20 · Consenso y Bitcoin

📖 Resolución explicada del bloque: [02-consensus-bitcoin.md](guides/02-consensus-bitcoin.md) · Teoría: clases 7–10.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 11 | Proof of Work y dificultad | inicial | **auto** | [7–8](../curriculum/03-consenso/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 12 | Comparación PoW, PoS y BFT | inicial | matriz | [7–8](../curriculum/03-consenso/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 13 | Construcción de una mini blockchain | intermedio | **auto** | [7–8](../curriculum/03-consenso/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 14 | Detección de bloque alterado | intermedio | **auto** | [7–8](../curriculum/03-consenso/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 15 | Selección de UTXO | intermedio | **auto** | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 16 | Comisión y cambio Bitcoin | intermedio | **auto** | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 17 | Bitcoin Core en regtest | intermedio | transcript | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 18 | Wallet y direcciones regtest | intermedio | transcript | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 19 | Crear y confirmar una transacción regtest | intermedio | txid local | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 20 | Multisig/descriptor en regtest | intermedio | política | [9–10](../curriculum/04-bitcoin/README.md) | [ver](guides/02-consensus-bitcoin.md) |
| 71 | Prevuelo de una transacción (wallets) | inicial | **auto** | [Wallets desde cero](../docs/wallets-desde-cero.md) | [ver](guides/02-consensus-bitcoin.md) |

> La práctica 71 pertenece a la guía complementaria
> [**Wallets desde cero**](../docs/wallets-desde-cero.md), que se estudia entre los
> clases 9–10 y 11–12. Conserva el número 71 para no renumerar las prácticas existentes.

## Prácticas 21–30 · Desarrollo EVM

📖 Resolución explicada del bloque: [03-evm-development.md](guides/03-evm-development.md) · Teoría: clases 11–16.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 21 | Anatomía de una transacción pública | intermedio | informe | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 22 | Selector ABI | intermedio | **auto** | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 23 | Codificación de calldata | intermedio | **auto** | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 24 | Eventos y topics | intermedio | **auto** | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 25 | Storage, memory y calldata | intermedio | medición | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 26 | Estimación y comparación de gas | intermedio | tabla | [11–12](../curriculum/05-ethereum-evm/README.md) | [ver](guides/03-evm-development.md) |
| 27 | Vault: depósito y retiro | intermedio | **auto** | [13–14](../curriculum/06-solidity-foundry/README.md) | [ver](guides/03-evm-development.md) |
| 28 | Vault: fuzzing e invariantes | intermedio | **auto** | [13–14](../curriculum/06-solidity-foundry/README.md) | [ver](guides/03-evm-development.md) |
| 29 | Cliente de lectura con viem | intermedio | **auto** | [15–16](../curriculum/07-dapps/README.md) | [ver](guides/03-evm-development.md) |
| 30 | Flujo seguro de conexión de wallet | intermedio | interfaz | [15–16](../curriculum/07-dapps/README.md) | [ver](guides/03-evm-development.md) |

## Prácticas 31–40 · Profesional y seguridad

📖 Resolución explicada del bloque: [04-professional-security.md](guides/04-professional-security.md) · Teoría: clases 15–22.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 31 | Estados de una transacción | intermedio | **auto** | [15–16](../curriculum/07-dapps/README.md) | [ver](guides/04-professional-security.md) |
| 32 | ERC-20 con roles | profesional | **auto** | [17–18](../curriculum/08-tokens/README.md) | [ver](guides/04-professional-security.md) |
| 33 | Allowance y permit | profesional | **auto** | [17–18](../curriculum/08-tokens/README.md) | [ver](guides/04-professional-security.md) |
| 34 | ERC-721 y metadatos | profesional | contrato | [17–18](../curriculum/08-tokens/README.md) | [ver](guides/04-professional-security.md) |
| 35 | Indexador de eventos | profesional | **auto** | [21–22](../curriculum/10-oraculos-indexacion/README.md) | [ver](guides/04-professional-security.md) |
| 36 | Oráculo y dato obsoleto | profesional | **auto** | [21–22](../curriculum/10-oraculos-indexacion/README.md) | [ver](guides/04-professional-security.md) |
| 37 | Reentrancia | profesional | **auto** · exploit + fix | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/04-professional-security.md) |
| 38 | Control de acceso | profesional | **auto** · exploit + fix | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/04-professional-security.md) |
| 39 | Manipulación de oráculo | profesional | **auto** · exploit + fix | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/04-professional-security.md) |
| 40 | Repetición de firmas | profesional | **auto** · exploit + fix | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/04-professional-security.md) |

## Prácticas 41–50 · Avanzado y capstone

📖 Resolución explicada del bloque: [05-advanced-capstone.md](guides/05-advanced-capstone.md) · Teoría: clases 19–32 y capstone.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 41 | Front-running y commit-reveal | profesional | **auto** · commit-reveal | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/05-advanced-capstone.md) |
| 42 | Colisión de storage en proxy | profesional | **auto** · storage layout | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/05-advanced-capstone.md) |
| 43 | Auditoría completa del Vault | profesional | reporte | [19–20](../curriculum/09-seguridad/README.md) | [ver](guides/05-advanced-capstone.md) |
| 44 | Multisig y timelock | profesional | política | [23–24](../curriculum/11-dao-gobernanza/README.md) | [ver](guides/05-advanced-capstone.md) |
| 45 | Propuesta y voto DAO | profesional | **auto** | [23–24](../curriculum/11-dao-gobernanza/README.md) | [ver](guides/05-advanced-capstone.md) |
| 46 | Comparación de rollups | avanzado | ADR | [25–26](../curriculum/12-escalabilidad/README.md) | [ver](guides/05-advanced-capstone.md) |
| 47 | Modelo de amenazas de puente | avanzado | threat model | [27–28](../curriculum/13-interoperabilidad/README.md) | [ver](guides/05-advanced-capstone.md) |
| 48 | Prueba ZK conceptual | avanzado | diseño | [29–30](../curriculum/14-privacidad-zk/README.md) | [ver](guides/05-advanced-capstone.md) |
| 49 | Simulación de emisión, mercado y concentración | avanzado | **auto** | [17–18](../curriculum/08-tokens/README.md), [39](../curriculum/19-defi/README.md) y [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/05-advanced-capstone.md) |
| 50 | Capstone y defensa técnica | avanzado | producto | [Capstone](../capstone/README.md) | [ver](guides/05-advanced-capstone.md) |

## Prácticas 51–70 · Finanzas on-chain, institucional y regulación

📖 Resolución explicada del bloque: [06-finanzas-onchain.md](guides/06-finanzas-onchain.md) · Teoría: clases 39–56.

Todas son **simulaciones locales**: sin red, sin claves y sin fondos.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 51 | Curva, impacto y deslizamiento en un AMM | profesional | **auto** | [39–40](../curriculum/19-defi/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 52 | Pérdida impermanente y su compensación | profesional | **auto** | [39–40](../curriculum/19-defi/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 53 | Factor de salud y precio de liquidación | profesional | **auto** | [39–40](../curriculum/19-defi/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 54 | Ficha de riesgo de un protocolo DeFi | profesional | informe | [39–40](../curriculum/19-defi/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 55 | Compensación frente a liquidación bruta | profesional | cálculo | [41–42](../curriculum/20-dinero-banca-liquidacion/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 56 | El circuito de tu propio pago | profesional | mapa | [41–42](../curriculum/20-dinero-banca-liquidacion/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 57 | Las siete formas de dinero digital | profesional | matriz | [41–42](../curriculum/20-dinero-banca-liquidacion/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 58 | Colateral, paridad y desanclaje | profesional | **auto** | [43–44](../curriculum/21-stablecoins/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 59 | Ficha comparada de dos stablecoins | profesional | informe | [43–44](../curriculum/21-stablecoins/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 60 | Opciones de diseño de una MDBC | avanzado | documento | [45–46](../curriculum/22-deposito-tokenizado-cbdc/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 61 | Coste real de una remesa | profesional | **auto** | [47–48](../curriculum/23-pagos-fx-onchain/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 62 | Pago contra pago atómico | profesional | **auto** | [47–48](../curriculum/23-pagos-fx-onchain/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 63 | Análisis de un corredor de pagos | avanzado | informe | [47–48](../curriculum/23-pagos-fx-onchain/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 64 | Mapa de la junta off-chain / on-chain | avanzado | informe | [49–50](../curriculum/24-tokenizacion-rwa/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 65 | Memorando de tokenización | avanzado | documento | [49–50](../curriculum/24-tokenizacion-rwa/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 66 | Entrega contra pago y coste de liquidez | avanzado | **auto** | [51–52](../curriculum/25-mercados-capitales-onchain/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 67 | Ciclo de vida de un bono tokenizado | avanzado | **auto** | [51–52](../curriculum/25-mercados-capitales-onchain/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 68 | Mercado tokenizado en contratos | avanzado | **auto** · Foundry | [45–46](../curriculum/22-deposito-tokenizado-cbdc/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 69 | Política de custodia M-de-N | avanzado | **auto** | [53–54](../curriculum/26-custodia-identidad/README.md) | [ver](guides/06-finanzas-onchain.md) |
| 70 | Cribado por riesgo y Regla de Viaje | avanzado | **auto** | [55–56](../curriculum/27-regulacion-cumplimiento/README.md) | [ver](guides/06-finanzas-onchain.md) |

## Prácticas 72–83 · Blockchain Data Analytics y minería de datos on-chain

📖 Resolución explicada del bloque: [07-data-analytics.md](guides/07-data-analytics.md) · Teoría: [clases 57–58](../curriculum/28-data-analytics-onchain/README.md).

Todas trabajan sobre una **cadena sintética determinista** (dos modelos, UTXO y cuentas, con
eventos, mempool, reorganizaciones y patrones plantados): sin red, sin claves, sin fondos y sin
datos personales.

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 72 | Anatomía de un bloque campo por campo | inicial | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 73 | Transacción Bitcoin frente a transacción EVM | inicial | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 74 | Extracción por RPC con checkpoint y reorganización | intermedio | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 75 | Normalizar, validar y almacenar sin duplicar | intermedio | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 76 | Direcciones activas, volumen y comisiones | intermedio | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 77 | Eventos de un contrato de token | intermedio | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 78 | Grafo de direcciones y transacciones | profesional | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 79 | Rastreo de fondos en un caso simulado | profesional | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 80 | Fan-in, fan-out y cadena de pelado | profesional | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 81 | Detección de anomalías y su evaluación | avanzado | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 82 | Panel de indicadores on-chain | avanzado | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |
| 83 | Explorador analítico (proyecto final de la unidad) | avanzado | **auto** | [57–58](../curriculum/28-data-analytics-onchain/README.md) | [ver](guides/07-data-analytics.md) |

> Las prácticas 72–83 continúan la numeración sin renumerar nada: el 71 es la unidad de wallets
> y los números 01–70 conservan su identidad en progresos, guías y registros ya existentes.

## Prácticas 84–91 · Custodia, auditoría y forensics

📖 Resolución explicada: [08-custodia-auditoria.md](guides/08-custodia-auditoria.md) · Teoría: clases [59](../curriculum/29-exchanges-operaciones-custodia/README.md)–[66](../curriculum/32-forensics-auditoria-gobernanza/README.md).

| # | Práctica | Nivel | Evidencia | Clases | Resolución |
|---:|---|---|---|---|---|
| 84 | CEX, DEX y punto de liquidación | profesional | **auto** | [59–60](../curriculum/29-exchanges-operaciones-custodia/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 85 | Arquitectura hot/warm/cold y firmantes | profesional | política | [59–60](../curriculum/29-exchanges-operaciones-custodia/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 86 | Conciliación de tres registros | profesional | **auto** | [61–62](../curriculum/30-contabilidad-conciliacion/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 87 | Corte, procedencia y excepciones | profesional | **auto** | [61–62](../curriculum/30-contabilidad-conciliacion/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 88 | Merkle Tree de pasivos | profesional | **auto** | [63–64](../curriculum/31-proof-reserves-solvencia/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 89 | Assets vs liabilities | profesional | **auto** | [63–64](../curriculum/31-proof-reserves-solvencia/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 90 | Grafo, privacidad y falsa atribución | profesional | **auto** | [65–66](../curriculum/32-forensics-auditoria-gobernanza/README.md) | [ver](guides/08-custodia-auditoria.md) |
| 91 | Caso Aurora Custody | profesional | **auto** · informe | [Capstone](../capstone/README.md) | [ver](guides/08-custodia-auditoria.md) |

## Laboratorios de la especialización avanzada (LE1–LE8)

Ocho laboratorios adicionales de la [especialización de seguridad y custodia](../especializacion-seguridad-custodia/README.md). Se identifican como **LE1–LE8** para **no alterar** la numeración 01–91 de las prácticas ni las cifras que el repositorio valida. Todos son ejecutables, deterministas, sin red y con pruebas automáticas.

| Lab | Qué construyes | Comando | Guía |
|---|---|---|---|
| LE1 | Billeteras de prueba | `pnpm lab:le1` | [ver](../especializacion-seguridad-custodia/laboratorios/LE1-billeteras-de-prueba.md) |
| LE2 | Firmas digitales: verificar, maleabilidad, repetición y fuga por nonce | `pnpm lab:le2` | [ver](../especializacion-seguridad-custodia/laboratorios/LE2-firmas-digitales.md) |
| LE3 | Transferencias entre direcciones controladas | `pnpm lab:le3` | [ver](../especializacion-seguridad-custodia/laboratorios/LE3-transferencias-simuladas.md) |
| LE4 | Delegación EIP-7702 en una red de laboratorio | `pnpm lab:le4` | [ver](../especializacion-seguridad-custodia/laboratorios/LE4-delegacion-eip7702.md) |
| LE5 | Detector de delegaciones sospechosas | `pnpm lab:le5` | [ver](../especializacion-seguridad-custodia/laboratorios/LE5-detector-delegaciones.md) |
| LE6 | Explorador de transacciones públicas | `pnpm lab:le6` | [ver](../especializacion-seguridad-custodia/laboratorios/LE6-explorador-transacciones.md) |
| LE7 | Análisis de flujos entre múltiples direcciones | `pnpm lab:le7` | [ver](../especializacion-seguridad-custodia/laboratorios/LE7-flujos-multidireccion.md) |
| LE8 | Monitor de riesgos para custodios | `pnpm lab:le8` | [ver](../especializacion-seguridad-custodia/laboratorios/LE8-monitor-riesgos-custodio.md) |

## Prácticas de criptografía aplicada (CA01–CA20)

Veinte prácticas adicionales de [criptografía aplicada](../criptografia-aplicada/README.md). Como LE1–LE8, **no alteran** la numeración 01–91.

| Práctica | Tema | Comando | Unidad |
|---|---|---|---|
| CA01 | hashes | `pnpm lab:ca01` | [ver](../criptografia-aplicada/01-hashes-y-autenticacion.md) |
| CA02 | HMAC | `pnpm lab:ca02` | [ver](../criptografia-aplicada/01-hashes-y-autenticacion.md) |
| CA03 | AES-256-GCM | `pnpm lab:ca03` | [ver](../criptografia-aplicada/02-cifrado-autenticado.md) |
| CA04 | ChaCha20-Poly1305 | `pnpm lab:ca04` | [ver](../criptografia-aplicada/02-cifrado-autenticado.md) |
| CA05 | HPKE | `pnpm lab:ca05` | [ver](../criptografia-aplicada/03-hibrido-y-derivacion.md) |
| CA06 | Argon2id y derivación | `pnpm lab:ca06` | [ver](../criptografia-aplicada/03-hibrido-y-derivacion.md) |
| CA07 | aleatoriedad | `pnpm lab:ca07` | [ver](../criptografia-aplicada/02-cifrado-autenticado.md) |
| CA08 | firmas | `pnpm lab:ca08` | [ver](../criptografia-aplicada/04-firmas-y-repeticion.md) |
| CA09 | EIP-712 y replay | `pnpm lab:ca09` | [ver](../criptografia-aplicada/04-firmas-y-repeticion.md) |
| CA10 | OWASP SCSVS | `pnpm lab:ca10` | [ver](../criptografia-aplicada/05-contratos-y-owasp.md) |
| CA11 | datos fuera de la cadena | `pnpm lab:ca11` | [ver](../criptografia-aplicada/06-privacidad.md) |
| CA12 | cifrado homomórfico | `pnpm lab:ca12` | [ver](../criptografia-aplicada/06-privacidad.md) |
| CA13 | poscuántica | `pnpm lab:ca13` | [ver](../criptografia-aplicada/07-poscuantica.md) |
| CA14 | comunicaciones | `pnpm lab:ca14` | [ver](../criptografia-aplicada/08-comunicaciones.md) |
| CA15 | respaldos | `pnpm lab:ca15` | [ver](../criptografia-aplicada/09-claves-y-respaldos.md) |
| CA16 | envelope encryption | `pnpm lab:ca16` | [ver](../criptografia-aplicada/09-claves-y-respaldos.md) |
| CA17 | firma umbral | `pnpm lab:ca17` | [ver](../criptografia-aplicada/10-custodia-y-evidencia.md) |
| CA18 | ciclo de claves | `pnpm lab:ca18` | [ver](../criptografia-aplicada/09-claves-y-respaldos.md) |
| CA19 | autorización institucional | `pnpm lab:ca19` | [ver](../criptografia-aplicada/10-custodia-y-evidencia.md) |
| CA20 | evidencia verificable | `pnpm lab:ca20` | [ver](../criptografia-aplicada/10-custodia-y-evidencia.md) |

---

## 🧭 Navegación

[🧪 Cuaderno de laboratorios](guides/README.md) · [📚 Currículo](../curriculum/README.md) · [🎓 Capstone](../capstone/README.md) · [🏠 Programa](../README.md)
