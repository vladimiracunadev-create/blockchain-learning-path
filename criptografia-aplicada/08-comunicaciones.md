# 08 · Comunicaciones: P2P, TLS y RPC

> [⬅️ Índice](README.md) · **Práctica:** CA14 · **Clases:** 5–8, 15, 33–34

## En palabras sencillas

Cifrar una conversación no sirve si estás hablando con un impostor. Primero hay que saber **con quién** y luego acordar claves nuevas para esa sesión.

## Definición formal

TLS 1.3 (RFC 9846, que en julio de 2026 reemplazó a RFC 8446) combina un acuerdo efímero (EC)DHE, firmas con certificados y derivación con HKDF:

```text
secreto = efímero_cliente · EFÍMERO_servidor
claves  = HKDF(secreto, transcripción)
```

`efímero_cliente` es una clave privada de un solo uso, `EFÍMERO_servidor` la pública correspondiente del otro lado y `transcripción` la huella de todos los mensajes del saludo. Al ser efímeras, robar más tarde la clave de identidad no descifra sesiones pasadas (**secreto hacia adelante**).

```mermaid
sequenceDiagram
  participant C as Cliente
  participant S as Servidor
  C->>S: clave efímera
  S->>C: clave efímera y firma sobre la transcripción
  C->>C: verificar con la identidad en la que ya confiaba
  C->>S: datos cifrados con claves derivadas
```

## Tres canales distintos en blockchain

| Canal | Protección habitual | Riesgo si falta |
|---|---|---|
| Entre nodos | Ethereum: transporte RLPx cifrado y autenticado por clave de nodo; Bitcoin: transporte v2 (BIP 324), cifrado sin autenticar al par | observación, censura, aislamiento (*eclipse*) |
| Aplicación → RPC | TLS, autenticación, lista de métodos | respuestas falsas, fuga de direcciones e IP |
| Administración del nodo | solo local o red privada | control remoto del nodo |

El cifrado del transporte **no** hace privada la transacción: terminará siendo pública. Y un nodo honesto en el canal no evita un ataque *Sybil* (muchas identidades falsas) ni sustituye al consenso.

## Modelo de amenazas (consenso y red)

Para cada actor indica qué puede: leer, retrasar, descartar, inventar o reordenar mensajes; cuántos nodos controla; y qué propiedad rompe (seguridad o vivacidad).

## Seguridad RPC

- Nunca expongas el RPC de un nodo con cuentas desbloqueadas.
- Autentica y limita métodos; el RPC de Bitcoin Core no está pensado para Internet.
- Contrasta respuestas críticas con un segundo proveedor o un nodo propio.
- Comprueba `chainId` antes de firmar.

## Práctica CA14

```bash
pnpm lab:ca14
```

| Función | Argumentos | Resultado |
|---|---|---|
| `identidad()` | ninguno | par Ed25519 |
| `saludo({ servidor, identidadEsperada, intermediario })` | identidad del servidor, clave confiada y simulación opcional | claves de envío y recepción, o excepción |

**Salida esperada:** «Claves de sesión coinciden: true» e «Intermediario: identidad no verificada».

> ⚠️ Es un **modelo didáctico**: sin certificados, negociación, confirmación de claves ni protección contra repetición. En sistemas reales usa TLS mediante la plataforma.

**Pruebas:** vector X25519 de RFC 7748; claves distintas por sentido; rechazo de intermediario y de identidad inesperada.

## Ejercicios

1. Si el cliente aprende la identidad del servidor en la misma conexión, ¿qué protege la firma?
2. Dibuja un ataque eclipse y dos mitigaciones.
3. ¿Qué revela un proveedor RPC aunque haya TLS?

<details><summary>Soluciones</summary>

1. Nada frente a un intermediario: la confianza debe llegar por otro canal.
2. Diversificar pares y redes, conexiones salientes ancladas, nodos propios y alertas de divergencia.
3. Las consultas, direcciones, IP y horarios: TLS protege el trayecto, no frente al destinatario.

</details>

## Errores frecuentes

Desactivar la validación de certificados «para probar»; usar la misma clave en ambos sentidos; confundir cifrado de transporte con anonimato.

## Límites de seguridad

TLS no protege los extremos comprometidos ni la disponibilidad; los metadatos de red siguen visibles.

## Casos reales

Secuestro de DNS o de la interfaz web de protocolos y proveedores RPC mal configurados.

## Glosario breve

**Efímero**: de un solo uso. **MitM**: intermediario malicioso. **Eclipse**: aislar a un nodo. **Sybil**: identidades fabricadas.

## Criterios de aceptación

Presentas un modelo de amenazas de los tres canales y demuestras el rechazo del intermediario.

## Fuentes primarias

- [RFC 9846, TLS 1.3](https://www.rfc-editor.org/info/rfc9846) (reemplaza a [RFC 8446](https://www.rfc-editor.org/info/rfc8446))
- [BIP 324, transporte v2](https://github.com/bitcoin/bips/blob/master/bip-0324.mediawiki)
- [Ethereum devp2p · RLPx](https://github.com/ethereum/devp2p/blob/master/rlpx.md)
- [Bitcoin Core · JSON-RPC](https://github.com/bitcoin/bitcoin/blob/master/doc/JSON-RPC-interface.md)

Consulta: 2026-12-02.

---

## 🧭 Navegación

[⬅️ 07](07-poscuantica.md) · [➡️ 09 · Claves y respaldos](09-claves-y-respaldos.md)
