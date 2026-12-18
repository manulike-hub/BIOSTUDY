# BioStudy · Ampliación del banco de Biología

**100 preguntas · 400 afirmaciones · 199 verdaderas y 201 falsas.** Versión `1.0.0-expanded.1`, esquema 1.

Las 30 primeras preguntas coinciden íntegramente y en orden con `question_bank/published/pilot.json`. Conservan el estado `PUBLISHED`. Las 70 nuevas, de `BIO-E031` a `BIO-E100`, quedan en `DRAFT` con 280 afirmaciones, 138 verdaderas y 142 falsas. Cada afirmación incluye clave propuesta, explicación, técnica, unidades de conocimiento y páginas físicas de los PDF.

## Dificultad

| Nivel | Piloto | Nuevas | Total |
|---|---:|---:|---:|
| 1 · Reconocimiento | 1 | 2 | 3 |
| 2 · Distinción | 3 | 7 | 10 |
| 3 · Combinación | 10 | 23 | 33 |
| 4 · Alteración sutil | 11 | 26 | 37 |
| 5 · Integración de condiciones y excepciones | 5 | 12 | 17 |

## Cobertura temática

Cada pregunta cuenta una vez en cada tema que figura en su campo `topics`. Hay 39 preguntas multitemáticas nuevas y 53 en total. Las columnas temáticas no son aditivas.

| Tema | Piloto | Nuevas | Total |
|---|---:|---:|---:|
| 8 · Meristemos | 6 | 14 | 20 |
| 9 · Tejidos protectores y secretores | 5 | 21 | 26 |
| 10 · Parénquimas y tejidos mecánicos | 3 | 17 | 20 |
| 11 · Xilema y floema | 6 | 11 | 17 |
| 12 · Tallo | 8 | 15 | 23 |
| 13 · Raíz | 6 | 13 | 19 |
| 14 · Hoja | 3 | 14 | 17 |
| 15 · Flor | 6 | 15 | 21 |
| 16 · Fruto y semilla | 6 | 13 | 19 |

Se reutilizó la base existente sin repetir la extracción. El banco cita 574 de sus 597 unidades, 258 que el piloto no citaba. Se consultaron páginas seleccionadas de los nueve PDF originales y se usó el examen solo como guía de estilo. Se respetaron las exclusiones del informe de extracción. Las nuevas preguntas son textuales.

## Comprobaciones y límites

El archivo supera el esquema JSON. Se comprobaron la igualdad del piloto, los 500 identificadores únicos, los 400 textos distintos, la existencia de las unidades citadas y los rangos de página. Estas comprobaciones no descartan solapamientos conceptuales ni certifican las claves o la dificultad.

**Pendiente de revisión académica independiente.** La aplicación exige que todas las preguntas estén en `PUBLISHED`. Por ello, el banco mixto cumple el esquema de datos y queda fuera de la carga directa hasta completar la revisión y publicación. No se modificaron la aplicación ni el banco publicado.
