# 📚 Bibliografía y fuentes

> [⬅️ Volver al programa](../README.md) · [📚 Currículo](../curriculum/README.md) · [🔗 Recursos oficiales](recursos-oficiales.md)

Todo el contenido de este programa es **original en su redacción** y se apoya en la
literatura de referencia del área. Aquí se listan las obras y fuentes primarias que
sustentan cada clase independiente. **No se reproduce el contenido de los libros**: las referencias
apuntan a las obras para que profundices en la fuente.

Cuando una obra tiene varias ediciones, usa **la más reciente**: el ecosistema cambia
rápido y las ediciones nuevas corrigen detalles de protocolo. Las fechas de las
especificaciones (EIPs, upgrades) están indicadas para que distingas lo estable de lo
que aún evoluciona.

## 🧪 Cómo se valida este contenido (y qué NO garantiza)

Pregunta legítima: si el material es original y no reproduce los libros, **¿cómo
sabes que lo que afirma es cierto?** La respuesta honesta es que hay dos tipos de
afirmación en el programa y **se validan de forma distinta**.

### 1. Lo que se demuestra ejecutando

La mayor parte del contenido técnico no te pide que confíes en nadie: **lo puedes
correr**. Si la clase 3 afirma que una prueba de Merkle de 8 hojas necesita 3
hashes, hay un test que lo comprueba; si la clase 19 afirma que cierta línea
habilita una reentrancia, hay un exploit que drena el contrato y un fix que lo
resiste.

| Afirmación de | Se comprueba con |
|---|---|
| Hashes, Merkle, firmas | `pnpm test` — pruebas de `labs/01-cryptography` |
| Prueba de trabajo y dificultad | `pnpm test` — `labs/02-consensus` |
| Conservación de valor en UTXO | `pnpm test` — `labs/04-bitcoin` |
| Prevuelo de una firma: montos, decimales, aprobaciones y address poisoning | `pnpm test` — `labs/00-wallets` |
| Codificación ABI y selectores | `pnpm test` — `labs/05-evm` |
| Reentrancia, control de acceso, oráculo, replay, front-running, colisión de storage | `forge test` en [`security-challenges/`](../security-challenges/README.md) — cada reto trae su **exploit** y su **fix** |
| Contratos de bóveda, gobernanza y financiamiento | `forge test` en `labs/` y `projects/` |
| AMM, pérdida impermanente, factor de salud y liquidación | `pnpm test` — `labs/19-defi` |
| Token viral sintético: market cap, FDV, liquidez, holders, volumen y drawdown | `pnpm test` — `labs/15-tokenomics` |
| Colateral, paridad y cobertura accesible de reservas | `pnpm test` — `labs/21-stablecoins` |
| Coste de una remesa, prefondeo y pago contra pago atómico | `pnpm test` — `labs/23-pagos-fx` |
| Entrega contra pago, liquidez del neteo y ciclo de un bono | `pnpm test` — `labs/25-mercados-capitales` |
| Política de cuórum M-de-N frente a compromiso y a pérdida | `pnpm test` — `labs/26-custodia` |
| Enfoque basado en riesgo y Regla de Viaje | `pnpm test` — `labs/27-cumplimiento` |
| Anatomía de bloques, extracción con reorgs, grafos, patrones y detección de anomalías | `pnpm test` — `labs/28-data-analytics` y [`projects/explorador-analitico/`](../projects/explorador-analitico/README.md) |
| Mercado tokenizado: dinero mayorista simulado, bono y DvP atómico | `forge test` en [`labs/22-cbdc-mercado-tokenizado/`](../labs/22-cbdc-mercado-tokenizado/README.md) |
| Keccak-256, ECDSA con recuperación de clave, RLP, transacciones tipo 2 y 4, delegación EIP-7702, detector de delegaciones, explorador, flujos multicadena y monitor de custodia | `pnpm test` — `labs/especializacion-seguridad` ([especialización](../especializacion-seguridad-custodia/README.md)) |

Son **572 pruebas automatizadas** (514 de Node y 58 de Foundry) que la CI ejecuta en
cada cambio. Una afirmación que se contradiga con el código hace fallar el build.
Eso es más fuerte que una cita: no apela a la autoridad de un autor, se comprueba.

Ese número tampoco es una promesa: `pnpm check` cuenta las pruebas del repositorio
y falla si esta página deja de coincidir con la realidad.

### 2. Lo que se apoya en fuentes

El resto —historia, decisiones de diseño, cifras del ecosistema, casos de empresa,
regulación— no se puede ejecutar. Ahí la garantía es la **trazabilidad**:

- Cada unidad de dos clases **declara su fuente** en la cabecera (`**Fuente:**`).
- Cada unidad cierra con **Referencias** enlazando a la fuente primaria (mínimo 3
  enlaces; las unidades van de 3 a 9).
- `pnpm check` **falla** si una unidad no declara fuente, no tiene referencias
  enlazadas o no aparece en la tabla de abajo.
- Un workflow revisa **semanalmente** que esos enlaces siguen vivos y abre un issue
  si alguno muere. Una fuente que ya no se puede consultar deja de ser una fuente.

### Qué NO garantiza esto

Sé explícito sobre el límite: que el material cite una obra **no significa que un
tercero haya certificado que la interpretación sea fiel a ella**. Este programa no
tiene revisión académica por pares. Si vas a apoyar una decisión técnica o de
negocio en algo que leas aquí:

- **Contrástalo con la fuente primaria enlazada** — para eso están los enlaces.
- Desconfía especialmente de **cifras y estados del ecosistema**: cambian rápido.
  El material marca las fechas de cada hito por esa razón.
- Si encuentras un error, [abre un issue](https://github.com/vladimiracunadev-create/blockchain-learning-path/issues):
  corregir el material es una contribución tan válida como añadirlo.

## 🔗 Qué obra sustenta cada clase

Cada clase declara su fuente en la cabecera. Esta tabla invierte esa
relación: te dice **dónde se usa cada obra**, para que puedas ir de la fuente a las
clases o desde una clase a su fuente primaria. Los enlaces apuntan a la fuente oficial —cuando la obra tiene una edición
legalmente gratuita, se enlaza esa.

| Clases | Obra que las sustenta |
|---|---|
| [Clases 1–2 · Orientación](../curriculum/00-orientacion/README.md) | Bashir — *Mastering Blockchain* · Werbach — [*The Blockchain and the New Architecture of Trust*](https://mitpress.mit.edu/9780262038935/the-blockchain-and-the-new-architecture-of-trust/) |
| [Clases 3–4 · Criptografía](../curriculum/01-criptografia/README.md) | Aumasson — [*Serious Cryptography*](https://nostarch.com/serious-cryptography-2nd-edition) · Katz, Lindell — [*Introduction to Modern Cryptography*](https://www.routledge.com/Introduction-to-Modern-Cryptography-Revised-Third-Edition/Katz-Lindell/p/book/9781032496795) |
| [Clases 5–6 · Sistemas distribuidos](../curriculum/02-sistemas-distribuidos/README.md) | Cachin, Guerraoui, Rodrigues — [*Reliable and Secure Distributed Programming*](https://link.springer.com/book/10.1007/978-3-642-15260-3) · Tanenbaum, van Steen — [*Distributed Systems*](https://www.distributed-systems.net/index.php/books/ds4/) (PDF gratuito) |
| [Clases 7–8 · Consenso](../curriculum/03-consenso/README.md) | Nakamoto — [whitepaper de Bitcoin](https://bitcoin.org/bitcoin.pdf) · Castro, Liskov — [*Practical Byzantine Fault Tolerance*](https://www.usenix.org/conference/osdi-99/practical-byzantine-fault-tolerance) |
| [Clases 9–10 · Bitcoin](../curriculum/04-bitcoin/README.md) | Antonopoulos — [*Mastering Bitcoin*](https://github.com/bitcoinbook/bitcoinbook) (libre) · [*Mastering the Lightning Network*](https://github.com/lnbook/lnbook) (libre) |
| [Clases 11–12 · Ethereum y EVM](../curriculum/05-ethereum-evm/README.md) | Antonopoulos, Wood — [*Mastering Ethereum*](https://github.com/ethereumbook/ethereumbook) (libre) · Wood — [*Yellow Paper*](https://ethereum.github.io/yellowpaper/paper.pdf) |
| [Clases 13–14 · Solidity y Foundry](../curriculum/06-solidity-foundry/README.md) | [Documentación de Solidity](https://docs.soliditylang.org/) · [The Foundry Book](https://book.getfoundry.sh/) |
| [Clases 15–16 · dApps](../curriculum/07-dapps/README.md) | [ethereum.org — Developers](https://ethereum.org/developers/docs/) · [documentación de viem](https://viem.sh/) |
| [Clases 17–18 · Tokens](../curriculum/08-tokens/README.md) | [EIPs de Ethereum](https://eips.ethereum.org/) · [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/) |
| [Clases 19–20 · Seguridad](../curriculum/09-seguridad/README.md) | Trail of Bits — [*Building Secure Contracts*](https://secure-contracts.com/) · ConsenSys — [*Smart Contract Best Practices*](https://consensysdiligence.github.io/smart-contract-best-practices/) |
| [Clases 21–22 · Oráculos e indexación](../curriculum/10-oraculos-indexacion/README.md) | [Chainlink docs](https://docs.chain.link/) · [The Graph docs](https://thegraph.com/docs/) |
| [Clases 23–24 · DAO y gobernanza](../curriculum/11-dao-gobernanza/README.md) | [OpenZeppelin Governor](https://docs.openzeppelin.com/contracts/governance) · [Compound Governance](https://docs.compound.finance/) |
| [Clases 25–26 · Escalabilidad](../curriculum/12-escalabilidad/README.md) | Buterin — [*An Incomplete Guide to Rollups*](https://vitalik.eth.limo/general/2021/01/05/rollup.html) · [L2BEAT](https://l2beat.com/) |
| [Clases 27–28 · Interoperabilidad](../curriculum/13-interoperabilidad/README.md) | [Cosmos IBC](https://ibc.cosmos.network/) · [Polkadot XCM](https://wiki.polkadot.network/) |
| [Clases 29–30 · Privacidad y ZK](../curriculum/14-privacidad-zk/README.md) | Thaler — [*Proofs, Arguments, and Zero-Knowledge*](https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.html) (libre) · [ZKProof Community Reference](https://zkproof.org/) |
| [Clases 31–32 · Arquitectura avanzada](../curriculum/15-arquitectura-avanzada/README.md) | [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) y [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) · [Flashbots — investigación](https://writings.flashbots.net/) |
| [Clases 33–34 · Infraestructura y nodos](../curriculum/16-infraestructura-nodos/README.md) | [ethereum.org — Nodos y clientes](https://ethereum.org/developers/docs/nodes-and-clients/) · [EthStaker](https://ethstaker.org/) |
| [Clases 35–36 · Empresa](../curriculum/17-blockchain-en-la-empresa/README.md) | Informes del [BIS](https://www.bis.org/) y del [WEF](https://www.weforum.org/) · Werbach — *The Blockchain and the New Architecture of Trust* |
| [Clases 37–38 · Implementación](../curriculum/18-implementacion-empresarial/README.md) | Prácticas públicas de integración del sector financiero y documentación de cada componente citado |
| [Clases 39–40 · DeFi](../curriculum/19-defi/README.md) | Documentación de [Uniswap](https://docs.uniswap.org/), [Aave](https://aave.com/docs) y [Sky/MakerDAO](https://docs.makerdao.com/) · investigación del [BIS](https://www.bis.org/) sobre finanzas descentralizadas |
| [Clases 41–42 · Dinero, banca y liquidación](../curriculum/20-dinero-banca-liquidacion/README.md) | [CPMI-BIS](https://www.bis.org/committees/cpmi/overview) — sistemas de pago y [PFMI](https://www.bis.org/cpmi/publ/d101.htm) · Banco de Inglaterra — [*Money creation in the modern economy*](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy) |
| [Clases 43–44 · Stablecoins](../curriculum/21-stablecoins/README.md) | [BIS](https://www.bis.org/) y [FSB](https://www.fsb.org/) sobre stablecoins · [Reglamento (UE) 2023/1114 (MiCA)](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32023R1114) |
| [Clases 45–46 · Depósitos tokenizados y CBDC/MDBC](../curriculum/22-deposito-tokenizado-cbdc/README.md) | [BIS Innovation Hub](https://www.bis.org/about/bisih/about.htm) · [Banco Central de Chile](https://www.bcentral.cl/) · [BCE — euro digital](https://www.ecb.europa.eu/euro/digital_euro/html/index.es.html) |
| [Clases 47–48 · Pagos, cross-border y FX](../curriculum/23-pagos-fx-onchain/README.md) | [FSB — hoja de ruta del G20 para pagos transfronterizos](https://www.fsb.org/work-of-the-fsb/financial-innovation-and-structural-change/cross-border-payments/) · [Banco Mundial — *Remittance Prices Worldwide*](https://remittanceprices.worldbank.org/) |
| [Clases 49–50 · Tokenización y RWA](../curriculum/24-tokenizacion-rwa/README.md) | [BIS](https://www.bis.org/) e [IOSCO](https://www.iosco.org/) sobre tokenización · estándares [ERC](https://eips.ethereum.org/) y [ERC-3643](https://www.erc3643.org/) |
| [Clases 51–52 · Mercados de capitales on-chain](../curriculum/25-mercados-capitales-onchain/README.md) | [CPMI-IOSCO — *Principles for Financial Market Infrastructures*](https://www.bis.org/cpmi/publ/d101.htm) · [BCE — T2S](https://www.ecb.europa.eu/paym/target/t2s/html/index.en.html) |
| [Clases 53–54 · Custodia e identidad](../curriculum/26-custodia-identidad/README.md) | [BIPs 32/39/44](https://github.com/bitcoin/bips) · [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) · [W3C — DID](https://www.w3.org/TR/did-core/) y [credenciales verificables](https://www.w3.org/TR/vc-data-model-2.0/) · [NIST SP 800-57](https://csrc.nist.gov/projects/key-management) |
| [Clases 55–56 · Regulación y cumplimiento](../curriculum/27-regulacion-cumplimiento/README.md) | [MiCA](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32023R1114) · [GAFI/FATF](https://www.fatf-gafi.org/) · [Comité de Basilea](https://www.bis.org/bcbs/) · [IOSCO](https://www.iosco.org/) · [CMF](https://www.cmfchile.cl/) y [Ley Chile](https://www.bcn.cl/leychile) |
| [Clases 57–58 · Blockchain Data Analytics y minería de datos on-chain](../curriculum/28-data-analytics-onchain/README.md) | [Bitcoin Core](https://bitcoincore.org/en/doc/) · [Ethereum JSON-RPC](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [EIP-20](https://eips.ethereum.org/EIPS/eip-20) · [The Graph](https://thegraph.com/docs/en/) · [FATF/GAFI](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets.html) · Antonopoulos/Harding — [*Mastering Bitcoin* (3.ª ed., libre)](https://github.com/bitcoinbook/bitcoinbook) |
| [Clases 59–60 · Exchanges y operaciones de custodia](../curriculum/29-exchanges-operaciones-custodia/README.md) | [Bitcoin Developer Reference](https://developer.bitcoin.org/reference/) · [Ethereum Accounts](https://ethereum.org/en/developers/docs/accounts/) · [NIST SP 800-57](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) · [IOSCO Crypto-Asset Recommendations](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD747.pdf) |
| [Clases 61–62 · Contabilidad blockchain y conciliación](../curriculum/30-contabilidad-conciliacion/README.md) | [COSO Internal Control](https://www.coso.org/internal-control) · [Bitcoin Core RPC](https://bitcoincore.org/en/doc/) · [Ethereum JSON-RPC](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [IFRS Holdings of Cryptocurrencies](https://www.ifrs.org/projects/completed-projects/2019/holdings-of-cryptocurrencies/) |
| [Clases 63–64 · Proof of Reserves, pasivos y solvencia](../curriculum/31-proof-reserves-solvencia/README.md) | [RFC 6962](https://www.rfc-editor.org/rfc/rfc6962) · [IAASB Assurance Framework](https://www.iaasb.org/publications/international-standard-assurance-engagements-isae-3000-revised-assurance-engagements-other-audits-or) · [PCAOB PoR Advisory](https://pcaobus.org/resources/information-for-investors/investor-advisories/investor-advisory-exercise-caution-with-third-party-verification-proof-of-reserve-reports) · [IOSCO](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD747.pdf) |
| [Clases 65–66 · Blockchain forensics, auditoría y gobernanza](../curriculum/32-forensics-auditoria-gobernanza/README.md) | [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final) · [FATF/GAFI](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets.html) · [COSO](https://www.coso.org/internal-control) · [Bitcoin Core](https://bitcoincore.org/en/doc/) |

> **Obras libres.** *Mastering Bitcoin*, *Mastering Ethereum*, *Mastering the Lightning
> Network*, *Distributed Systems*, *Proofs, Arguments, and Zero-Knowledge* y el
> *MoonMath Manual* tienen edición legalmente gratuita: puedes seguir el programa
> completo sin comprar un solo libro.

## Libros de referencia por área

| Área | Obras de referencia |
|---|---|
| **Fundamentos y panorama** | Bashir — *Mastering Blockchain* (4.ª ed.) · Narayanan, Bonneau, Felten, Miller, Goldfeder — *Bitcoin and Cryptocurrency Technologies* (Princeton) · Werbach — *The Blockchain and the New Architecture of Trust* |
| **Criptografía** | Aumasson — *Serious Cryptography* (2.ª ed.) · Ferguson, Schneier, Kohno — *Cryptography Engineering* · Katz, Lindell — *Introduction to Modern Cryptography* (3.ª ed.) |
| **Sistemas distribuidos** | Cachin, Guerraoui, Rodrigues — *Introduction to Reliable and Secure Distributed Programming* · Tanenbaum, van Steen — *Distributed Systems* · Kleppmann — *Designing Data-Intensive Applications* |
| **Consenso** | Lamport — *The Part-Time Parliament* (Paxos) · Castro, Liskov — *Practical Byzantine Fault Tolerance* · Nakamoto — *Bitcoin: A Peer-to-Peer Electronic Cash System* · Buterin, Griffith — *Casper the Friendly Finality Gadget* |
| **Bitcoin** | Antonopoulos — *Mastering Bitcoin* (3.ª ed.) · Antonopoulos, Osuntokun, Pickhardt — *Mastering the Lightning Network* |
| **Ethereum / EVM** | Antonopoulos, Wood — *Mastering Ethereum* · Wood — *Ethereum Yellow Paper* · documentación de [ethereum.org](https://ethereum.org/developers/docs/) |
| **Solidity / Foundry** | [Documentación de Solidity](https://docs.soliditylang.org/) · [The Foundry Book](https://book.getfoundry.sh/) · [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/) |
| **Seguridad de contratos** | Trail of Bits — *Building Secure Contracts* · ConsenSys — *Smart Contract Best Practices* · [SWC Registry](https://swcregistry.io/) · *Damn Vulnerable DeFi* |
| **Oráculos e indexación** | [Chainlink — documentación](https://docs.chain.link/) y whitepaper 2.0 · [The Graph — docs](https://thegraph.com/docs/) · [IPFS — docs](https://docs.ipfs.tech/) |
| **DAO y gobernanza** | [OpenZeppelin Governor](https://docs.openzeppelin.com/contracts/governance) · [Compound Governance](https://docs.compound.finance/) · Voshmgir — *Token Economy* |
| **Escalabilidad / L2** | Buterin — *An Incomplete Guide to Rollups* · [ethereum.org — Escalado](https://ethereum.org/developers/docs/scaling/) · [L2BEAT](https://l2beat.com/) |
| **Interoperabilidad** | [Cosmos IBC](https://ibc.cosmos.network/) · [Polkadot XCM](https://wiki.polkadot.network/) · [Chainlink CCIP](https://docs.chain.link/ccip) |
| **Privacidad y ZK** | Thaler — *Proofs, Arguments, and Zero-Knowledge* · *The MoonMath Manual to zk-SNARKs* · [ZKProof — Community Reference](https://zkproof.org/) |
| **Arquitectura avanzada** | ERC-4337 y EIP-7702 (abstracción de cuenta) · [Flashbots — investigación MEV](https://writings.flashbots.net/) · [OpenZeppelin — Proxies y Upgrades](https://docs.openzeppelin.com/upgrades-plugins/) |

## Fuentes primarias (whitepapers y especificaciones)

- **Bitcoin** — Nakamoto, *Bitcoin: A Peer-to-Peer Electronic Cash System* (2008): <https://bitcoin.org/bitcoin.pdf>
- **Ethereum** — Buterin, *Ethereum Whitepaper*: <https://ethereum.org/whitepaper/> · Wood, *Yellow Paper*: <https://ethereum.github.io/yellowpaper/paper.pdf>
- **Estándares (EIP/ERC)** — <https://eips.ethereum.org/> — en especial ERC-20, ERC-721, ERC-1155, ERC-4626 (bóvedas), ERC-2612 (permit), ERC-2981 (royalties), ERC-4337 y EIP-7702 (abstracción de cuenta), EIP-1559 (comisiones) y EIP-4844 (blobs). Aplicación comparada: [Andes Quest Assets](andes-quest-activos-tokenizados.md).
- **IPFS · content addressing** — <https://docs.ipfs.tech/concepts/content-addressing/> — distingue direccionamiento por contenido de disponibilidad persistente de metadata y assets.
- **OpenZeppelin Contracts · tokens** — <https://docs.openzeppelin.com/contracts/> — implementaciones mantenidas y extensiones de referencia; el contrato mínimo del laboratorio se limita deliberadamente a aprendizaje local.
- **Registro de vulnerabilidades** — SWC Registry: <https://swcregistry.io/> · Solodit / informes de auditoría públicos.

## Criptografía aplicada

Las fuentes primarias de la ampliación (NIST, IETF, OWASP, BIP y EIP) se citan en cada [unidad](../criptografia-aplicada/README.md) y se enlazan con clase, práctica y prueba en la [trazabilidad](../criptografia-aplicada/TRAZABILIDAD.md). Estado verificado el 2026-12-02; destaca que [RFC 9846](https://www.rfc-editor.org/info/rfc9846) reemplazó a RFC 8446 y que [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final) ya es final.

## Historia, cultura y comunidades

Los manifiestos prueban intenciones; las etnografías y los ensayos ofrecen interpretaciones; los estudios cuantitativos valen para su muestra y periodo.

- Eric Hughes, *A Cypherpunk's Manifesto* — <https://activism.net/cypherpunk/manifesto.html>
- Timothy C. May, *The Crypto Anarchist Manifesto* — <https://activism.net/cypherpunk/crypto-anarchy.html>
- J. P. Barlow, *A Declaration of the Independence of Cyberspace* — <https://www.eff.org/cyberspace-independence>
- David Golumbia, *The Politics of Bitcoin: Software as Right-Wing Extremism*, University of Minnesota Press (2016): interpretación crítica.
- GameKyuubi, *I AM HODLING* (fuente primaria del término, 2013) — <https://bitcointalk.org/index.php?topic=375643.0>
- Jacob Evans, *Crypto-bros: anthropological and theological perspectives on cryptocurrency* (tesis, Oxford, 2024) — <https://ora.ox.ac.uk/objects/uuid:7c259f61-1032-490c-a076-2fc13446f90c>
- Merkley et al., *Crypto-influencers*, Review of Accounting Studies (2024) — <https://doi.org/10.1007/s11142-024-09838-4>
- A. Jagolinzer, *Market and regulatory implications of social identity cohorts*, Review of Accounting Studies (2024) — <https://doi.org/10.1007/s11142-024-09837-5>
- Auer y Tercero-Lucas, *Distrust or speculation?*, BIS Working Paper 951 — <https://www.bis.org/publ/work951.htm>
- Cornelli et al., *Crypto shocks and retail losses*, BIS Bulletin 69 — <https://www.bis.org/publ/bisbull69.htm>
- Makarov y Schoar, *Blockchain Analysis of the Bitcoin Market*, NBER w29396 — <https://www.nber.org/papers/w29396>
- Feichtinger et al., *The Hidden Shortcomings of (D)AOs* — <https://arxiv.org/abs/2302.12125>
- Barbereau et al., *Decentralised Finance's timocratic governance*, Technology in Society (2023) — <https://doi.org/10.1016/j.techsoc.2023.102251>
- Ethereum Foundation, *Hard Fork Completed* (2016) — <https://blog.ethereum.org/2016/07/20/hard-fork-completed>
- BIP 141, *Segregated Witness* — <https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki>
- BIP 148, activación obligatoria de SegWit por los usuarios — <https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki>
- Uniswap Labs, *Introducing UNI* — <https://blog.uniswap.org/uni>

## Actualidad del ecosistema (hitos recientes)

El contenido se mantiene al día con la hoja de ruta de Ethereum y del ecosistema.
Hitos relevantes que el material tiene en cuenta:

- **The Merge** (2022) — Ethereum pasó de Proof of Work a Proof of Stake.
- **Shapella** (2023) — habilitó el retiro de *staking*.
- **Dencun / EIP-4844** (marzo 2024) — *blobs* de datos que abarataron drásticamente los rollups (proto-danksharding).
- **Pectra / EIP-7702** (2025) — mejoras de abstracción de cuenta para EOAs y más capacidad de *blobs*.
- **Roadmap en curso** — danksharding completo, *statelessness* (árboles Verkle), separación proponente-constructor (PBS) y *restaking*. Se presentan como **dirección**, no como hechos consumados.

> ⚠️ Verifica siempre contra la fuente primaria. Las cifras concretas (TPS, comisiones,
> número de validadores, TVL de un puente) cambian a diario; este material enseña los
> **principios** y señala explícitamente qué datos debes consultar en vivo.

---

## 🧭 Navegación

[📚 Currículo](../curriculum/README.md) · [🔗 Recursos oficiales](recursos-oficiales.md) · [🗺️ Roadmap](../ROADMAP.md) · [🏠 Inicio](../README.md)
