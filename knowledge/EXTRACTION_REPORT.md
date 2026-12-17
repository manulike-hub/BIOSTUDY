# BioStudy · Extracción de los temas 8–16

**597 unidades evaluables** en nueve archivos JSON. De las 330 páginas físicas, 315 aportan información o ilustraciones vinculadas a unidades y 15 corresponden a material de organización o sin contenido evaluable. Los nueve PDF fueron accesibles. No se detectaron páginas completas ilegibles ni quedaron páginas pendientes.

## Cobertura por tema

| Tema | Contenido | Páginas | Con evidencia | Sin unidades | Unidades |
|---|---|---:|---:|---:|---:|
| T08 | Tejidos meristemáticos | 28 | 26 | 2 | 57 |
| T09 | Tejidos protectores y secretores | 41 | 39 | 2 | 72 |
| T10 | Parénquima y tejidos mecánicos | 29 | 26 | 3 | 50 |
| T11 | Xilema y floema | 29 | 27 | 2 | 54 |
| T12 | El tallo | 48 | 47 | 1 | 65 |
| T13 | La raíz | 41 | 40 | 1 | 63 |
| T14 | La hoja | 40 | 39 | 1 | 69 |
| T15 | La flor | 30 | 29 | 1 | 73 |
| T16 | El fruto y la semilla | 44 | 42 | 2 | 94 |
| **Total** | **9 temas** | **330** | **315** | **15** | **597** |

## Uso y alcance

La carpeta `knowledge/` reúne una lista JSON por tema. Cada registro incluye los nueve campos previstos en el contrato de conocimiento. Los identificadores siguen el formato `T08-K001`. Las referencias usan el nombre exacto de archivo en `sources/syllabus/` y la página física, contando la primera como 1. Cuando hay varias referencias, la evidencia se interpreta en conjunto. Una ilustración puede complementar una explicación situada en otra página.

Las condiciones y excepciones se leen junto con la proposición y el apartado. Un campo vacío indica que no se anotó un matiz aparte. Las relaciones conectan contenidos afines, incluso entre temas. Una relación no implica equivalencia. Los ejemplos se mantienen dentro del alcance del material docente.

Se utilizaron únicamente los nueve PDF docentes. Se aprovechó la extracción previa de texto y se consultaron las vistas de las láminas, con atención a esquemas, tablas y micrografías. La revisión visual fue selectiva en los detalles pequeños. No se interpretaron estructuras dudosas por el color ni se atribuyeron nombres sin apoyo en los apuntes. El examen modelo quedó fuera. No se generaron preguntas ni código de aplicación.

## Validación de los archivos

- Los nueve JSON se abrieron correctamente. Sus 597 identificadores son únicos.
- Las 866 referencias apuntan a nombres y números de página válidos. Las relaciones remiten a unidades existentes y son recíprocas.
- Cada página figura en el registro siguiente, con sus unidades asociadas o el motivo de exclusión.
- La comprobación final fue estructural. No se realizó una segunda revisión académica independiente de cada proposición.

## Incidencias, límites y exclusiones

Las proposiciones en conflicto se han acotado o excluido. Las lecturas señaladas como dudosas no deben utilizarse como claves de corrección.

| Tema y páginas | Decisión de extracción |
|---|---|
| T08 · 5 | La entrada de las algas lleva signos de interrogación. Se excluye su asignación a un grupo y se evita extender la doble fecundación de T15 a todas las fanerógamas. |
| T08 · 23, 28 y T12 · 22 | El texto de T08 cita parénquima cortical como origen del felógeno del tallo. El resumen y T12 añaden colénquima. Se admiten como posibilidades, sin exigir un origen único. |
| T09 · 5 y T12 · 45 | El modelo de célula epidérmica ordinaria sin cloroplastos tiene un caso especial en las plantas acuáticas. Se conserva el contexto de cada descripción. |
| T09 · 34, 39–41 | La foto de Tradescantia es apoyo visual. Se omiten el dato coyuntural de producción de resina y la lista de alcaloides de la pág. 41. No se asigna al látex una función fisiológica definitiva. |
| T10 · 6 | Se conserva la relación de la luz con los plastos y la descripción de la solanina. La enumeración clínica queda fuera de las unidades de anatomía vegetal. |
| T10 · 11, 13 | La pág. 11 niega los espacios intercelulares de forma general, mientras que la pág. 13 los muestra en el colénquima lagunar. Se excluye la regla general y se conserva la observación restringida al tipo lagunar. La pág. 11 también combina origen desconocido y meristemo fundamental. Se omite la atribución inequívoca de origen. |
| T10 · 21, 29 | Se evita calificar la pared como elástica e indeformable a la vez. La tabla final está en blanco y no se rellena con respuestas supuestas. |
| T11 · 4–5 y T13 · 21–26 | La orientación interna y externa de un haz caulinar no se utiliza para interpretar la alternancia de haces radiales de la raíz. |
| T11 · 7 y T12 · 42 | Se omite que solo los tejidos vasculares recién formados conducen en toda la planta. T12 caracteriza la albura por su actividad sin establecer un límite anual. |
| T11 · 17, 23–24 y T12 · 1, 32, 39 | El orden de fibras y parénquima cambia entre índice y desarrollo. T11 rotula de nuevo el apartado de cribosos como 2.1. T12 repite gimnospermas en el índice. Se han usado los encabezados temáticos del desarrollo y la página física. |
| T14 · 6 | El ejemplo lleva rótulos incompatibles de hoja paripinnada e imparipinnada. Solo se utiliza para reconocer raquis y folíolos. |
| T14 · 17–18, 22, 24–25, 27 | Para C4 se indican tanto menos de cuatro como de dos a cuatro células entre vainas. Se evita el límite numérico de C4 y no se clasifica una muestra con exactamente cuatro por ese dato. Se conserva la anatomía Kranz, la distribución de cloroplastos y la localización del ciclo de Calvin. |
| T15 · 8–11 | La frase sobre formación del polen por meiosis resume varias etapas. Se separan las microsporas obtenidas por meiosis de las mitosis posteriores, tal como muestran las págs. 9–11. |
| T15 · 18–20, 27, 30 | La célula polar aparece abreviada como 2n y también se representan dos núcleos n + n. Se registra la presencia de dos núcleos polares sin atribuirles individualmente ploidía diploide. |
| T15 · 25–26 | Los porcentajes de hidrofilia y anemofilia tienen denominador ambiguo. Se excluye el reparto porcentual entre los agentes de polinización. |
| T16 · 2–3, 8, 38 | La fórmula general de fruto y semillas se limita al desarrollo habitual. Se separan los frutos accesorios y los partenocárpicos. |
| T16 · 9, 18, 26 | Para la manzana aparecen las descripciones membranoso y cartilaginoso. Se omite la elección de una textura exclusiva para la manzana y se conserva la descripción general del pomo de la pág. 18. |
| T16 · 11, 22, 24–25 | La tabla separa eterio y poliaquenio, mientras que la pág. 22 los reúne. Se conservan los aquenios del receptáculo carnoso de la fresa. La descripción de la sorosis de piña no se extiende a la mora de Morus nigra, descrita con drupas. |
| T16 · 31, 33, 37 | La semilla se esquematiza con tres partes, aunque el endospermo puede faltar en la madurez. La ploidía 3n se restringe al contexto de doble fecundación de angiospermas. |

## Registro por página

Los códigos de unidad se abrevian dentro de cada tema. Por ejemplo, K001 en T08 corresponde a T08-K001. La misma unidad puede aparecer en varias páginas. El guion indica que no se creó una unidad.

### T08 · Tejidos meristemáticos

Fuente · `Tema08-Tejidos meristemáticos.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Programa de la unidad y prácticas | — |
| 2 | Portada e índice | — |
| 3 | Tejido vegetal · División celular · Diversidad celular · Tejidos adultos | K001, K002, K003, K004, K005, K006 |
| 4 | Tejidos adultos · Origen de los tejidos · Sistemas de tejidos | K006, K007, K008, K009, K010, K011, K012 |
| 5 | Grupos vegetales · Cotiledones | K013, K014, K015, K016, K017, K018 |
| 6 | Autoperpetuación | K019, K020 |
| 7 | Célula meristemática | K021, K022 |
| 8 | Crecimiento primario · Crecimiento secundario | K023, K024, K025 |
| 9 | Crecimiento primario · Crecimiento secundario | K024, K025 |
| 10 | Crecimiento secundario · Meristemos apicales | K025, K027 |
| 11 | Meristemos apicales | K026, K027 |
| 12 | Derivados primarios · Ápice caulinar | K028, K029, K030, K031 |
| 13 | Derivados primarios · Haz vascular primario | K028, K029, K032 |
| 14 | Derivados primarios · Caliptra | K028, K029, K033, K034 |
| 15 | Zonas de la raíz | K035, K036 |
| 16 | Meristemos intercalares | K037, K038 |
| 17 | Roseta | K039, K040 |
| 18 | Meristemos laterales | K041, K042, K043 |
| 19 | Cambium vascular del tallo · Cambium vascular de la raíz · Actividad vascular | K044, K045, K046, K047, K048 |
| 20 | Cambium vascular del tallo | K044, K045 |
| 21 | Actividad vascular · Anillos de crecimiento | K048, K049, K050 |
| 22 | Cambium vascular del tallo · Actividad vascular | K045, K047 |
| 23 | Origen del felógeno · Peridermis · Actividad del felógeno | K051, K052, K053, K054, K055, K056, K057 |
| 24 | Peridermis | K055 |
| 25 | Peridermis | K055 |
| 26 | Meristemos apicales | K026 |
| 27 | Crecimiento secundario · Meristemos apicales | K025, K027 |
| 28 | Derivados primarios · Peridermis | K028, K029, K030, K054 |

### T09 · Tejidos protectores y secretores

Fuente · `Tema09-Tejidos protectores y secretores.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Epidermis aérea · Organización epidérmica · Funciones epidérmicas | K001, K002, K003, K004, K005 |
| 3 | Organización epidérmica · Cámara subestomática | K002, K015 |
| 4 | Organización epidérmica | K003 |
| 5 | Células epidérmicas | K006, K007, K008 |
| 6 | Células epidérmicas | K007 |
| 7 | Cutícula · Espesor cuticular | K009, K010, K011, K012 |
| 8 | Cutícula | K009, K010, K011 |
| 9 | Estoma · Cámara subestomática | K013, K014, K015 |
| 10 | Estoma | K013, K014 |
| 11 | Estoma · Cámara subestomática | K013, K014, K015 |
| 12 | Turgencia y apertura · Transpiración | K016, K017, K018, K019 |
| 13 | Posición estomática · Criptas estomáticas | K020, K021, K022 |
| 14 | Tricomas · Funciones de los tricomas | K023, K024, K025, K026, K027 |
| 15 | Tricomas de olivo y plátano | K028 |
| 16 | Tricomas de geranio | K029 |
| 17 | Tricomas | K024 |
| 18 | Tricomas de olivo y plátano | K028 |
| 19 | Tricomas de epífitas | K030 |
| 20 | Rizodermis | K031, K032, K033 |
| 21 | Pelos radicales · Zona pilífera | K034, K035, K036 |
| 22 | Pelos radicales | K035 |
| 23 | Pelos radicales | K034 |
| 24 | Peridermis | K037, K038, K039 |
| 25 | Lenticelas · Lenticelas en frutos | K040, K041, K043 |
| 26 | Lenticelas | K040, K041, K042 |
| 27 | Índice repetido antes de los tejidos secretores | — |
| 28 | Secreción externa · Tricomas glandulares | K044, K045, K046 |
| 29 | Tricomas glandulares · Glándulas de sal | K047, K048 |
| 30 | Pelos urticantes | K049, K050 |
| 31 | Nectarios florales · Nectarios extraflorales | K051, K052, K053 |
| 32 | Nectarios extraflorales | K053 |
| 33 | Gutación · Hidatodos | K054, K055, K056 |
| 34 | Gutación | K054 |
| 35 | Osmóforos | K057, K058 |
| 36 | Secreción interna | K059, K060, K061 |
| 37 | Espacios secretores · Ejemplos de espacios secretores | K062, K063, K064, K065 |
| 38 | Espacios secretores | K062, K063 |
| 39 | Resina | K066, K067 |
| 40 | Laticíferos | K068, K069, K070, K071 |
| 41 | Látex y caucho | K072 |

### T10 · Parénquima y tejidos mecánicos

Fuente · `Tema10-Tejidos parénquimaticos y mecánicos.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Función y origen · Células parenquimáticas | K001, K002, K003, K004, K005, K006, K007 |
| 3 | Distribución | K008 |
| 4 | Clorénquima | K009, K010 |
| 5 | Parénquima de reserva | K011, K012, K013 |
| 6 | Plastos de reserva | K014, K015 |
| 7 | Aerénquima | K016, K017 |
| 8 | Aerénquima | K016 |
| 9 | Parénquima acuífero | K018, K019, K020 |
| 10 | Índice repetido antes del sostén | — |
| 11 | Sostén en crecimiento · Pared del colénquima | K021, K022, K023, K024, K025 |
| 12 | Pared del colénquima | K024, K025 |
| 13 | Engrosamiento primario · Colénquima lagunar | K026, K027, K028, K029 |
| 14 | Engrosamiento primario | K026, K027, K028 |
| 15 | Localización caulinar · Localización foliar | K030, K031, K032 |
| 16 | Localización caulinar | K030 |
| 17 | Localización caulinar | K030, K031 |
| 18 | Localización caulinar | K031 |
| 19 | Localización foliar | K032 |
| 20 | Localización foliar | K032 |
| 21 | Sostén de órganos adultos · Células esclerenquimáticas | K033, K034, K035, K036, K037 |
| 22 | Fibras | K038, K039, K040 |
| 23 | Esclereidas · Células pétreas | K041, K042, K043, K044, K048 |
| 24 | Distribución del esclerénquima | K045 |
| 25 | Astroesclereidas | K046 |
| 26 | Mesófilo | K047 |
| 27 | Células pétreas | K048 |
| 28 | Diagnóstico por la pared | K049, K050 |
| 29 | Cuadro comparativo vacío, sin respuestas | — |

### T11 · Xilema y floema

Fuente · `Tema11-Tejidos conductores, xilema y floema.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Savia bruta · Fuente y sumidero | K001, K002, K003, K004 |
| 3 | Fuente y sumidero | K002, K003 |
| 4 | Disposición vascular | K005, K006 |
| 5 | Tejidos primarios · Sustitución vascular | K007, K008, K009, K010 |
| 6 | Tejidos primarios | K007 |
| 7 | Producción anual · Anillo anual | K011, K012, K013, K014, K015 |
| 8 | Anillo anual | K014, K015 |
| 9 | Composición del xilema · Traqueidas · Elementos de los vasos | K016, K017, K018, K019, K020, K021 |
| 10 | Traqueidas · Elementos de los vasos | K018, K019, K020, K021 |
| 11 | Circulación xilemática | K022, K023, K024 |
| 12 | Punteadura y perforación | K025 |
| 13 | Punteadura y perforación | K025, K026 |
| 14 | Fibras leñosas · Parénquima xilemático | K027, K028, K029, K030, K031 |
| 15 | Parénquima xilemático | K031 |
| 16 | Parénquima xilemático · Sistema vertical | K030, K031, K032 |
| 17 | Índice repetido antes del floema | — |
| 18 | Composición del floema · Células cribosas · Tubos cribosos | K033, K034, K035, K037, K038 |
| 19 | Áreas y placas cribosas · Calosa | K039, K040, K041, K042 |
| 20 | Tubos cribosos · Células acompañantes | K037, K043 |
| 21 | Células acompañantes | K043 |
| 22 | Células acompañantes | K043, K044 |
| 23 | Parénquima floemático · Fibras liberianas | K045, K046, K047 |
| 24 | Células cribosas · Tubos cribosos | K035, K036, K038 |
| 25 | Organización secundaria | K048, K049 |
| 26 | Gimnospermas · Angiospermas | K051, K052, K053, K054 |
| 27 | Gimnospermas · Angiospermas | K051, K052, K054 |
| 28 | Gimnospermas · Angiospermas | K051, K054 |
| 29 | Organización secundaria · Orden de los tejidos | K048, K050 |

### T12 · El tallo

Fuente · `Tema12- El tallo.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Brote · Continuidad de sistemas | K001, K003, K004 |
| 3 | Brote · Funciones caulinares | K001, K002, K005, K006, K007 |
| 4 | Organización caulinar | K008, K009 |
| 5 | Organización caulinar | K009 |
| 6 | Organización transversal · Cilindro continuo · Haces dispersos | K010, K015, K018 |
| 7 | Organización transversal · Epidermis y córtex · Médula · Cilindro continuo · Cilindro discontinuo | K010, K011, K012, K013, K014, K015, K016, K017 |
| 8 | Organización transversal · Cilindro continuo | K010, K015 |
| 9 | Organización transversal · Cilindro discontinuo | K010, K016, K017 |
| 10 | Cilindro discontinuo | K016, K017 |
| 11 | Haces dispersos · Tejido fundamental | K018, K019, K020, K021 |
| 12 | Haces dispersos · Haz de monocotiledónea | K018, K019, K022 |
| 13 | Haces dispersos · Tejido fundamental | K018, K019, K020, K021 |
| 14 | Tallos huecos | K023 |
| 15 | Maíz | K024 |
| 16 | Haz de monocotiledónea · Diagnóstico del tallo primario | K022, K025 |
| 17 | Secuencia de engrosamiento | K026 |
| 18 | Secuencia de engrosamiento | K026 |
| 19 | Continuidad vascular · Cambium en haces | K028, K029 |
| 20 | Cambium en haces | K029 |
| 21 | Secuencia de engrosamiento | K027 |
| 22 | Felógeno caulinar | K030, K031 |
| 23 | Felógeno caulinar | K031 |
| 24 | Continuidad vascular | K028 |
| 25 | Persistencia de haces | K032 |
| 26 | Cierre del cilindro | K033 |
| 27 | Sección del pino · Cilindro de gimnospermas | K034, K035, K036 |
| 28 | Sección del pino · Conductos y anillos | K034, K037 |
| 29 | Sección del pino · Conductos y anillos | K034, K037 |
| 30 | Sección del pino · Conductos y anillos · Restos de floema | K034, K037, K038 |
| 31 | Sección del pino · Restos de floema | K034, K038 |
| 32 | Organización secundaria | K039, K040, K041 |
| 33 | Hipérico | K042 |
| 34 | Anillos y radios | K043, K044 |
| 35 | Anillos y radios | K043 |
| 36 | Anillos y radios | K043, K044 |
| 37 | Anillos y radios | K043 |
| 38 | Lenticelas caulinares | K045, K046 |
| 39 | Diagnóstico de la madera · Diagnóstico del floema | K047, K048, K049 |
| 40 | Diagnóstico de la madera | K047, K048 |
| 41 | Diagnóstico de la madera | K047, K048 |
| 42 | Albura · Duramen · Organización del tallo leñoso | K050, K051, K052, K053, K054, K055 |
| 43 | Organización del tallo leñoso | K054 |
| 44 | Organización del tallo leñoso | K054 |
| 45 | Aerénquima · Tallo acuático | K056, K058, K059, K060, K061 |
| 46 | Aerénquima | K057 |
| 47 | Tallo xerófito · Reserva de agua | K062, K063, K064, K065 |
| 48 | Reserva de agua | K065 |

### T13 · La raíz

Fuente · `Tema13- La raíz.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Raíz principal | K001, K002 |
| 3 | Ramificación radical | K003 |
| 4 | Ramificación radical · Raíces adventicias | K004, K005, K006 |
| 5 | Sistemas radicales | K007, K008 |
| 6 | Sistemas radicales | K007, K008 |
| 7 | Organización longitudinal · Rizodermis | K009, K014 |
| 8 | Mucílago | K010 |
| 9 | Mucílago | K010 |
| 10 | Organización longitudinal · Zonas y medidas | K009, K011, K012, K013 |
| 11 | Rizodermis | K014, K015 |
| 12 | Córtex radical · Exodermis · Suberificación externa | K016, K017, K018, K019, K020, K021 |
| 13 | Exodermis | K019 |
| 14 | Banda de Caspary · Maduración endodérmica · Células de paso · Zonas viejas | K022, K024, K025, K026, K027 |
| 15 | Banda de Caspary · Maduración endodérmica | K022, K024, K025 |
| 16 | Absorción selectiva | K023 |
| 17 | Absorción selectiva · Células de paso · Zonas viejas | K023, K026, K027 |
| 18 | Periciclo | K028, K029, K030 |
| 19 | Emergencia lateral | K031 |
| 20 | Emergencia lateral | K031 |
| 21 | Haces radiales · Número de radios · Raíces pentarcas y exarcas · Raíz poliarca · Médula radical | K032, K033, K034, K035, K036, K038, K039 |
| 22 | Haces radiales · Número de radios | K032, K033, K034 |
| 23 | Número de radios · Diagnóstico primario | K034, K040 |
| 24 | Número de radios · Diagnóstico primario | K034, K040 |
| 25 | Raíz poliarca | K036, K037 |
| 26 | Raíz poliarca · Diagnóstico primario · Tipo de xilema | K037, K040, K041 |
| 27 | Cambium lobulado · Peridermis radical | K042, K043, K046 |
| 28 | Cambium circular · Peridermis radical | K044, K045, K046, K047, K048 |
| 29 | Orden radial · Pino | K049, K050, K051, K052, K053 |
| 30 | Pino · Gimnospermas | K052, K054 |
| 31 | Gimnospermas | K054 |
| 32 | Orden radial · Dicotiledóneas | K049, K050, K051, K055 |
| 33 | Dicotiledóneas | K055 |
| 34 | Dicotiledóneas | K055 |
| 35 | Anillo radical | K056 |
| 36 | Gimnospermas · Dicotiledóneas | K054, K055 |
| 37 | Aerénquima radical · Función del aerénquima | K057, K058 |
| 38 | Aerénquima radical | K057 |
| 39 | Aerénquima radical | K057 |
| 40 | Neumatóforos y raíces zanco | K059, K060 |
| 41 | Adaptación al ambiente | K061, K062, K063 |

### T14 · La hoja

Fuente · `Tema14- La hoja.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Primordios foliares | K001, K002 |
| 3 | Limbo · Inserción foliar · Hojas simples y compuestas | K003, K004, K005, K006, K007, K008 |
| 4 | Hojas simples y compuestas · Estípulas | K008, K010 |
| 5 | Inserción foliar · Hojas simples y compuestas | K005, K006, K007, K008 |
| 6 | Hojas simples y compuestas | K008, K009 |
| 7 | Disposición de las hojas | K011, K012 |
| 8 | Nerviación | K014 |
| 9 | Nerviación · Nerviación por grupos | K013, K015, K016, K017 |
| 10 | Epidermis y mesófilo | K018 |
| 11 | Epidermis y mesófilo · Empalizada · Parénquima lagunar · Nervios foliares · Vaina perivascular | K018, K019, K020, K021, K022, K023, K024, K025, K026, K027 |
| 12 | Epidermis y mesófilo · Empalizada · Parénquima lagunar · Nervios foliares | K018, K020, K021, K022, K023, K025 |
| 13 | Parénquima lagunar · Nervios foliares | K022, K024, K025 |
| 14 | Nervios foliares | K024, K026 |
| 15 | Hojas de sol y sombra | K028 |
| 16 | Tricomas | K029 |
| 17 | Morfología y epidermis · Mesófilo y nervios · Separación de vainas en C3 | K030, K031, K032, K033, K034, K036 |
| 18 | Mesófilo y nervios · Células buliformes · Separación de vainas en C3 | K033, K034, K035, K036 |
| 19 | Separación de vainas en C3 · Ejemplos C3 | K036, K037 |
| 20 | Células buliformes · Ejemplos C3 | K035, K037 |
| 21 | Mesófilo y nervios | K032, K033 |
| 22 | Separación de vainas en C3 | K036 |
| 23 | Hoja C3 · Anatomía Kranz · Mesófilo C4 · Vaina C4 | K038, K039, K042, K043, K044, K045, K046 |
| 24 | Anatomía Kranz · Mesófilo C4 · Vaina C4 | K042, K043, K044, K045, K046 |
| 25 | Ejemplos C4 | K047 |
| 26 | Ejemplos C4 | K047 |
| 27 | Separación de vainas en C3 · Hoja C3 · Distribución de cloroplastos · Vaina C4 · Ejemplos C4 | K036, K038, K040, K041, K045, K046, K047, K048 |
| 28 | Acícula de pino | K049, K050, K051 |
| 29 | Acícula de pino · Tejido de transfusión | K049, K050, K051, K052, K053 |
| 30 | Acícula de pino · Tejido de transfusión | K049, K050, K051, K052 |
| 31 | Hojas acuáticas · Aerénquima foliar | K054, K055, K056, K057, K058 |
| 32 | Aerénquima foliar | K058 |
| 33 | Aerénquima foliar | K057 |
| 34 | Xerófitas suculentas · Xerófitas | K059, K061, K062, K063, K064 |
| 35 | Xerófitas suculentas | K059, K060 |
| 36 | Enrollamiento foliar | K065 |
| 37 | Adelfa | K066, K067 |
| 38 | Adelfa | K066, K067 |
| 39 | Olivo | K068 |
| 40 | Olivo | K068, K069 |

### T15 · La flor

Fuente · `Tema15-La Flor.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Inducción floral · Piezas florales | K001, K003, K004 |
| 3 | Inducción floral · Identidad floral | K001, K002, K005 |
| 4 | Inflorescencia | K006 |
| 5 | Receptáculo · Perianto · Órganos reproductores | K007, K008, K011, K012, K013, K014 |
| 6 | Receptáculo · Verticilos · Perianto · Órganos reproductores | K007, K009, K010, K011, K012, K013 |
| 7 | Número de piezas | K015, K016 |
| 8 | Estambre | K017, K018 |
| 9 | Microsporas · Gametofito masculino | K019, K020, K024 |
| 10 | Microsporas · Grano de polen · Gametofito masculino | K019, K020, K021, K022, K023, K024, K025 |
| 11 | Microsporas · Gametofito masculino | K019, K023, K024, K025 |
| 12 | Partes del gineceo | K026, K027, K028 |
| 13 | Carpelos y placentas | K029, K030 |
| 14 | Unión de carpelos | K031, K032, K033 |
| 15 | Unión de carpelos · Lóculos | K031, K032, K033, K034 |
| 16 | Posición del ovario | K035 |
| 17 | Funículo y calaza · Tegumentos · Nucela | K036, K037, K038, K039 |
| 18 | Nucela · Macrosporas · Divisiones nucleares · Organización del saco embrionario | K039, K040, K041, K042, K043, K044, K045, K046 |
| 19 | Tegumentos · Organización del saco embrionario | K038, K044, K045, K046, K047 |
| 20 | Macrosporas · Divisiones nucleares · Organización del saco embrionario | K040, K041, K042, K043, K046, K047 |
| 21 | Concepto de polinización | K048, K049 |
| 22 | Autogamia | K050, K051, K052 |
| 23 | Alogamia | K053 |
| 24 | Compatibilidad varietal | K054, K055, K056 |
| 25 | Hidrofilia · Anemofilia | K057, K058, K059, K060, K061 |
| 26 | Zoofilia | K062, K063, K064, K065 |
| 27 | Recorrido del tubo polínico · Formación del embrión · Formación del endospermo | K066, K067, K068, K069, K070, K071 |
| 28 | Formación del embrión · Formación del endospermo · Testa · Fruto y semilla | K068, K069, K070, K071, K072, K073 |
| 29 | Fruto y semilla | K073 |
| 30 | Formación del embrión · Formación del endospermo · Testa | K068, K069, K070, K071, K072 |

### T16 · El fruto y la semilla

Fuente · `Tema16-El Fruto y la semilla.pdf`

| Pág. | Contenido o motivo de exclusión | Unidades |
|---:|---|---|
| 1 | Portada e índice | — |
| 2 | Fruto y semilla · Número de semillas | K001, K002, K003 |
| 3 | Frutos accesorios | K004, K005 |
| 4 | Piezas tras el cuajado | K006, K007 |
| 5 | Desarrollo floral | K008 |
| 6 | Desarrollo floral | K009 |
| 7 | Desarrollo floral | K009 |
| 8 | Partenocarpia | K010, K011 |
| 9 | Pericarpo | K012, K013, K014, K015 |
| 10 | Origen floral · Dehiscencia · Consistencia del pericarpo | K016, K017, K018, K019, K020, K021, K022 |
| 11 | Origen floral · Consistencia del pericarpo · Clasificación de frutos secos · Agregados e infrutescencias | K016, K017, K018, K022, K023, K024, K025, K026 |
| 12 | Consistencia del pericarpo · Folículo y legumbre | K022, K027, K028 |
| 13 | Folículo y legumbre · Silicua y cápsula | K027, K028, K029, K030 |
| 14 | Aquenio y cariópside · Núcula y sámara · Esquizocarpo | K031, K032, K033, K034, K035 |
| 15 | Baya | K036, K037 |
| 16 | Hesperidio | K038 |
| 17 | Pepónide | K039, K040 |
| 18 | Pomo · Pomo y endocarpo | K041, K042, K043 |
| 19 | Drupa | K044, K045 |
| 20 | Polidrupa · Frambuesa y mora | K046, K052 |
| 21 | Polifolículo | K047 |
| 22 | Fresa | K048 |
| 23 | Sicono | K049 |
| 24 | Sorosis de la piña | K050 |
| 25 | Mora · Frambuesa y mora | K051, K052 |
| 26 | Pomo · Drupa · Fruto carnoso | K042, K044, K045, K053, K054, K055 |
| 27 | Fruto seco | K056, K057 |
| 28 | Índice repetido antes de la semilla | — |
| 29 | Semilla | K058, K059 |
| 30 | Destino de los tejidos | K060, K061 |
| 31 | Partes de la semilla | K062 |
| 32 | Testa | K063, K064, K065 |
| 33 | Partes de la semilla · Endospermo · Reservas y cotiledones | K062, K066, K067, K068, K069 |
| 34 | Reservas y cotiledones · Habichuela y trigo | K068, K069, K070, K071 |
| 35 | Embrión · Número de cotiledones | K072, K073, K074, K075 |
| 36 | Reservas y cotiledones · Número de cotiledones | K068, K069, K075 |
| 37 | Número de cotiledones | K075, K076 |
| 38 | Destino de los tejidos | K060, K061 |
| 39 | Dispersión · Autocoria | K077, K078, K079, K080 |
| 40 | Hidrocoria · Ejemplos de hidrocoria | K081, K082, K083, K084, K085 |
| 41 | Hidrocoria · Coco de mar | K081, K082, K086 |
| 42 | Anemocoria | K087, K088, K089 |
| 43 | Zoocoria · Endozoocoria | K090, K091, K092 |
| 44 | Zoocoria · Exozoocoria | K090, K091, K093, K094 |
