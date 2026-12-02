# Guía del instructor

> [⬅️ Índice](README.md) · [Syllabus general](../instructor/syllabus.md)

## Cómo integrarla sin alargar el programa

Cada clase enlaza su unidad desde la sección «Criptografía aplicada en esta clase». Trabaja una práctica cuando la clase correspondiente la necesite; no la impartas como bloque separado salvo en un taller intensivo.

| Momento | Prácticas | Duración orientativa |
|---|---|---|
| Fundamentos (clases 3–8) | CA01–CA07, CA14 | 6 h |
| Bitcoin, Ethereum y contratos (9–24) | CA08–CA10 | 4 h |
| Privacidad y arquitectura (25–32) | CA11–CA13 | 3 h |
| Infraestructura (33–38) | CA15, CA16, CA18 | 3 h |
| Custodia y auditoría (53–66) | CA17, CA19, CA20 y proyecto | 6 h |

## Preparación

Ejecuta `pnpm install --frozen-lockfile` y `pnpm test` antes de la sesión. CA06 y CA15 tardan por diseño.

## Dinámicas

- Pide predecir el resultado antes de ejecutar cada rechazo.
- Haz que un grupo escriba el ataque y otro la prueba que lo detecta, siempre en local.
- Cierra cada sesión con una frase de «esto no protege contra…».

## Errores que conviene corregir en voz alta

«Hash = cifrado», «firmado = autorizado», «en la cadena = privado», «poscuántico = compatible».

## Seguridad de la clase

Ninguna práctica necesita claves reales, fondos ni servicios externos. Si alguien pega una frase semilla real, detén el ejercicio y considera esa clave comprometida.
