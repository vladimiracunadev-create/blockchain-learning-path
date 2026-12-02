# 04 · Firmas, dominios y repetición

> [⬅️ Índice](README.md) · **Prácticas:** CA08, CA09 · **Clases:** 4, 9–16, 27–28

## En palabras sencillas

Firmar es sellar un mensaje con algo que solo tú tienes y que cualquiera puede comprobar. El peligro no suele ser que rompan el sello, sino que **reutilicen** un sello legítimo en otro lugar o por segunda vez.

## Definición formal

Un esquema de firma tiene `Gen → (sk, pk)`, `Sign(sk, m) → σ` y `Verify(pk, m, σ) → sí/no`: `sk` es la clave privada, `pk` la pública, `m` el mensaje y `σ` la firma.

**ECDSA** sobre secp256k1, con orden de grupo `q` y punto base `G`:

```text
R = k·G,  r = R.x mod q
s = k⁻¹ (z + r·d) mod q
```

`k` es un nonce secreto de un solo uso, `z` la huella del mensaje y `d` la clave privada. Repetir `k` en dos firmas revela `d` (se demuestra en LE2).

**Schnorr (BIP 340):**

```text
R = k·G
e = H(R ‖ P ‖ m)
s = k + e·d mod q
verificación: s·G = R + e·P
```

`P = d·G` es la clave pública y `e` el desafío. La linealidad permite agregar claves y firmas.

```mermaid
flowchart LR
  M["mensaje estructurado"] --> D["separador de dominio: app, versión, cadena, contrato"]
  D --> H["huella"] --> S["firma"]
  S --> V{"verificador"}
  V -->|"firmante, plazo, nonce"| OK["aceptar una vez"]
  V -->|"cualquier fallo"| NO["rechazar"]
```

## Comparación

| Esquema | Dónde | Clave pública / firma en la práctica | Nota |
|---|---|---|---|
| ECDSA secp256k1 | Bitcoin (previo a Taproot), Ethereum | 33 / 64 bytes | exige nonce correcto y control de maleabilidad |
| Schnorr BIP 340 | Taproot | 32 / 64 bytes | lineal; base de MuSig2 y FROST |
| Ed25519 (RFC 8032) | otras cadenas, firmas de artefactos | 32 / 64 bytes | nonce determinista |

En Ethereum las transacciones usan ECDSA con recuperación de clave; la dirección se deriva de Keccak-256 de la clave pública.

## Maleabilidad y reglas por red

Si `(r, s)` es válida, `(r, q − s)` también lo es matemáticamente. Ethereum exige `s ≤ q/2` en transacciones desde EIP-2. En Bitcoin, BIP 146 describe la regla *low-S* pero figura como cerrado: es política de retransmisión extendida, **no** la cites como regla de consenso. Los contratos que llaman a `ecrecover` deben comprobarlo ellos mismos.

## Replay: quién protege contra qué

| Capa | Defensa |
|---|---|
| Transacción Ethereum | nonce de cuenta y `chainId` (EIP-155) |
| Mensaje estructurado | dominio EIP-712 + nonce y plazo **de la aplicación** |
| `permit` (EIP-2612) | nonce por propietario y plazo |
| Contratos como firmantes | EIP-1271: el contrato decide |
| Delegación (EIP-7702) | cadena y nonce de la autorización (ver LE4) |
| Bitcoin | cada UTXO se gasta una vez; el `sighash` compromete qué se firma (BIP 143, BIP 341) |

> EIP-712 define **cómo** se codifica y firma; **no** impide por sí solo la repetición.

## Práctica CA08 · Comparar firmas

```bash
pnpm lab:ca08
```

`comparar(mensaje)` devuelve, por esquema, tamaños y dos booleanos: `original` (debe ser `true`) y `alterado` (`false`). `ESQUEMAS` expone `claves()`, `firmar(m, sk)` y `verificar(f, m, pk)`.

## Práctica CA09 · EIP-712

```bash
pnpm lab:ca09
```

| Función | Argumentos | Resultado |
|---|---|---|
| `dominio(chainId, contrato)` | red y verificador | objeto de dominio |
| `firmarOrden(cuenta, chainId, contrato, orden)` | cuenta de prueba | firma hexadecimal |
| `crearVerificador({chainId, contrato, autorizado})` | política del verificador | función `aceptar(orden, firma, ahora)` |

**Salida esperada:** `aceptada → repetición`.

**Pruebas:** vectores de RFC 8032, BIP 340 y el ejemplo «Mail» de EIP-712; rechazo de firma modificada, clave ajena, variante maleable, otra cadena, otro contrato, orden vencida y orden alterada. El mismo control se verifica en Solidity en `projects/proteccion-documental`.

## Ejercicios

1. Quita `nonce` de la orden. ¿Qué ataque vuelve?
2. ¿Por qué el verificador no debe tomar el dominio del mensaje recibido?
3. El nonce usado se guarda en memoria. ¿Qué ocurre al reiniciar?

<details><summary>Soluciones</summary>

1. La misma firma autoriza la operación tantas veces como se envíe.
2. El atacante elegiría un dominio para el que la firma ya es válida.
3. Se olvidan los usados: el estado antirrepetición debe persistir o vivir en el contrato.

</details>

## Errores frecuentes

Firmar huellas opacas que el usuario no puede leer; omitir plazo; aceptar `address(0)` de `ecrecover`; creer que una firma válida implica autorización.

## Límites de seguridad

Shor rompería ECDSA, Schnorr y Ed25519 con un ordenador cuántico suficientemente grande. Una firma no demuestra identidad legal ni consentimiento informado.

## Casos reales

Suplantación mediante firmas de aprobación (`permit`, órdenes de mercados) y reutilización de nonce ECDSA en billeteras mal implementadas.

## Glosario breve

**Separador de dominio**: huella del contexto de uso. **Maleabilidad**: otra firma válida para el mismo mensaje. **Replay**: reenvío de una autorización legítima.

## Criterios de aceptación

Rechazas al menos cinco variantes inválidas y explicas qué defensa actúa en cada una.

## Fuentes primarias

- [BIP 340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki) · [BIP 341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki) · [BIP 143](https://github.com/bitcoin/bips/blob/master/bip-0143.mediawiki)
- [EIP-712](https://eips.ethereum.org/EIPS/eip-712) · [EIP-155](https://eips.ethereum.org/EIPS/eip-155) · [EIP-2](https://eips.ethereum.org/EIPS/eip-2) · [EIP-1271](https://eips.ethereum.org/EIPS/eip-1271) · [EIP-2612](https://eips.ethereum.org/EIPS/eip-2612) · [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702)
- [RFC 8032, EdDSA](https://datatracker.ietf.org/doc/rfc8032/)

Consulta: 2026-12-02 (las EIP citadas figuran como finales).

---

## 🧭 Navegación

[⬅️ 03](03-hibrido-y-derivacion.md) · [➡️ 05 · Contratos y OWASP](05-contratos-y-owasp.md)
