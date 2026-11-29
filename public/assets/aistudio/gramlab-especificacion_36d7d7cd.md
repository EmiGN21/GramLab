# GramLab · Especificación para agentes

## Empieza aquí

GramLab es una aventura urbana para aprender inglés con el curso de Soy Miguel Idiomas. El repositorio contiene la aplicación y este documento. Si entregas el Markdown a una IA, acompáñalo con acceso al repositorio o comparte los archivos de la tabla según el encargo. Usa el código del commit de trabajo para verificar cualquier detalle de implementación.

**Versión publicada:** `90f00fc` en `main`. [Abrir GramLab](https://emign21.github.io/GramLab/?v=90f00fc) · [Repositorio](https://github.com/EmiGN21/GramLab)

- El prototipo actual abre a pantalla completa con bienvenida de Miguel, selector de cuatro avatares, calle de Nueva York, mapa y menú. Las clases y prácticas usan un panorama nocturno propio. La ruta se usa sin desplazamiento de página.
- La clase 1 tiene video original y ocho ejercicios en dos prácticas que se pueden saltar o reintentar. El recorrido desbloquea el video de la clase 2. Nueva York es la ciudad jugable y el atlas permite consultar destinos futuros.
- El sonido incluye efectos de interacción y tráfico ambiental, con opción de silenciarlo. El tráfico se detiene durante el video. El avance se guarda en el navegador.
- La biblioteca histórica sigue en el código. La navegación principal del prototipo muestra los controles del juego. Las secciones siguientes recogen el plan de expansión, incluidos los retos por bloque, el repaso entre clases y la sincronización de Google.

| Para trabajar en… | Leer primero |
|---|---|
| Entrada, rutas y pantallas del juego | `src/main.tsx`, `src/App.tsx`, `src/CoursePilot.tsx` |
| Ejercicios, desbloqueo y guardado | `src/data/course-pilot.ts`, `src/hooks/useProgress.ts`, `src/types.ts` |
| Apariencia, animaciones y sonido | `src/course-pilot.css`, `src/assets/course-night/`, `src/course-audio.ts` |
| Cobertura del curso y evidencia | [Matriz editorial](course-coverage.md) y el apartado 3 |
| Compilación y publicación | `package.json`, `scripts/make-portable.mjs`, `.github/workflows/pages.yml` |

**Para comprobar cambios:** instala dependencias con `pnpm install --frozen-lockfile`, inicia con `pnpm dev` y valida con `pnpm check:content` y `pnpm build`. Prueba la ruta de bienvenida a clase 2 con teclado, en escritorio y en móvil. Comprueba también el caso de YouTube bloqueado y la recarga después de saltar una práctica. Un push a `main` ejecuta el despliegue de GitHub Pages.

## 1. Producto y alcance

Crear una aplicación de navegador para practicar inglés siguiendo el orden del curso de Soy Miguel Idiomas. La ruta es una aventura urbana en pixel art retro. Cada clase tiene una parada de video seguida de dos prácticas opcionales. Añadir una tercera cuando corresponda a un objetivo distinto o combine varios objetivos en una situación. La práctica ocupa la mayor parte de la experiencia. El video aporta la explicación y las fichas sirven para consultar reglas al resolver.

El primer hito comprende una calle de Nueva York, selector de personaje, video oficial de la clase 1, prácticas, resultado y desbloqueo de la entrada de la clase 2. El acceso a la biblioteca y el guardado local deben funcionar desde este hito. Hitos posteriores completan el primer bloque, recorren otras ciudades de Estados Unidos y amplían el viaje a ciudades anglófonas como Londres y Sídney. San Francisco y Hollywood son referencias posibles. El orden posterior a Nueva York es una decisión abierta.

Reutilizar la biblioteca de GramLab, su matriz de doce tiempos, fichas, enlaces profundos, búsqueda, cien verbos irregulares, notas, repaso y respaldos. El mapa y los recursos anteriores sirven de referencia para navegación y compatibilidad. La nueva entrada principal abre la ruta del curso.

## 2. Flujo y reglas de progreso

1. Inicio: elegir avatar y ofrecer **Empezar** o **Continuar** al volver.
2. Mapa: mostrar las paradas, el estado de cada una y la próxima acción. Al seleccionar una parada disponible, el avatar camina hacia su puerta. También se activa con teclado y con toque.
3. Clase: insertar el video oficial, mostrar subtítulos cuando estén disponibles y ofrecer **Abrir en YouTube** si el reproductor falla. **Marcar como vista y continuar** abre la primera práctica. El fin del video también puede habilitar la acción. La confirmación manual funciona incluso cuando se abre YouTube fuera de la app.
4. Prácticas: mostrar **Iniciar** y **Saltar** en cada tarjeta. Saltar lleva a la siguiente sin sumar aciertos y no impide volver. Completar guarda el resultado y permite reintentar. Al cerrar la última práctica, sea completada u omitida, se abre la clase siguiente. Un resultado bajo da feedback sin bloquear el avance.
5. Pruebas: presentar retos cortos de bloque con objetivos visibles, corrección tras la entrega y acceso a repaso. Etiquetas de interfaz: **Prueba**, **Reto** o **Prueba de ciudad**. Los cortes de referencia son las clases 8, 20 y 33. Propuesta inicial: pruebas repetibles, sin pérdida de progreso y sin requisito de haber hecho todas las prácticas.
6. Continuar: restaurar clase, práctica y ejercicio actual tras recargar. Los estados de vista, omitida, completada y dominio se guardan por separado. Repetir un ejercicio o volver al mapa nunca borra el avance anterior.

## 3. Sistema de enseñanza y revisión

- Propuesta editorial inicial: dos prácticas de 4–6 reactivos por clase, con una tercera de 3–5 cuando aporte valor. Calibrar la duración con la clase 1 antes de generalizar. Evitar preguntas redundantes para alcanzar un conteo.
- A: reconocer y elegir con contexto. B: producir, ordenar o corregir frases. C opcional: situación integradora, lectura, escucha o respuesta breve, según la clase.
- Desde que haya objetivos previos, incluir repaso intercalado dentro de las prácticas. Propuesta inicial: alrededor de un tercio de los reactivos de práctica corresponden a contenidos ya vistos, con prioridad a errores, temas atrasados y ejemplos distintos. En la clase 34 un tema de la clase 1 puede reaparecer junto a uno más reciente. La selección excluye objetivos futuros, admite conjuntos pequeños y conserva el orden de una práctica iniciada al recargar.
- Cada reactivo necesita ID estable, clase de origen, objetivo, formato, consigna, respuesta o variantes, explicación del error y referencia a la ficha o al tramo de video. Al evaluar texto, normalizar espacios, mayúsculas y apóstrofos cuando no sean el objetivo. Admitir contracciones equivalentes solo donde estén previstas. Una respuesta abierta se revisa con un modelo y una guía de autoevaluación únicamente si se define esa función en un hito posterior. En el piloto, usar claves deterministas o autoevaluación explícita con ejemplo.
- Registrar último y mejor resultado. Omitir un ejercicio no equivale a dominarlo. Distinguir evaluación del conocimiento y avance de la ruta.

### Piloto editorial · Clase 1

Fuente oficial: [Clase 1](https://www.youtube.com/watch?v=l0Xtt9WpHVY). Usar la transcripción comprobada: alrededor de 0:52 se presentan los temas, 12:33 abre el tramo de conjugación, 15:53 aborda contracciones y cerca de 28:54 aparece la tarea. Contrastar los marcadores en el reproductor antes de publicarlos. Objetivos: distinguir sujeto de posesivo, elegir am/is/are y formar afirmaciones simples sobre personas. Vocabulario de familia y amistades.

1. **Quién es y de quién es.** Elegir She en “Ana is here. ___ is here” y My en “I am Leo. ___ name is Leo”. Añadir una ilustración con nombres visibles.
2. **Construye la frase.** Completar “My cousins ___ here” y ordenar “Leo / is / my brother”. Aceptar “We are students” y “We're students” cuando la consigna permite ambas formas.
3. **Minihistoria opcional.** Usar una escena corta para redactar dos frases con posesivo y to be. Si se usa evaluación automática, acotar la consigna a variantes revisadas.

### Inventario y evidencia

Conciliar [lista oficial](https://www.youtube.com/playlist?list=PL46G4t0fsnaJXK_SfaWdxHThKuvgCOnAZ) y [matriz local](course-coverage.md) por ID de video. La matriz tiene 89 elementos y el índice externo consultado mostraba 91. Las clases numeradas llegan a 75. Revisiones, prácticas y materiales extra se registran junto a su bloque.

| Tramo | Anclas editoriales |
|---|---|
| 1–8 | Pronombres y to be, negación, presente continuo, preguntas, artículos, presente simple, números, edad y colores. Primera prueba. |
| 9–20 | Revisar preposiciones en 10, pronombres en 12 y will en 19–20. Segunda prueba. |
| 21–33 | Restaurante, do, cantidades y there is/are. Tercera prueba. |
| 34–46 | Should, ever/never, participio, presente perfecto, already/yet/still, at/on/in y going to. |
| 47–59 | Acuerdo, voz pasiva, pronombres, phrasal verbs, conversación y posesión. |
| 60–75 | Registro, cantidad, adverbios, compras, demostrativos, get, lectura y expresión oral. |

Crear por clase un registro breve con video, objetivo, marca de tiempo, tipo de evidencia, ficha y errores típicos. Los bloques son anclas de planificación. Verificar cada clase con título genérico antes de asignarle ejercicios. Resolver la revisión del examen 2 y prácticas 1–3 con notas, fotogramas o subtítulos recuperados. Escribir ejercicios originales y enlazar al video del autor.

## 4. Arte, animación y pantallas

- **Dirección.** Calles laterales con fachadas, tiendas y edificios emblemáticos reconocibles por silueta. Cielo y fondo de bajo contraste detrás de la ruta. El piloto usa instituto, una o dos fachadas de práctica y una salida reconocible. La referencia de Adrián Sáenz informa la relación entre mapa, punto activo y panel. Composición, geografía, iconos y arte propios.
- **Personajes.** Miguel es guía y puede tener retrato de diálogo más sprite. Cuatro avatares genéricos seleccionables, dos hombres y dos mujeres, todos de cuerpo completo. Usar una referencia visual confirmada de Miguel. Para las proporciones, partir de cabeza grande, píxel visible, pocos colores y siluetas legibles. Probar sprite de aproximadamente 24 × 32 píxeles antes de fijar la cuadrícula. Preparar reposo, caminar, señalar y celebrar. Alinear pies y anclas entre fotogramas.
- **Movimiento.** Nubes lentas, un indicador pulsante en la siguiente parada, respuesta breve al hover/foco, caminata hacia un destino seleccionado y confirmación de llegada. Piloto con animaciones CSS y hojas de sprites cuando sea suficiente. Ofrecer estado quieto con movimiento reducido y control táctil equivalente al hover. El mapa no desplaza ni anima el contenido cuando el estudiante escribe o ve el video.
- **Pantallas.** Inicio y elección de avatar, mapa y calle, clase, práctica, resultado, pruebas, biblioteca y progreso. Teclado, foco visible, etiquetas de estado y lista navegable de paradas. Priorizar laptop y verificar 390 px. Pixel art para ambientación y títulos cortos, texto de lectura con tipografía legible. Probar apoyo español y continuidad de la biblioteca en inglés.
- **Producción.** Prototipar calle, sprite de Miguel, cuatro avatares e ilustración de clase 1. Revisar captura real con indicadores y escala final. Después crear atlas y variaciones de ciudad. Guardar fuentes y exportaciones aprobadas con IDs para imagen y animación. Usar PNG o WebP sin pérdida cuando preserve el borde del píxel y ajustar al tamaño de uso.

## 5. Arquitectura y sincronización futura

- React + TypeScript + Vite de la base actual. Conservar enrutado hash de biblioteca, temas, verbos, tiempos y respaldos. Añadir pantallas del curso con IDs permanentes. Referencias: `src/App.tsx`, `src/AdventureMap.tsx`, `src/data/worlds.ts` y `src/hooks/useProgress.ts`.
- Modelo de contenido: ciudad → paradas → clase/práctica/prueba. Progreso: perfil local, avatar, videos marcados, prácticas, intentos, último punto y versión del esquema. Separar IDs de contenido, pregunta e intento. Validar respaldos y conservar importación de Grammar Canvas v1 y GramLab v2, incluidas notas, temas y progreso previo. Ante JSON dañado o almacenamiento lleno, conservar uso en memoria y ofrecer exportación con un aviso claro.
- El piloto se usa y guarda totalmente en el navegador bajo el mismo origen. El respaldo JSON sirve para mover datos entre navegadores u orígenes. Reproducir videos requiere conexión. Conservar el build portátil durante el piloto como compatibilidad del repositorio, sin convertirlo en requisito para usar la app web.
- **Fase optativa de Google.** Es viable probar Firebase Authentication con Google y una base Cloud Firestore en Spark sin método de pago mientras se mantenga dentro de la cuota. Guardar progreso por UID y validar propiedad en reglas. Mantener modo invitado. Al conectar, ofrecer incorporar el progreso local al perfil y deduplicar intentos por ID. El mejor resultado se conserva y el último punto se toma de la sesión más reciente. Probar dos dispositivos, error de sincronización, cierre de sesión y aislamiento entre cuentas. Mantener copia local si se alcanza un límite. Según documentación consultada, una base gratuita por proyecto, 1 GiB, 50 000 lecturas/día y 20 000 escrituras/día. [Precios de Firebase](https://firebase.google.com/pricing) · [Cuotas de Firestore](https://firebase.google.com/docs/firestore/quotas)

## 6. Trabajo con Gemini por interfaz

- **Gemini Notebook.** Cuaderno [GramLab · Curso de Soy Miguel Idiomas](https://notebook.google.com/notebook/4988e543-1e37-4836-82cc-f46c0cbf167c). La clase 1 ya está importada. Añadir videos públicos por bloque. Pedir objetivos observables, evidencia citada y dudas que requieran revisión. La importación de YouTube ingiere la transcripción. Para pizarra, gestos o diapositivas, contrastar fotogramas o multimodal cuando la superficie admita ese video. [Fuentes de Gemini Notebook](https://support.google.com/gemininotebook/answer/16215270)
- **AI Studio.** Si el trabajo de una pantalla o una interacción se beneficia de Gemini, el coordinador usa Chat o Build por interfaz con el modelo más capaz disponible que admita la entrada. Para ahorrar contexto, enviar solo la sección de esta especificación, los criterios de aceptación y las referencias públicas necesarias. Pedir un componente acotado o un informe con marcas de tiempo. Revisar, adaptar y probar el resultado en el repositorio. Build es opcional y el funcionamiento del producto depende de React y su catálogo local. [Build mode](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)
- Consulta editorial reutilizable: «Con las fuentes seleccionadas, devuelve por clase los objetivos por orden, el minuto o cita, errores que la clase corrige y cinco ideas originales de práctica. Declara evidencia insuficiente si el material no permite confirmarlo». Mantener en el repositorio los hechos revisados y decisiones, con enlaces a las fuentes.

## 7. Agentes y coordinación

Codex crea y asigna los agentes cuando empieza cada lote. El coordinador entrega objetivo, archivos autorizados para edición, restricciones, formato de entrega y verificación. Cada agente devuelve hallazgos o cambios, evidencia y pendientes. Un propietario por archivo en cada lote. Gemini se usa por interfaz como apoyo editorial o de prototipos acotados.

| Agente | Modelo propuesto | Responsabilidad y salida |
|---|---|---|
| Coordinación | GPT-6.2 Astra | Define lotes, decide interfaces, controla alcance, integra y verifica el recorrido final. |
| Pedagogía | GPT-6.2 Astra | Audita fuentes, prepara matriz de objetivos y actividades con variantes, corrección y evidencia. Participó en esta especificación. |
| Integración | GPT-6.2 Sol | Implementa rutas, catálogo, prácticas y persistencia. Participó en la inspección de la base. |
| Arte e interacción | GPT-6.1 Terra + ImageGen | Prototipa pixel art, revisa escala, entrega archivos y estados de animación. Se activa al iniciar el piloto. |
| Verificación | GPT-6.2 Sol | Revisión independiente de rutas, saltos, regresiones, navegador y respaldo. Se activa cuando exista un piloto. |

Priorizar agentes con modelos ligeros en tareas delimitadas de inventario o QA. Usar `cavecrew` para salidas compactas cuando se ajuste al encargo. Skills de ejecución: `ver-videos` para evidencia, `web-design-engineer` para pantallas, `imagegen` para recursos raster, `lean-build` para el piloto y `verify-and-stop` para el cierre.

## 8. Secuencia de entregas y pruebas

1. **Contenido y diseño en paralelo.** Preparar clase 1, ejercicios y referencias. Probar una calle con nodos visibles y cinco siluetas distinguibles. Entregar el inventario de IDs al agente de integración.
2. **Piloto.** Seleccionar avatar, entrar al instituto, marcar el video, iniciar una práctica, saltar otra y llegar a clase 2. Al volver, una práctica omitida sigue disponible. La recarga conserva perfil, avatar y punto actual.
3. **Verificación.** Probar iframe bloqueado, teclado, móvil, movimiento reducido, enlaces desde ejercicios a fichas y retorno, acentos y contracciones, repetición, respaldo anterior y JSON dañado. Ejecutar `pnpm check:content` y `pnpm build`. Añadir comprobación de integridad del catálogo a nivel de datos. La comprobación actual de contenido ejecuta TypeScript.
4. **Primer mundo.** Completar clases 2–8, primera prueba y repaso intercalado. Verificar que solo aparecen objetivos vistos y que las pruebas admiten a quien omitió prácticas.
5. **Expansión.** Continuar por bloques validados. Crear otra ciudad cuando la gramática y el recorrido del primer mundo ya funcionen. Evaluar sincronización con Google como hito separado.

Este documento autoriza la planificación. Los criterios del piloto y las decisiones propuestas son la base para iniciar la implementación en un encargo de construcción.
