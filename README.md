# BioStudy
Aplicación local de estudio de Biología, temas 8–16. El banco predeterminado es `question_bank/published/expanded.json`, con 100 preguntas y 400 afirmaciones. Al iniciar, BioStudy instala este banco en IndexedDB si aún no hay uno o si el activo es el piloto. Las sesiones guardadas y los demás bancos importados se conservan. `question_bank/published/pilot.json` queda como respaldo. No se requiere cuenta, backend ni conexión después de instalar las dependencias.

## Ejecución en Windows

Desde esta carpeta con Node.js y npm (probado con Node 26.15.0) ejecuta `npm install` una sola vez y después `npm run dev`. Abre la dirección local indicada por Vite, normalmente http://localhost:5173/. Mantén abierta la terminal mientras estudias. Ctrl+C detiene el servidor. Si PowerShell bloquea npm.ps1, usa `npm.cmd` en lugar de `npm`.

- `npm test` ejecuta las pruebas con Vitest.
- `npm run build` genera la versión estática en dist.
- `npm run preview` sirve dist en local, normalmente en el puerto 4173. Evita abrir index.html con doble clic.

## Uso y decisiones

- Elige uno o varios temas. Una pregunta transversal aparece si coincide algún tema y cuenta en cada tema asociado. La nota global cuenta cada pregunta una vez. Selecciona niveles concretos o deja «Todas». Sin repeticiones, el máximo es el número de coincidencias. Con repeticiones se recorre el conjunto por rondas, hasta 500 preguntas. El temporizador opcional entrega automáticamente y las respuestas sin marcar quedan en blanco.
- Estudio y práctica rápida corrigen y bloquean cada pregunta al pulsar «Corregir». Los otros modos permiten volver atrás antes de la entrega. «Más modos» incluye el repaso de preguntas con algún fallo pendiente. Un acierto posterior en esa afirmación despeja el fallo, un blanco lo mantiene. El desafío usa niveles 4 y 5.
- El dominio usa las últimas 20 respuestas no blancas por concepto. El adaptativo prioriza los fallos más recientes y después el menor dominio. Intercala un concepto sin evaluar cada cuatro preguntas mientras haya disponibles. Se usan los identificadores estables del banco al repasar y el nombre del concepto para el dominio.
- El historial conserva cada sesión terminada con fecha, versión, preguntas, claves, respuestas, tiempos en segundos y puntuaciones. El tiempo de lectura de la corrección se excluye del tiempo por pregunta. El cronómetro de sesión sigue corriendo. Recargar descarta un cuestionario en curso.
- Usa un solo navegador, puerto y pestaña de trabajo. El historial se guarda como una instantánea completa para uso individual. Dos pestañas simultáneas pueden sobrescribir cambios. LocalStorage conserva el tema visual. Borrar los datos del sitio elimina el progreso.

## Bancos y copias

En «Bancos» exporta por separado el banco activo y el progreso antes de cambiar de navegador o puerto. La importación sustituye solo el conjunto elegido tras comprobar el formato y pedir confirmación. Para volver al piloto, importa el JSON original. Un banco vacío permite importar otro.

Utiliza bancos de confianza con esquema v1 y todas las preguntas en estado PUBLISHED. La aplicación comprueba estructura, identificadores, referencias y rutas. La revisión académica sigue siendo independiente. No comprueba el contenido de los PDF. Las claves están disponibles en los archivos locales, aunque la interfaz las oculta hasta la corrección.

El piloto carece de imágenes. Para el modo visual coloca los recursos en `public/` antes de importar el banco y antes de compilar. Por ejemplo, la ruta `imagenes/figura.png` corresponde a `public/imagenes/figura.png`. Se admiten PNG, JPEG, WebP, GIF y AVIF locales. Las copias JSON no incluyen los archivos de imagen.

## Flujo académico de referencia
1. Entregar el paquete a Work y ejecutar prompts/WORK_EXTRACTION.md.
2. Ejecutar WORK_GENERATION.md y después WORK_VALIDATION.md en una revisión separada.
3. Entregar el proyecto y el banco publicado a Codex con CODEX_MASTER.md.
Los documentos de docs/ son normativos. No confundir datos de prueba con contenido académico publicado. Los PDF incluidos son para estudio personal; no redistribuir públicamente.
