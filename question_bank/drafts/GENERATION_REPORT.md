# BioStudy · Informe de generación del piloto

**30 preguntas · 120 afirmaciones · 9 temas · Estado DRAFT**

El banco `question_bank/drafts/pilot.json` usa el esquema 1 y la versión `1.0.0-pilot.1`. Las claves son propuestas de generación. La revisión académica independiente y la publicación quedan pendientes.

## Perfil del piloto

Hay **16 preguntas de nivel 4 o 5** y 26 de nivel 3 o superior. Las 14 preguntas transversales incluyen referencias a más de un tema. El piloto combina comparaciones anatómicas, secuencias de desarrollo y casos donde un mismo rasgo admite varios orígenes.

| Nivel | Operación | Objetivo global | Preguntas | Proporción | Afirmaciones |
|---:|---|---:|---:|---:|---:|
| 1 | Reconocimiento | 5 % | 1 | 3,3 % | 4 |
| 2 | Distinción | 10 % | 3 | 10,0 % | 12 |
| 3 | Combinación | 35 % | 10 | 33,3 % | 40 |
| 4 | Alteración sutil | 35 % | 11 | 36,7 % | 44 |
| 5 | Integración de condiciones y excepciones | 15 % | 5 | 16,7 % | 20 |

El objetivo porcentual corresponde al banco completo. Al redondear las cuotas del piloto se dio preferencia a los niveles altos en los empates. La dificultad se asignó durante la redacción y aún no se ha medido con respuestas de estudiantes.

## Cobertura de los nueve temas

La asignación principal es proporcional al número de unidades disponibles en cada tema, con reparto por restos mayores. El primer tema de `topics` identifica el bloque principal. La columna «Con presencia» incluye también los cruces y, por tanto, no es aditiva. Las unidades citadas se cuentan una sola vez por identificador.

| Tema | Principales | Con presencia | Afirmaciones que citan el tema | Unidades citadas / disponibles | ID principales |
|---|---:|---:|---:|---:|---|
| T08 · Meristemos | 3 | 6 | 15 | 29 / 57 | P001, P002, P003 |
| T09 · Protectores y secretores | 4 | 5 | 17 | 34 / 72 | P004, P005, P006, P007 |
| T10 · Parénquima y sostén | 2 | 3 | 10 | 25 / 50 | P008, P009 |
| T11 · Xilema y floema | 3 | 6 | 15 | 37 / 54 | P010, P011, P012 |
| T12 · Tallo | 3 | 8 | 17 | 27 / 65 | P013, P014, P015 |
| T13 · Raíz | 3 | 6 | 15 | 37 / 63 | P016, P017, P018 |
| T14 · Hoja | 3 | 3 | 12 | 30 / 69 | P019, P020, P021 |
| T15 · Flor | 4 | 6 | 19 | 43 / 73 | P022, P023, P024, P025 |
| T16 · Fruto y semilla | 5 | 6 | 21 | 54 / 94 | P026, P027, P028, P029, P030 |

Las 120 afirmaciones remiten a **316 de las 597 unidades** (52,9 %). Hay 357 referencias a 222 páginas físicas distintas, contando cada par de archivo y página una sola vez. Citar una unidad como apoyo no implica haber evaluado cada matiz que contiene.

## Técnicas y claves propuestas

El reparto resultante es de 61 afirmaciones verdaderas y 59 falsas. Aparecen 14 de las 16 combinaciones posibles, incluidas preguntas con las cuatro claves iguales. No se fijó un número de aciertos por pregunta. El blanco es una opción de respuesta del estudiante y no una tercera clave.

| Técnica principal | Afirmaciones | Técnica principal | Afirmaciones |
|---|---:|---|---:|
| G01 · Sustitución conceptual | 5 | G09 · Composición | 14 |
| G02 · Inversión funcional | 5 | G10 · Cantidad o ploidía | 5 |
| G03 · Origen | 9 | G11 · Terminología | 7 |
| G04 · Localización | 14 | G12 · Condiciones | 11 |
| G05 · Secuencia | 9 | G13 · Causalidad | 11 |
| G06 · Comparación taxonómica | 6 | G14 · Transversal | 11 |
| G07 · Generalización | 4 | G15 · Interpretación visual | 0 |
| G08 · Restricción | 9 |  |  |

Cada afirmación tiene una técnica principal. Una pregunta transversal puede reunir varias técnicas. El piloto es textual y autónomo. Las observaciones de cortes se describen en palabras y ninguna pregunta requiere una imagen externa o utiliza G15.

## Decisiones de redacción

- **P014 y P017.** Se distingue entre formar un meristemo y reconocer después sus derivados. Las situaciones describen qué puede deducirse de una sección de tallo o raíz.
- **P020.** Se comparan la fijación inicial del carbono y el ciclo de Calvin. Se evita clasificar hojas C4 a partir de exactamente cuatro células entre vainas, dato discrepante entre las láminas.
- **P023 y P029.** Se separan número de divisiones, células, núcleos y dotación cromosómica. Una cifra final correcta puede acompañar a una explicación causal falsa.
- **P027.** La clasificación exige distinguir la cantidad de flores, la unión de los carpelos y la participación del receptáculo.
- Se excluyeron los puntos controvertidos registrados en la extracción, entre ellos la regla general sobre espacios del colénquima, los porcentajes de agentes polinizadores y la textura exclusiva del endocarpo de la manzana.

## Fuentes y comprobaciones de formato

Se reutilizaron los nueve archivos de conocimiento y su informe de incidencias. Las fuentes académicas fueron los PDF originales de T08 a T16. El parcial anterior se consultó únicamente como guía de estilo. No se repitió la extracción.

El archivo cumple `question-bank.schema.json` (JSON Schema 2020-12). Contiene 30 identificadores de pregunta y 120 de afirmación, todos únicos. Cada bloque reúne cuatro enunciados con clave booleana, explicación, técnica, referencias y enlaces a unidades existentes. No hay textos idénticos. Los nombres de archivo corresponden al temario y la numeración física comienza en 1.

El concepto y la dificultad de cada pregunta se aplican a sus cuatro afirmaciones. Los identificadores se conservan al barajar el banco. La comprobación de estructura e integridad no sustituye la resolución a ciegas ni el contraste independiente de las claves con los apuntes.

## Índice para localizar las preguntas

| ID | Tema principal y cruces | Nivel | Concepto |
|---|---|---:|---|
| BIO-P001 | T08, T10 | 3 | Diferenciación y sistemas de tejidos |
| BIO-P002 | T08, T13 | 4 | Crecimiento apical e intercalar |
| BIO-P003 | T08, T13, T12 | 5 | Origen y actividad de los meristemos laterales |
| BIO-P004 | T09 | 3 | Intercambio gaseoso a través de las cubiertas |
| BIO-P005 | T09, T12, T13 | 4 | Barreras epidérmicas y absorción |
| BIO-P006 | T09 | 4 | Vías de secreción y formación de cavidades |
| BIO-P007 | T09 | 2 | Localización y productos de las estructuras secretoras |
| BIO-P008 | T10, T11 | 3 | Especialización de los parénquimas |
| BIO-P009 | T10 | 4 | Interpretación de cortes de tejidos mecánicos |
| BIO-P010 | T11 | 4 | Continuidad de la conducción en el xilema |
| BIO-P011 | T11 | 3 | Transporte y especialización del floema |
| BIO-P012 | T11, T12 | 5 | Sistemas axial y radiomedular en un órgano leñoso |
| BIO-P013 | T12, T11 | 3 | Organización vascular del tallo primario |
| BIO-P014 | T12, T08 | 5 | Reconstrucción del crecimiento secundario del tallo |
| BIO-P015 | T12, T08, T09, T11 | 4 | Función y persistencia de los tejidos leñosos |
| BIO-P016 | T13 | 4 | Maduración de las barreras radicales |
| BIO-P017 | T13, T12, T08 | 5 | Formación de los meristemos laterales de la raíz |
| BIO-P018 | T13 | 3 | Origen, anatomía y adaptaciones de la raíz |
| BIO-P019 | T14 | 3 | Orientación y especialización del limbo |
| BIO-P020 | T14 | 5 | Compartimentación de la fijación de carbono |
| BIO-P021 | T14, T12 | 4 | Adaptaciones foliares al medio |
| BIO-P022 | T15 | 1 | Piezas de la flor de angiospermas |
| BIO-P023 | T15 | 4 | Desarrollo de los gametofitos |
| BIO-P024 | T15, T16 | 4 | Carpelos, lóculos e inserción de los óvulos |
| BIO-P025 | T15 | 3 | Polinización y compatibilidad |
| BIO-P026 | T16 | 2 | Apertura y estructura de los frutos secos |
| BIO-P027 | T16, T15 | 4 | Número de flores, carpelos y frutos |
| BIO-P028 | T16 | 3 | Capas del pericarpo y maduración |
| BIO-P029 | T16, T15 | 3 | Doble fecundación y tejidos de la semilla |
| BIO-P030 | T16 | 2 | Unidades y mecanismos de dispersión |
