# Amenazas residuales

> [⬅️ Índice](README.md)

Lo que sigue **no** queda resuelto por las prácticas ni por el proyecto integrador.

| Amenaza | Por qué persiste | Qué haría falta en un sistema real |
|---|---|---|
| Equipo o proceso comprometido | las claves existen en memoria de JavaScript | HSM, aislamiento, monitoreo |
| Borrado de memoria | el recolector de basura puede copiar secretos | lenguajes o hardware con control de memoria |
| KMS simulado | vive en el mismo proceso que los datos | servicio separado con identidad y auditoría |
| Pérdida de la frase de respaldo | no hay recuperación | custodia repartida y ensayos |
| Metadatos públicos | la cadena revela tiempos, emisores y relaciones | minimización y diseño de identificadores |
| Autorización engañada | una firma válida puede aprobar algo indebido | verificación independiente del contenido |
| Repartidor de confianza en FROST | conoce el secreto al generarlo | DKG y ceremonia auditada |
| Canales laterales | no se garantiza tiempo constante en toda biblioteca | bibliotecas y hardware evaluados |
| Dependencias | una biblioteca puede fallar o ser suplantada | versiones fijadas, auditoría, SBOM y revisión |
| Cuántica | las firmas de Bitcoin y Ethereum siguen siendo de curva elíptica | migración acordada por cada red |
| Contrato sin auditoría externa | las pruebas cubren lo que se pensó probar | revisión independiente y monitoreo |

Reglas permanentes: solo datos sintéticos, redes locales y claves desechables.
