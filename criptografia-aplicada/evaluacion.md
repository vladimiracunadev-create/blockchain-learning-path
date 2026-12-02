# Evaluación y rúbrica

> [⬅️ Índice](README.md)

## Preguntas de razonamiento

1. Un proveedor dice «tus datos están cifrados porque están en blockchain». Refútalo.
2. ¿Qué diferencia hay entre autenticar con HMAC y firmar?
3. ¿Por qué repetir un nonce en GCM es más grave que un fallo de disponibilidad?
4. Elige derivación para una contraseña y para separar subclaves; justifica.
5. Una firma EIP-712 válida llega dos veces. ¿Quién debe rechazar la segunda?
6. ¿Qué cambia al rotar una KEK y qué no?
7. Distingue multisig, reparto de secretos y firma umbral.
8. ¿Se puede activar ML-DSA en tu billetera de Ethereum cambiando una biblioteca?
9. ¿Qué demuestra una atestación de compilación y qué no?
10. ¿Qué prueba una bitácora encadenada sin ancla externa?

<details><summary>Claves de corrección</summary>

1. Las cadenas públicas publican sus datos; el cifrado es una capa aparte.
2. HMAC usa clave compartida y no da no repudio; la firma se verifica con clave pública.
3. Rompe confidencialidad y permite falsificar.
4. Argon2id (o scrypt) para contraseñas; HKDF para material fuerte.
5. El verificador con estado: contrato o servicio con nonces persistentes.
6. Se re-envuelven DEK; el cuerpo no cambia; lo ya copiado sigue expuesto.
7. Reglas en cadena; reconstrucción del secreto; firma conjunta sin reconstruirlo.
8. No: la red define qué firmas acepta; haría falta soporte de protocolo o de cuenta.
9. Dónde y con qué flujo se construyó; no que el código sea benigno ni sustituye la firma de código de Windows o Android.
10. Consistencia interna; quien tenga la clave de sello puede reescribirla.

</details>

## Rúbrica del proyecto integrador

| Criterio | Inicial | Competente | Avanzado |
|---|---|---|---|
| Confidencialidad | cifra | cifrado autenticado con contexto | política de nonces y rotación justificadas |
| Claves | una clave fija | DEK y KEK separadas | ciclo de vida, recuperación y retiro probados |
| Cadena | publica datos | publica compromisos con sal | analiza metadatos y borrado |
| Autorización | por confianza | lista y entrega cifrada | roles, revocación y auditoría |
| Pruebas | camino feliz | positivas y negativas | propiedades y riesgo residual |

Aprueba quien alcanza «competente» en las cinco filas.
