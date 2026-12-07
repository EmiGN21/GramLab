import type { LessonStopId } from './story-logic'
import type { LessonHomework } from './lesson-homework'

/**
 * Verified official end-of-video homeworks and consignas for Clases 36–75.
 * Clases 36, 37, 45, 46, 47, 48, 49, 50, 54, 55, 56, 57, 71, 72, 74
 * have "Sin tarea detectada" and are intentionally omitted.
 */
export const homeworkBasicPart2: Partial<Record<LessonStopId, LessonHomework>> = {
  'class-38': {
    lessonId: 'class-38',
    category: 'homework',
    videoTimestamp: '34:32',
    title: 'Tarea oficial de la Clase #38 · «Ever», «never» y «always»',
    instructions:
      'Traduce al inglés las 5 frases exactas de la pantalla. En la frase morada («Marco nunca trabajó conmigo.») el Profe Miguel pide resolverla de las dos maneras: con «never» y con «ever».',
    videoTip: 'Has + sujeto + ever + participio? · Con «never» el verbo va afirmativo; con «ever» el verbo va negativo (didn’t ever).',
    slideImages: [
      { src: '/assets/aistudio/clase-38-34m32s_bc1b0e50.png', caption: 'HOMEWORK (5 frases) · Min 34:32' },
    ],
    tasks: [
      {
        id: 'hw-c38-1',
        promptEs: '1. ¿Bella alguna vez ha intentado cocinar?',
        hint: 'Has Bella ever tried to cook?',
        placeholder: 'Ej: Has Bella ever tried to cook?',
        acceptedAnswers: [
          'Has Bella ever tried to cook',
          'Has Bella ever tried cooking',
        ],
        modelAnswer: 'Has Bella ever tried to cook?',
        explanation: 'Presente perfecto pregunta con «ever»: Has Bella ever tried to cook?',
      },
      {
        id: 'hw-c38-2a',
        promptEs: '2a. Marco nunca trabajó conmigo. (Usando «never»)',
        hint: 'Marco never worked with me',
        placeholder: 'Ej: Marco never worked with me',
        acceptedAnswers: ['Marco never worked with me'],
        modelAnswer: 'Marco never worked with me.',
        explanation: 'Con «never» no se usa «didn’t» (evita la doble negación en inglés).',
      },
      {
        id: 'hw-c38-2b',
        promptEs: '2b. Marco nunca trabajó conmigo. (Usando «ever»)',
        hint: "Marco didn't ever work with me",
        placeholder: "Ej: Marco didn't ever work with me",
        acceptedAnswers: [
          "Marco didn't ever work with me",
          'Marco did not ever work with me',
        ],
        modelAnswer: "Marco didn't ever work with me.",
        explanation: '«didn’t ever» equivale a «never» y deja el verbo en forma base «work».',
      },
      {
        id: 'hw-c38-3',
        promptEs: '3. Alice siempre trabajó conmigo.',
        hint: 'Alice always worked with me',
        placeholder: 'Ej: Alice always worked with me',
        acceptedAnswers: ['Alice always worked with me'],
        modelAnswer: 'Alice always worked with me.',
        explanation: '«always» va antes del verbo principal: Alice always worked with me.',
      },
      {
        id: 'hw-c38-4',
        promptEs: '4. ¿Alguna vez has bailado con Marta?',
        hint: 'Have you ever danced with Marta?',
        placeholder: 'Ej: Have you ever danced with Marta?',
        acceptedAnswers: [
          'Have you ever danced with Marta',
          'Have you ever danced with Martha',
        ],
        modelAnswer: 'Have you ever danced with Marta?',
        explanation: 'Pregunta de experiencia: Have you ever + participio (danced).',
      },
      {
        id: 'hw-c38-5',
        promptEs: '5. ¿Alguna vez has estado en México?',
        hint: 'Have you ever been to/in Mexico?',
        placeholder: 'Ej: Have you ever been to Mexico?',
        acceptedAnswers: [
          'Have you ever been to Mexico',
          'Have you ever been in Mexico',
        ],
        modelAnswer: 'Have you ever been to Mexico? (o: Have you ever been in Mexico?)',
        explanation: 'Para experiencias de viaje lo más natural es «Have you ever been to Mexico?».',
      },
    ],
  },

  'class-39': {
    lessonId: 'class-39',
    category: 'listening',
    videoMomentUrl: 'https://www.youtube.com/watch?v=nfd97gBmgdY',
    videoMomentLabel: 'Abrir clase y comentario fijado en YouTube',
    title: 'Escucha complementaria · Cantar «Lava» con karaoke',
    instructions:
      'En esta clase Miguel recomendó practicar tu pronunciación cantando la canción «Lava» con la versión karaoke del comentario fijado en YouTube.',
    videoTip: 'Fíjate en la unión de sonidos y el ritmo al cantar en voz alta.',
    auditNote: 'La captura guardada de esta clase muestra una pregunta recortada y no el enlace de karaoke; revisa la indicación en el video de YouTube.',
    tasks: [
      {
        id: 'hw-c39-1',
        promptEs: '1. Practiqué la pronunciación cantando «Lava» (o escuchando la letra)',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Práctica de pronunciación completada.',
        explanation: 'Cantar con letra ayuda a soltar la articulación y el acento.',
      },
    ],
  },

  'class-40': {
    lessonId: 'class-40',
    category: 'participation',
    videoTimestamp: '29:58',
    title: 'Consigna de la Clase #40 · Participación en el video',
    instructions:
      'Al cierre de la clase Miguel pidió compartir el video y dejar un comentario de apoyo. No dejó un ejercicio escrito nuevo de inglés.',
    videoTip: 'Puedes continuar directo a la práctica de GramLab para afianzar el presente perfecto.',
    tasks: [
      {
        id: 'hw-c40-1',
        promptEs: '1. Revisé la consigna final de la Clase #40',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Consigna revisada.',
        explanation: 'Esta clase no asignó tarea escrita adicional.',
      },
    ],
  },

  'class-41': {
    lessonId: 'class-41',
    category: 'review',
    videoTimestamp: '21:45',
    title: 'Repaso sugerido de la Clase #41 · Preguntas con instrumentos',
    instructions:
      'Miguel aclaró que no deja tarea formal, pero recomienda practicar en casa el patrón de preguntas en pasado simple y presente perfecto con «ever» cambiando el instrumento de la lista.',
    videoTip: 'Patrón: «Did you play the [instrument]?» vs. «Have you ever played the [instrument]?».',
    slideImages: [
      { src: '/assets/aistudio/clase-41-practica-instrumentos-21m45s_aa390217.png', caption: 'Lista de instrumentos · Min 21:45' },
    ],
    referenceList: [
      { label: 'Instrumentos', detail: 'Piano · Guitar (guitarra) · Drums (batería) · Fiddle (violín) · Flute (flauta)' },
    ],
    tasks: [
      {
        id: 'hw-c41-1',
        promptEs: '1. Practica una pregunta con «Have you ever played...» usando cualquiera de los 5 instrumentos',
        hint: 'Ej: Have you ever played the guitar?',
        placeholder: 'Ej: Have you ever played the guitar?',
        verificationMode: 'keyword',
        requiredAnyKeywords: [
          ['have you ever played', 'did you play'],
          ['piano', 'guitar', 'drums', 'fiddle', 'flute'],
        ],
        minWords: 4,
        acceptedAnswers: [],
        modelAnswer: 'Have you ever played the guitar?',
        explanation: 'Con instrumentos musicales solemos usar «play the + instrumento».',
      },
    ],
  },

  'class-42': {
    lessonId: 'class-42',
    category: 'homework',
    videoTimestamp: '47:35',
    title: 'Tarea oficial de la Clase #42 · Ir a la escuela en 3 tiempos',
    instructions:
      'Traduce al inglés las 6 oraciones exactas de la diapositiva final combinando «ella» y «yo» en pasado simple, presente simple y presente perfecto.',
    videoTip: 'go → went (pasado) → gone (participio). Complemento de pantalla: «to the school» (o «to school»).',
    slideImages: [
      { src: '/assets/aistudio/clase-42-47m35s_358277e6.png', caption: '6 oraciones · Min 47:35' },
    ],
    tasks: [
      {
        id: 'hw-c42-1',
        promptEs: '1. Ella fue a la escuela',
        hint: 'She went to (the) school',
        placeholder: 'Ej: She went to the school',
        acceptedAnswers: ['She went to the school', 'She went to school'],
        modelAnswer: 'She went to the school. (o: She went to school.)',
        explanation: 'Pasado simple de «go» es «went».',
      },
      {
        id: 'hw-c42-2',
        promptEs: '2. Ella va a la escuela',
        hint: 'She goes to (the) school',
        placeholder: 'Ej: She goes to the school',
        acceptedAnswers: ['She goes to the school', 'She goes to school'],
        modelAnswer: 'She goes to the school. (o: She goes to school.)',
        explanation: 'Presente simple con «she»: go → goes.',
      },
      {
        id: 'hw-c42-3',
        promptEs: '3. Ella ha ido a la escuela',
        hint: 'She has gone to (the) school',
        placeholder: 'Ej: She has gone to the school',
        acceptedAnswers: [
          'She has gone to the school',
          'She has gone to school',
          "She's gone to the school",
          "She's gone to school",
        ],
        modelAnswer: 'She has gone to the school.',
        explanation: 'Presente perfecto con «she»: has + participio «gone».',
      },
      {
        id: 'hw-c42-4',
        promptEs: '4. Yo fui a la escuela',
        hint: 'I went to (the) school',
        placeholder: 'Ej: I went to the school',
        acceptedAnswers: ['I went to the school', 'I went to school'],
        modelAnswer: 'I went to the school.',
        explanation: 'Pasado simple con «I»: I went.',
      },
      {
        id: 'hw-c42-5',
        promptEs: '5. Yo he ido a la escuela',
        hint: 'I have gone to (the) school',
        placeholder: 'Ej: I have gone to the school',
        acceptedAnswers: [
          'I have gone to the school',
          'I have gone to school',
          "I've gone to the school",
          "I've gone to school",
        ],
        modelAnswer: 'I have gone to the school.',
        explanation: 'Presente perfecto con «I»: have + gone.',
      },
      {
        id: 'hw-c42-6',
        promptEs: '6. Yo voy a la escuela',
        hint: 'I go to (the) school',
        placeholder: 'Ej: I go to the school',
        acceptedAnswers: ['I go to the school', 'I go to school'],
        modelAnswer: 'I go to the school.',
        explanation: 'Presente simple con «I»: I go.',
      },
    ],
  },

  'class-43': {
    lessonId: 'class-43',
    category: 'review',
    videoTimestamp: '73:15',
    title: 'Repaso asignado de la Clase #43 · «Already» y «yet»',
    instructions:
      'El Profe Miguel indica que no deja tarea nueva: la consigna es volver a ver la clase y repetir los ejercicios de «already» y «yet» hasta dominarlos.',
    videoTip: 'Ejemplo del video: «Has the lesson already started?» (¿Ya ha empezado la clase?).',
    slideImages: [
      { src: '/assets/aistudio/clase-43-ejemplo-already-72m30s_70131cac.png', caption: 'Ejemplo de repaso · Min 72:30' },
    ],
    tasks: [
      {
        id: 'hw-c43-1',
        promptEs: '1. Repasé los ejercicios de «already» y «yet» vistos en la clase',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Repaso de already / yet completado.',
        explanation: '«already» se usa en afirmativas y preguntas de sorpresa; «yet» en negativas y preguntas al final.',
      },
    ],
  },

  'class-44': {
    lessonId: 'class-44',
    category: 'homework',
    videoTimestamp: '64:57',
    title: 'Tarea oficial de la Clase #44 · Uso de «still» (EN → ES)',
    instructions:
      'Traduce al español las 3 oraciones exactas que el Profe Miguel proyectó al cierre del video usando «still» (todavía / aún / seguir haciendo algo).',
    videoTip: '«still» suele ir antes del verbo principal (o después de to be) y significa «todavía / aún».',
    slideImages: [
      { src: '/assets/aistudio/clase-44-65m07s_fc187541.png', caption: '3 oraciones con still · Min 65:07' },
    ],
    tasks: [
      {
        id: 'hw-c44-1',
        promptEs: '1. I took two pills, but I still have a headache.',
        hint: 'took = tomé · pills = pastillas · headache = dolor de cabeza',
        placeholder: 'Ej: Tomé dos pastillas, pero todavía tengo dolor de cabeza',
        inputLang: 'es',
        acceptedAnswers: [
          'Tome dos pastillas pero todavia tengo dolor de cabeza',
          'Tome dos pastillas pero aun tengo dolor de cabeza',
          'Tome dos pastillas pero sigo teniendo dolor de cabeza',
          'Tome dos pastillas pero todavia tengo un dolor de cabeza',
          'Tome dos pildoras pero todavia tengo dolor de cabeza',
          'Yo tome dos pastillas pero todavia tengo dolor de cabeza',
          'Tome 2 pastillas pero todavia tengo dolor de cabeza',
        ],
        modelAnswer: 'Tomé dos pastillas, pero todavía tengo dolor de cabeza.',
        explanation: '«still have» = todavía tengo / sigo teniendo.',
      },
      {
        id: 'hw-c44-2',
        promptEs: '2. Is Jacob still working at the hospital?',
        hint: 'Traduce al español',
        placeholder: 'Ej: ¿Jacob todavía está trabajando en el hospital?',
        inputLang: 'es',
        acceptedAnswers: [
          'Jacob todavia esta trabajando en el hospital',
          'Todavia esta Jacob trabajando en el hospital',
          'Esta Jacob todavia trabajando en el hospital',
          'Jacob sigue trabajando en el hospital',
          'Sigue Jacob trabajando en el hospital',
          'Jacob aun esta trabajando en el hospital',
          'Esta todavia Jacob trabajando en el hospital',
        ],
        modelAnswer: '¿Jacob sigue trabajando en el hospital? (o: ¿Jacob todavía está trabajando en el hospital?)',
        explanation: '«still working» puede traducirse como «todavía está trabajando» o «sigue trabajando».',
      },
      {
        id: 'hw-c44-3',
        promptEs: "3. They still haven't finished their homework.",
        hint: "still haven't finished = todavía no han terminado",
        placeholder: 'Ej: Ellos todavía no han terminado su tarea',
        inputLang: 'es',
        acceptedAnswers: [
          'Ellos todavia no han terminado su tarea',
          'Todavia no han terminado su tarea',
          'Ellos aun no han terminado su tarea',
          'Aun no han terminado su tarea',
          'Ellas todavia no han terminado su tarea',
        ],
        modelAnswer: 'Ellos todavía no han terminado su tarea.',
        explanation: 'Con negación en presente perfecto «still» va antes de «haven’t».',
      },
    ],
  },

  'class-51': {
    lessonId: 'class-51',
    category: 'homework',
    videoTimestamp: '28:40',
    videoMomentUrl: 'https://www.youtube.com/watch?v=kk1_P1tBbiI&t=1959s',
    videoMomentLabel: 'Ver tabla de verbos en YouTube (32:39)',
    title: 'Tarea oficial de la Clase #51 · Tabla de verbos irregulares',
    instructions:
      'El Profe Miguel pide copiar en tu libreta y pronunciar la tabla de verbos irregulares (base, pasado y participio). Aquí tienes los 16 verbos visibles en la captura y 3 comprobaciones rápidas.',
    videoTip: 'Estos 16 verbos comparten la misma forma en pasado simple y pasado participio (ej. find – found – found).',
    auditNote:
      'En el propio video la parte superior de la tabla quedó recortada (se leen 16 verbos desde «feel» hasta «win») y quedan pendientes de identificar otras tablas mencionadas oralmente.',
    slideImages: [
      { src: '/assets/aistudio/clase-51-32m39s-tabla-parcial_ad12f80f.png', caption: 'Tabla parcial de 16 verbos · Min 32:39' },
    ],
    referenceList: [
      { label: 'Grupo 1', detail: 'feel–felt–felt · find–found–found · get–got–got · have–had–had' },
      { label: 'Grupo 2', detail: 'hear–heard–heard · keep–kept–kept · leave–left–left · lose–lost–lost' },
      { label: 'Grupo 3', detail: 'make–made–made · read–read–read · say–said–said · sell–sold–sold' },
      { label: 'Grupo 4', detail: 'send–sent–sent · teach–taught–taught · think–thought–thought · win–won–won' },
    ],
    tasks: [
      {
        id: 'hw-c51-1',
        promptEs: '1. Copié y pronuncié en voz alta los 16 verbos irregulares de la tabla',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Tabla copiada y practicada.',
        explanation: 'Agrupar verbos que repiten pasado y participio acelera mucho la memorización.',
      },
      {
        id: 'hw-c51-2',
        promptEs: '2. Escribe las 3 formas de «find» (base, pasado, participio)',
        hint: 'find found found',
        placeholder: 'Ej: find found found',
        acceptedAnswers: ['find found found'],
        modelAnswer: 'find – found – found',
        explanation: '«find» (encontrar) → found – found.',
      },
      {
        id: 'hw-c51-3',
        promptEs: '3. Escribe las 3 formas de «teach» (base, pasado, participio)',
        hint: 'teach taught taught',
        placeholder: 'Ej: teach taught taught',
        acceptedAnswers: ['teach taught taught'],
        modelAnswer: 'teach – taught – taught',
        explanation: '«teach» (enseñar) → taught – taught.',
      },
      {
        id: 'hw-c51-4',
        promptEs: '4. Escribe las 3 formas de «think» (base, pasado, participio)',
        hint: 'think thought thought',
        placeholder: 'Ej: think thought thought',
        acceptedAnswers: ['think thought thought'],
        modelAnswer: 'think – thought – thought',
        explanation: '«think» (pensar) → thought – thought.',
      },
    ],
  },

  'class-52': {
    lessonId: 'class-52',
    category: 'homework',
    videoTimestamp: '27:40',
    title: 'Tarea oficial de la Clase #52 · «Other» vs. «Another»',
    instructions:
      'Traduce al inglés las 3 oraciones exactas de la diapositiva final usando «other» (plural / específico) y «another» (uno más en singular).',
    videoTip: 'other + plural (other vegetables, the other girls) · another + singular (another boy/guy).',
    slideImages: [
      { src: '/assets/aistudio/clase-52-27m40s_ec06b8a4.png', caption: '3 oraciones con other / another · Min 27:40' },
    ],
    tasks: [
      {
        id: 'hw-c52-1',
        promptEs: '1. Marco comió algunas zanahorias y otros vegetales',
        hint: 'Marco ate some carrots and other vegetables',
        placeholder: 'Ej: Marco ate some carrots and other vegetables',
        acceptedAnswers: [
          'Marco ate some carrots and other vegetables',
          'Marco ate some carrots and other veggies',
        ],
        modelAnswer: 'Marco ate some carrots and other vegetables.',
        explanation: '«other» nunca lleva -s cuando acompaña a un sustantivo plural: «other vegetables».',
      },
      {
        id: 'hw-c52-2',
        promptEs: '2. Pedro bailó con María y con las otras chicas',
        hint: 'Pedro danced with Maria and (with) the other girls',
        placeholder: 'Ej: Pedro danced with Maria and the other girls',
        acceptedAnswers: [
          'Pedro danced with Maria and the other girls',
          'Pedro danced with Maria and with the other girls',
        ],
        modelAnswer: 'Pedro danced with Maria and with the other girls.',
        explanation: '«las otras chicas» = the other girls.',
      },
      {
        id: 'hw-c52-3',
        promptEs: '3. Juan trabajó con otro chico además de Miguel',
        hint: 'Juan worked with another boy / guy besides Miguel',
        placeholder: 'Ej: Juan worked with another boy besides Miguel',
        acceptedAnswers: [
          'Juan worked with another boy besides Miguel',
          'Juan worked with another guy besides Miguel',
          'Juan worked with another boy apart from Miguel',
          'Juan worked with another guy apart from Miguel',
          'Juan worked with another boy in addition to Miguel',
        ],
        modelAnswer: 'Juan worked with another boy besides Miguel.',
        explanation: '«otro chico» (uno más en singular) = another boy / another guy · «además de» = besides.',
      },
    ],
  },

  'class-53': {
    lessonId: 'class-53',
    category: 'homework',
    videoTimestamp: '45:00',
    videoMomentUrl: 'https://www.youtube.com/watch?v=qciJrO1l7RE&t=2700s',
    videoMomentLabel: 'Ver tabla en YouTube (45:00)',
    title: 'Tarea oficial de la Clase #53 · Las 5 columnas de pronombres',
    instructions:
      'El Profe Miguel pide escribir al menos 3 oraciones con cada columna de la tabla (personal, objeto, adjetivo posesivo, pronombre posesivo y reflexivo). Practica aquí una oración de ejemplo por cada columna y completa tus 15 en la libreta.',
    videoTip: 'Sujeto (I/she) · Objeto (me/her) · Adj. posesivo (my/her + sustantivo) · Pron. posesivo (mine/hers) · Reflexivo (myself/herself).',
    auditNote:
      'Nota: captura limpia sin tarjetas de YouTube; el avatar pequeño del canal cubre parcialmente el cierre de «themselves» en la última celda, y la tabla original escribe «your» en pronombre posesivo para you singular (la forma estándar es «yours»).',
    slideImages: [
      { src: '/assets/aistudio/clase-53-tabla-limpia_b7dcb350.png', caption: 'Tabla de 5 columnas (captura limpia) · Min 45:00' },
    ],
    referenceList: [
      { label: '1. Sujeto', detail: 'I · you · he · she · it · we · they' },
      { label: '2. Objeto', detail: 'me · you · him · her · it · us · them' },
      { label: '3. Adj. posesivo', detail: 'my · your · his · her · its · our · their' },
      { label: '4. Pron. posesivo', detail: 'mine · yours · his · hers · its · ours · theirs' },
      { label: '5. Reflexivo', detail: 'myself · yourself · himself · herself · itself · ourselves · yourselves · themselves' },
    ],
    tasks: [
      {
        id: 'hw-c53-1',
        promptEs: '1. Columna Pronombre personal (I, you, he, she, we, they)',
        placeholder: 'Ej: She works every morning',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['i', 'you', 'he', 'she', 'it', 'we', 'they']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'She studies English every day.',
        explanation: 'El pronombre personal realiza la acción (sujeto).',
      },
      {
        id: 'hw-c53-2',
        promptEs: '2. Columna Pronombre objeto (me, him, her, us, them)',
        placeholder: 'Ej: Call me later, please',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['me', 'him', 'her', 'us', 'them', 'you', 'it']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'Please call me tomorrow.',
        explanation: 'El pronombre objeto va después del verbo o de una preposición.',
      },
      {
        id: 'hw-c53-3',
        promptEs: '3. Columna Adjetivo posesivo (my, your, his, her, our, their)',
        placeholder: 'Ej: My house is near the park',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['my', 'your', 'his', 'her', 'its', 'our', 'their']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'My notebook is on the table.',
        explanation: 'El adjetivo posesivo siempre va seguido de un sustantivo.',
      },
      {
        id: 'hw-c53-4',
        promptEs: '4. Columna Pronombre posesivo (mine, yours, his, hers, ours, theirs)',
        placeholder: 'Ej: That blue book is mine',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['mine', 'yours', 'his', 'hers', 'ours', 'theirs']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'This red car is yours.',
        explanation: 'El pronombre posesivo reemplaza al sustantivo (recuerda usar «yours», no «your»).',
      },
      {
        id: 'hw-c53-5',
        promptEs: '5. Columna Pronombre reflexivo (myself, yourself, himself, herself, ourselves, themselves)',
        placeholder: 'Ej: I painted the house myself',
        verificationMode: 'keyword',
        requiredAnyKeywords: [
          ['myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'yourselves', 'themselves'],
        ],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'I made this cake myself.',
        explanation: 'El pronombre reflexivo indica que el sujeto hizo la acción sobre sí mismo o por cuenta propia.',
      },
    ],
  },

  'class-58': {
    lessonId: 'class-58',
    category: 'review',
    videoTimestamp: '09:47',
    title: 'Repaso condicional de la Clase #58 · «Either / too» y phrasal verbs',
    instructions:
      'No hay tarea escrita nueva: Miguel sugiere repasar la clase de «either / too» (Clase #49) si lo olvidaste, o la de phrasal verbs (Clase #57) si te costó traducirlos en la conversación.',
    videoTip: 'Frases de referencia del video: «I’m not going either.» · «I’m feeling tired too.»',
    slideImages: [
      { src: '/assets/aistudio/clase-58-practica-conversacion-09m47s_b5ff52de.png', caption: 'Práctica de conversación · Min 09:47' },
    ],
    tasks: [
      {
        id: 'hw-c58-1',
        promptEs: '1. Revisé si necesito repasar «either / too» o los phrasal verbs anteriores',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Repaso condicional verificado.',
        explanation: '«too» se usa al final de oraciones afirmativas y «either» al final de negativas.',
      },
    ],
  },

  'class-59': {
    lessonId: 'class-59',
    category: 'homework',
    videoTimestamp: '34:52',
    title: 'Tarea oficial de la Clase #59 · Genitivo sajón (’s)',
    instructions:
      'Traduce al inglés las 3 frases posesivas exactas que dejó el Profe Miguel al final de la clase usando ’s.',
    videoTip: 'Estructura: [Dueño]’s + [lo que posee]. Con nombres que terminan en -s (Andrés) se acepta Andres’s o Andres’.',
    slideImages: [
      { src: '/assets/aistudio/clase-59-1-34m52s_315b5c7b.png', caption: '3 frases con ’s · Min 34:52' },
    ],
    tasks: [
      {
        id: 'hw-c59-1',
        promptEs: '1. Los gatos de Andrés',
        hint: "Andres's cats (o Andres' cats)",
        placeholder: "Ej: Andres's cats",
        acceptedAnswers: ["Andres's cats", "Andres' cats", 'Andres cats'],
        modelAnswer: "Andres's cats. (o: Andres' cats.)",
        explanation: 'El poseedor va primero con apóstrofo + s (o solo apóstrofo al terminar en -s).',
      },
      {
        id: 'hw-c59-2',
        promptEs: '2. La casa de Isabel',
        hint: "Isabel's house",
        placeholder: "Ej: Isabel's house",
        acceptedAnswers: ["Isabel's house"],
        modelAnswer: "Isabel's house.",
        explanation: '«La casa de Isabel» = Isabel’s house (sin «the» al principio).',
      },
      {
        id: 'hw-c59-3',
        promptEs: '3. Los perros de Juanita',
        hint: "Juanita's dogs",
        placeholder: "Ej: Juanita's dogs",
        acceptedAnswers: ["Juanita's dogs"],
        modelAnswer: "Juanita's dogs.",
        explanation: '«Los perros de Juanita» = Juanita’s dogs.',
      },
    ],
  },

  'class-60': {
    lessonId: 'class-60',
    category: 'listening',
    title: 'Escucha complementaria · Canción de Coldplay y letra',
    instructions:
      'En esta clase Miguel recomendó escuchar la canción de Coldplay trabajada en el video («Fix You») consultando su letra como apoyo de vocabulario.',
    videoTip: 'Vocabulario visto en pantalla: «I tried my best» (di lo mejor), «ignite» (iluminar/encender), «mistakes» (errores), «stream».',
    slideImages: [
      { src: '/assets/aistudio/clase-60-explicacion-vocabulario-35m00s_de12cd5e.png', caption: 'Vocabulario de la canción · Min 35:00' },
    ],
    tasks: [
      {
        id: 'hw-c60-1',
        promptEs: '1. Escuché la canción de Coldplay siguiendo la letra y repasé el vocabulario',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Escucha complementaria completada.',
        explanation: 'Escuchar canciones con letra consolida expresiones reales como «try my best».',
      },
    ],
  },

  'class-61': {
    lessonId: 'class-61',
    category: 'review',
    title: 'Repaso sugerido de la Clase #61 · «Have got» y «ain’t»',
    instructions:
      'Al cierre Miguel pide repasar lo visto en la clase (no asignó una tarea escrita nueva).',
    videoTip: 'Equivalencias del video: I’ve got a headache = I have got a headache = I have a headache.',
    slideImages: [
      { src: '/assets/aistudio/clase-61-explicacion-have-got-20m00s_e6d35aed.png', caption: 'Repaso de have got · Min 20:00' },
    ],
    tasks: [
      {
        id: 'hw-c61-1',
        promptEs: '1. Repasé los usos de «have got» y «ain’t» de esta clase',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Repaso completado.',
        explanation: '«have got» es muy frecuente en inglés cotidiano para hablar de posesión o malestares.',
      },
    ],
  },

  'class-62': {
    lessonId: 'class-62',
    category: 'homework',
    videoTimestamp: '45:49',
    title: 'Tarea oficial de la Clase #62 · Completar con «a few» o «a little»',
    instructions:
      'Completa los 3 espacios exactos de la diapositiva final escribiendo «a few» (contables plurales) o «a little» (incontables).',
    videoTip: 'strawberries y friends son contables → a few · money es incontable → a little.',
    slideImages: [
      { src: '/assets/aistudio/clase-62-45m51s_40905bc7.png', caption: '3 espacios con a few / a little · Min 45:51' },
    ],
    tasks: [
      {
        id: 'hw-c62-1',
        promptEs: '1. I can see ______ strawberries in your basket.',
        hint: 'Escribe solo: a few o a little (también se acepta la oración completa)',
        placeholder: 'Ej: a few',
        acceptedAnswers: [
          'a few',
          'I can see a few strawberries in your basket',
        ],
        modelAnswer: 'a few (I can see a few strawberries in your basket.)',
        explanation: '«strawberries» (fresas) es contable en plural → usamos «a few».',
      },
      {
        id: 'hw-c62-2',
        promptEs: '2. Can you give me ______ money to pay the bus, please?',
        hint: 'money es incontable en inglés',
        placeholder: 'Ej: a little',
        acceptedAnswers: [
          'a little',
          'Can you give me a little money to pay the bus please',
        ],
        modelAnswer: 'a little (Can you give me a little money to pay the bus, please?)',
        explanation: '«money» (dinero) es incontable en inglés → usamos «a little».',
      },
      {
        id: 'hw-c62-3',
        promptEs: '3. There are ______ friends waiting for you outside.',
        hint: 'friends es contable en plural',
        placeholder: 'Ej: a few',
        acceptedAnswers: [
          'a few',
          'There are a few friends waiting for you outside',
        ],
        modelAnswer: 'a few (There are a few friends waiting for you outside.)',
        explanation: '«friends» (amigos) es contable en plural → usamos «a few».',
      },
    ],
  },

  'class-63': {
    lessonId: 'class-63',
    category: 'oral',
    videoTimestamp: '55:38',
    title: 'Tarea oral de la Clase #63 · Pronunciación de «anybody»',
    instructions:
      'El Profe Miguel pide repetir durante el día en voz alta la frase de la pantalla para fijar la pronunciación y el ritmo natural.',
    videoTip: 'Frase oficial: «If anybody hurts me, I will survive.» (Si alguien me lastima, sobreviviré).',
    auditNote:
      'Miguel también menciona una clase de ejercicios para miembros en el primer comentario de YouTube (ese material externo no está localizado).',
    slideImages: [
      { src: '/assets/aistudio/clase-63-55m38s_c3adb967.png', caption: 'Frase de tarea oral · Min 55:38' },
    ],
    tasks: [
      {
        id: 'hw-c63-1',
        promptEs: '1. Repetí en voz alta varias veces: «If anybody hurts me, I will survive.»',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'If anybody hurts me, I will survive.',
        explanation: 'Pronuncia con claridad «anybody» y la -s de tercera persona en «hurts».',
      },
      {
        id: 'hw-c63-2',
        promptEs: '2. Escríbela de memoria en inglés para fijar la ortografía',
        hint: 'If anybody hurts me, I will survive',
        placeholder: 'Ej: If anybody hurts me, I will survive',
        acceptedAnswers: ['If anybody hurts me I will survive', "If anybody hurts me I'll survive"],
        modelAnswer: 'If anybody hurts me, I will survive.',
        explanation: 'Con «anybody» el verbo lleva -s en presente simple: «hurts».',
      },
    ],
  },

  'class-64': {
    lessonId: 'class-64',
    category: 'homework',
    videoTimestamp: '61:15',
    title: 'Tarea voluntaria de la Clase #64 · 5 oraciones con adverbios en -ly',
    instructions:
      'Actividad voluntaria del final del video: escribe una oración propia con cada uno de los 5 adverbios verificados en la pantalla (carefully, quickly, basically, completely, actually).',
    videoTip: 'Careful → carefully · Quick → quickly · Basic → basically · Complete → completely · Actual → actually (en realidad).',
    slideImages: [
      { src: '/assets/aistudio/clase-64-lista-adverbios-60m40s_0c7d80a9.png', caption: 'Lista completa de 5 adverbios · Min 60:40' },
    ],
    tasks: [
      {
        id: 'hw-c64-1',
        promptEs: '1. Oración propia con «carefully» (cuidadosamente)',
        placeholder: 'Ej: Drive carefully at night',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['carefully']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'Please drive carefully tonight.',
        explanation: '«carefully» describe cómo se realiza una acción (con cuidado).',
      },
      {
        id: 'hw-c64-2',
        promptEs: '2. Oración propia con «quickly» (rápidamente)',
        placeholder: 'Ej: She finished her homework quickly',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['quickly']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'He walked quickly to the station.',
        explanation: '«quickly» indica velocidad al hacer algo.',
      },
      {
        id: 'hw-c64-3',
        promptEs: '3. Oración propia con «basically» (básicamente)',
        placeholder: 'Ej: Basically, we need more time',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['basically']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'Basically, I study English every morning.',
        explanation: '«basic» termina en -ic, así que forma el adverbio con -ally: «basically».',
      },
      {
        id: 'hw-c64-4',
        promptEs: '4. Oración propia con «completely» (completamente)',
        placeholder: 'Ej: I completely agree with you',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['completely']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'I completely understand the lesson.',
        explanation: '«completely» refuerza totalidad.',
      },
      {
        id: 'hw-c64-5',
        promptEs: '5. Oración propia con «actually» (en realidad / de hecho)',
        placeholder: 'Ej: Actually, I live in Mexico',
        verificationMode: 'keyword',
        requiredAnyKeywords: [['actually']],
        minWords: 3,
        acceptedAnswers: [],
        modelAnswer: 'Actually, I prefer coffee over tea.',
        explanation: '¡Ojo! «actually» es un falso amigo: significa «en realidad / de hecho», no «actualmente».',
      },
    ],
  },

  'class-65': {
    lessonId: 'class-65',
    category: 'external',
    videoTimestamp: '56:04',
    videoMomentUrl: 'https://www.youtube.com/watch?v=ZP3SPQ7rH0w&t=3364s',
    videoMomentLabel: 'Abrir primer comentario en YouTube (56:04)',
    title: 'Práctica externa mencionada · Primer comentario de YouTube',
    instructions:
      'Al cierre del video aparece el aviso «EJERCICIOS EN EL PRIMER COMENTARIO», pero los enunciados externos no están visibles en la grabación ni en las capturas.',
    videoTip: 'No inventamos ejercicios falsos: si tienes acceso al comentario fijado en YouTube, puedes abrir el video y practicar ahí.',
    auditNote: 'Material externo del primer comentario / membresía no localizado.',
    slideImages: [
      { src: '/assets/aistudio/clase-65-ejercicios-primer-comentario-56m04s_af504138.png', caption: 'Aviso en pantalla · Min 56:04' },
    ],
    tasks: [
      {
        id: 'hw-c65-1',
        promptEs: '1. Revisé el aviso de ejercicios externos en YouTube',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Aviso revisado.',
        explanation: 'Mientras tanto, puedes practicar el tema con los ejercicios interactivos de GramLab.',
      },
    ],
  },

  'class-66': {
    lessonId: 'class-66',
    category: 'external',
    videoTimestamp: '45:31',
    videoMomentUrl: 'https://www.youtube.com/watch?v=hurqcWw1_u8&t=2731s',
    videoMomentLabel: 'Abrir clase en YouTube (45:31)',
    title: 'Práctica adicional mencionada · Membresía / Facebook',
    instructions:
      'En esta clase Miguel menciona ejercicios adicionales por membresía y su página de Facebook, pero no proyecta enunciados concretos de tarea dentro del video.',
    videoTip: 'Repasa los usos de «anything» en la práctica de esta etapa.',
    auditNote: 'El contenido de ejercicios externos mencionados no fue localizado.',
    tasks: [
      {
        id: 'hw-c66-1',
        promptEs: '1. Revisé la nota de práctica externa de la Clase #66',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Nota revisada.',
        explanation: 'Sin enunciados escritos verificados en la diapositiva final.',
      },
    ],
  },

  'class-67': {
    lessonId: 'class-67',
    category: 'external',
    videoTimestamp: '49:01',
    videoMomentUrl: 'https://www.youtube.com/watch?v=uodG62FdIk0&t=2941s',
    videoMomentLabel: 'Abrir clase en YouTube (49:01)',
    title: 'Práctica externa gratuita mencionada · Escena en Facebook',
    instructions:
      'Miguel comenta que dejará un video gratuito con una conversación de película en su página de Facebook para observar «all» en contexto (enlace indicado en el primer comentario de YouTube).',
    videoTip: 'Expresiones vistas en clase: after all (después de todo), not at all (en absoluto), all alone (completamente solo).',
    auditNote: 'La publicación específica en Facebook no está localizada ni archivada en capturas.',
    tasks: [
      {
        id: 'hw-c67-1',
        promptEs: '1. Revisé la indicación de la actividad externa gratuita',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Indicación revisada.',
        explanation: 'Puedes afianzar estas expresiones con la práctica interactiva de esta etapa.',
      },
    ],
  },

  'class-68': {
    lessonId: 'class-68',
    category: 'review',
    videoTimestamp: '39:59',
    title: 'Repaso sugerido de la Clase #68 · Vocabulario de compras',
    instructions:
      'Al cierre Miguel recomienda repasar las conversaciones y expresiones de compras anotadas en clase (sin tarea escrita nueva).',
    videoTip: 'Frase clave del video: «Do you have it in a smaller size?» (¿Lo tienes en una talla más pequeña?).',
    slideImages: [
      { src: '/assets/aistudio/clase-68-explicacion-compras-39m59s_2c31913c.png', caption: 'Expresión clave de compras · Min 39:59' },
    ],
    tasks: [
      {
        id: 'hw-c68-1',
        promptEs: '1. Repasé el vocabulario de compras (price, smaller size, cuánto debo)',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: 'Repaso de compras completado.',
        explanation: 'Tener listas estas preguntas te da seguridad al comprar en cualquier viaje.',
      },
    ],
  },

  'class-69': {
    lessonId: 'class-69',
    category: 'homework',
    videoTimestamp: '59:37',
    videoMomentUrl: 'https://www.youtube.com/watch?v=s3Qgmd1E0g8&t=458s',
    videoMomentLabel: 'Ver lámina completa en Clase #70 (07:38)',
    title: 'Tarea oficial de la Clase #69 · Demostrativos (this, that, these, those)',
    instructions:
      'Traduce al inglés las 6 frases con demostrativos documentadas en la revisión de la Clase #70 (this = este/esta, that = ese/esa, these = estos/estas, those = esos/esas).',
    videoTip: 'Cerca: this (singular) / these (plural) · Lejos: that (singular) / those (plural) · demasiado = too.',
    auditNote:
      'La diapositiva adjunta proviene de la revisión al inicio de la Clase #70 y ya muestra las 6 respuestas en inglés del Profe Miguel: intenta resolverlas primero antes de abrir la captura.',
    slideImages: [
      { src: '/assets/aistudio/clase-69-demostrativos_ab68fe0f.png', caption: 'Revisión con respuestas en inglés · Clase #70 (Min 07:38)' },
    ],
    tasks: [
      {
        id: 'hw-c69-1',
        promptEs: '1. Esta silla es grande.',
        hint: 'This chair is big',
        placeholder: 'Ej: This chair is big',
        acceptedAnswers: ['This chair is big', 'This chair is large'],
        modelAnswer: 'This chair is big.',
        explanation: '«Esta» (singular cerca) = This.',
      },
      {
        id: 'hw-c69-2',
        promptEs: '2. Esa chica es mi hermana.',
        hint: 'That girl is my sister',
        placeholder: 'Ej: That girl is my sister',
        acceptedAnswers: ['That girl is my sister'],
        modelAnswer: 'That girl is my sister.',
        explanation: '«Esa» (singular lejos) = That.',
      },
      {
        id: 'hw-c69-3',
        promptEs: '3. Estos zapatos son demasiado grandes.',
        hint: 'These shoes are too big',
        placeholder: 'Ej: These shoes are too big',
        acceptedAnswers: ['These shoes are too big', 'These shoes are too large'],
        modelAnswer: 'These shoes are too big.',
        explanation: '«Estos» (plural cerca) = These · «demasiado» = too.',
      },
      {
        id: 'hw-c69-4',
        promptEs: '4. Esos libros son rojos.',
        hint: 'Those books are red',
        placeholder: 'Ej: Those books are red',
        acceptedAnswers: ['Those books are red'],
        modelAnswer: 'Those books are red.',
        explanation: '«Esos» (plural lejos) = Those.',
      },
      {
        id: 'hw-c69-5',
        promptEs: '5. Este abrigo es demasiado costoso.',
        hint: 'This coat is too expensive',
        placeholder: 'Ej: This coat is too expensive',
        acceptedAnswers: ['This coat is too expensive', 'This jacket is too expensive'],
        modelAnswer: 'This coat is too expensive.',
        explanation: '«abrigo» = coat · «demasiado costoso» = too expensive.',
      },
      {
        id: 'hw-c69-6',
        promptEs: '6. Ese vestido es impecable.',
        hint: 'That dress is flawless (también se acepta impeccable / spotless)',
        placeholder: 'Ej: That dress is flawless',
        acceptedAnswers: [
          'That dress is flawless',
          'That dress is impeccable',
          'That dress is spotless',
          'That dress is neat',
          'That dress is clean',
        ],
        modelAnswer: 'That dress is flawless.',
        explanation: '«Ese vestido» = That dress · «impecable» = flawless (respuesta oficial de Miguel en la revisión).',
      },
    ],
  },

  'class-70': {
    lessonId: 'class-70',
    category: 'homework',
    videoTimestamp: '59:15',
    title: 'Tarea oficial de la Clase #70 · Uso de «that» (conector y demostrativo)',
    instructions:
      'Traduce al inglés las 4 oraciones exactas que aparecen completas en la diapositiva de revisión al inicio de la Clase #71.',
    videoTip: 'En inglés «that» como conector («que») suele poder omitirse: «You said (that) you were my friend».',
    auditNote: 'En la diapositiva original de revisión (Clase #71, min 02:30) aparece «sabia como» sin tildes y ya se muestra resuelta la primera oración.',
    slideImages: [
      { src: '/assets/aistudio/clase-70-revision-en-71-02m30s_434bea38.png', caption: '4 oraciones completas en revisión · Min 02:30 (Clase #71)' },
    ],
    tasks: [
      {
        id: 'hw-c70-1',
        promptEs: '1. Marco solo dijo que esa casa es grande.',
        hint: 'Miguel mostró en pantalla: Marco just said that house is big',
        placeholder: 'Ej: Marco just said that house is big',
        acceptedAnswers: [
          'Marco just said that house is big',
          'Marco just said that that house is big',
          'Marco only said that house is big',
          'Marco only said that that house is big',
        ],
        modelAnswer: 'Marco just said that house is big. (o: ...said that that house is big.)',
        explanation: 'Para no repetir «that that», en inglés natural se omite el «that» conector.',
      },
      {
        id: 'hw-c70-2',
        promptEs: '2. Tú dijiste que eras mi amigo.',
        hint: 'You said (that) you were my friend',
        placeholder: 'Ej: You said that you were my friend',
        acceptedAnswers: [
          'You said that you were my friend',
          'You said you were my friend',
        ],
        modelAnswer: 'You said (that) you were my friend.',
        explanation: 'Pasado de say = said · pasado de are = were.',
      },
      {
        id: 'hw-c70-3',
        promptEs: '3. Ustedes dijeron que yo sabía cómo hacer esto.',
        hint: 'You said (that) I knew how to do this',
        placeholder: 'Ej: You said that I knew how to do this',
        acceptedAnswers: [
          'You said that I knew how to do this',
          'You said I knew how to do this',
          'You said that I knew how to do it',
          'You said I knew how to do it',
        ],
        modelAnswer: 'You said (that) I knew how to do this.',
        explanation: '«sabía cómo hacer esto» = I knew how to do this.',
      },
      {
        id: 'hw-c70-4',
        promptEs: '4. Ellas sabían que esta manzana es mía.',
        hint: 'They knew (that) this apple is mine',
        placeholder: 'Ej: They knew that this apple is mine',
        acceptedAnswers: [
          'They knew that this apple is mine',
          'They knew this apple is mine',
          'They knew that this apple was mine',
          'They knew this apple was mine',
        ],
        modelAnswer: 'They knew (that) this apple is mine.',
        explanation: '«sabían» = knew · «mía» (pronombre posesivo) = mine.',
      },
    ],
  },

  'class-73': {
    lessonId: 'class-73',
    category: 'homework',
    videoTimestamp: '28:15',
    videoMomentUrl: 'https://www.youtube.com/watch?v=7OXk4cov7Mc&t=1695s',
    videoMomentLabel: 'Ver las 4 preguntas en YouTube (28:15)',
    title: 'Tarea oficial de la Clase #73 · «What» vs. «Which»',
    instructions:
      'Traduce al inglés las 4 preguntas del cierre del video diferenciando «What» (abierto) y «Which» (elección entre opciones concretas).',
    videoTip: '«Which» (o «Which one») se usa cuando eliges dentro de un grupo limitado de opciones.',
    auditNote:
      'Nota de capturas: «clase-73-2» y «clase-73-3» repiten la misma pregunta y «clase-73-4» capturó un anuncio; las preguntas #2 y #4 se confirmaron desde el audio de la clase.',
    slideImages: [
      { src: '/assets/aistudio/clase-73-1-28m20s_d58d19d0.png', caption: 'Pregunta 1 · Min 28:20' },
      { src: '/assets/aistudio/clase-73-2-28m35s_f29dfe2b.png', caption: 'Pregunta 3 · Min 28:35' },
    ],
    tasks: [
      {
        id: 'hw-c73-1',
        promptEs: '1. ¿Qué prefieres, chocolate o vainilla?',
        hint: 'What (o Which) do you prefer, chocolate or vanilla?',
        placeholder: 'Ej: What do you prefer, chocolate or vanilla?',
        acceptedAnswers: [
          'What do you prefer chocolate or vanilla',
          'Which do you prefer chocolate or vanilla',
          'Which one do you prefer chocolate or vanilla',
        ],
        modelAnswer: 'What do you prefer, chocolate or vanilla? (o: Which do you prefer, chocolate or vanilla?)',
        explanation: 'Con opciones explícitas en inglés suele preferirse «Which», aunque Miguel contrasta ambas formas en esta clase.',
      },
      {
        id: 'hw-c73-2',
        promptEs: '2. ¿Cuál te gusta?',
        hint: 'Which one do you like? / Which do you like?',
        placeholder: 'Ej: Which one do you like?',
        acceptedAnswers: ['Which one do you like', 'Which do you like'],
        modelAnswer: 'Which one do you like? (o: Which do you like?)',
        explanation: '«¿Cuál?» entre varias opciones = Which one / Which.',
      },
      {
        id: 'hw-c73-3',
        promptEs: '3. ¿Cuál prefieres, chocolate o vainilla?',
        hint: 'Which (one) do you prefer, chocolate or vanilla?',
        placeholder: 'Ej: Which do you prefer, chocolate or vanilla?',
        acceptedAnswers: [
          'Which do you prefer chocolate or vanilla',
          'Which one do you prefer chocolate or vanilla',
        ],
        modelAnswer: 'Which do you prefer, chocolate or vanilla?',
        explanation: '«Which» marca directamente la elección entre chocolate y vainilla.',
      },
      {
        id: 'hw-c73-4',
        promptEs: '4. ¿Cuál prefieres?',
        hint: 'Which one do you prefer? / Which do you prefer?',
        placeholder: 'Ej: Which one do you prefer?',
        acceptedAnswers: ['Which one do you prefer', 'Which do you prefer'],
        modelAnswer: 'Which one do you prefer? (o: Which do you prefer?)',
        explanation: 'Agregar «one» suena muy natural cuando no se nombra el objeto.',
      },
    ],
  },

  'class-75': {
    lessonId: 'class-75',
    category: 'oral',
    videoTimestamp: '42:09',
    title: 'Tarea oficial de la Clase #75 · Phrasal verbs «move over» y «sit down»',
    instructions:
      'El Profe Miguel pide anotar en un papel y repetir durante el día la frase proyectada con entonación expresiva para dominar «move over» (hacerse a un lado) y «sit down» (sentarse).',
    videoTip: 'Frase oficial: «I’m exhausted, please move over, I need to sit down for just a minute.»',
    slideImages: [
      { src: '/assets/aistudio/clase-75-42m12s_30064976.png', caption: 'Frase oficial · Min 42:12' },
    ],
    tasks: [
      {
        id: 'hw-c75-1',
        promptEs: '1. Anoté la frase y la repetí en voz alta con entonación expresiva',
        verificationMode: 'self-check',
        placeholder: '',
        acceptedAnswers: ['done'],
        modelAnswer: "I'm exhausted, please move over, I need to sit down for just a minute.",
        explanation: '«move over» = hazte a un lado / hazme espacio · «sit down» = sentarse.',
      },
      {
        id: 'hw-c75-2',
        promptEs: '2. Escribe la frase completa en inglés (o su traducción al español) para cerrarla',
        hint: "I'm exhausted, please move over, I need to sit down for just a minute",
        placeholder: "Ej: I'm exhausted, please move over, I need to sit down for just a minute",
        acceptedAnswers: [
          "I'm exhausted please move over I need to sit down for just a minute",
          'I am exhausted please move over I need to sit down for just a minute',
          'Estoy agotado por favor hazte a un lado necesito sentarme solo un minuto',
          'Estoy agotada por favor hazte a un lado necesito sentarme solo un minuto',
          'Estoy exhausto por favor hazte a un lado necesito sentarme solo un minuto',
          'Estoy exhausta por favor hazte a un lado necesito sentarme solo un minuto',
        ],
        modelAnswer: "I'm exhausted, please move over, I need to sit down for just a minute.",
        explanation: '¡Felicidades por llegar a la tarea final de la Clase #75 del Curso Básico!',
      },
    ],
  },
}
