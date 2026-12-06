import type { AgencyEditorial } from "../types";
import acquisitionGuides from "../acquisition/spain.ts";

export default {
  marketId: "spain",
  blog: {
    title: "Guías para creadoras de OnlyFans: crecer, cobrar y elegir agencia",
    description:
      "Guías para creadoras adultas en España: suscriptores de pago, precios, cuenta gratuita o de pago y un plan de crecimiento, con preguntas sobre agencias, contratos e impuestos.",
  },
  services: {
    title: "Servicios de planificación para tu proyecto",
    description:
      "Conoce los entregables, tu participación y las tareas de ejecución que necesitan un acuerdo específico.",
  },
  labels: {
    home: "Inicio",
    contents: "En esta página",
    checklist: "Lista para revisar",
    relatedGuides: "Guías relacionadas",
    relatedServices: "Servicios relacionados",
    readGuide: "Leer la guía",
    viewService: "Ver el servicio",
    allGuides: "Todas las guías",
    allServices: "Todos los servicios",
    outputs: "Entregables a acordar",
    creatorRole: "Tu participación",
    execution: "Qué ejecución hay que acordar",
    apply: "Ver el estado de las solicitudes",
    applicationNote:
      "Las solicitudes todavía no están abiertas. No envíes datos personales ni fotos por canales no publicados.",
    editorialNote:
      "Orientación general para comparar servicios y preparar preguntas. Los ejemplos no son casos de clientes ni sustituyen el asesoramiento profesional que puedas necesitar.",
    breadcrumb: "Ruta de navegación",
    byline: "Onlytop Agency",
    sources: "Fuentes y recursos para consultar",
  },
  guides: [
    ...acquisitionGuides,
    {
      id: "choose-agency",
      title: "Cómo elegir una agencia de OnlyFans en España",
      description:
        "Compara tareas, entregables, honorarios y accesos antes de elegir una agencia para tu proyecto de OnlyFans.",
      lead: "Si eres creadora o creador en España, elegir una agencia empieza por entender qué trabajo necesitas delegar o planificar. Una presentación atractiva puede despertar interés; la decisión requiere responsabilidades claras, ejemplos identificables y condiciones que puedas revisar sin prisa.",
      sections: [
        {
          heading: "Define primero qué ayuda buscas",
          paragraphs: [
            "Anota las tareas que hoy te cuestan: explicar tu propuesta, preparar ideas, organizar publicaciones o definir conversaciones con suscriptores. Separa las decisiones estratégicas de la ejecución cotidiana. Una agencia puede ofrecer planificación sin grabar, editar ni responder mensajes; la palabra gestión no aclara por sí sola esas diferencias.",
            "Convierte cada necesidad en una pregunta sobre trabajo concreto. Si pides apoyo de contenido, pregunta qué documento recibes, quién crea las piezas y cómo se aprueban. Incluye tu disponibilidad: un plan que exige más trabajo del que puedes sostener tampoco resuelve tu problema.",
          ],
        },
        {
          heading: "Identifica quién está detrás de la propuesta",
          paragraphs: [
            "Pide el nombre del operador y una vía de contacto publicada. Verifica que la propuesta, el sitio y las condiciones se refieran a la misma organización. Una fotografía de una persona no demuestra que integre el equipo ni que sea cliente; busca una atribución explícita.",
            "Si muestran resultados o testimonios, pregunta qué trabajo se hizo y con qué permiso se comparte. Un ejemplo ilustrativo también puede servir para evaluar la claridad de un brief, siempre que se identifique como tal. No lo confundas con evidencia de experiencia con clientes.",
          ],
        },
        {
          heading: "Compara propuestas sobre la misma base",
          paragraphs: [
            "Usa un único resumen de tus necesidades para comparar opciones. Prepara una tabla con entregables, responsables, frecuencia de revisión, trabajo que aportas tú y precio a confirmar. Así evitas comparar una asesoría puntual con una propuesta que incluye tareas recurrentes como si fueran el mismo servicio.",
            "Pide que se distingan los ejemplos de los compromisos. Un calendario mostrado durante una conversación no significa que recibirás ese formato o esa cantidad de trabajo. Lo que importe para tu decisión tiene que quedar identificado en la propuesta escrita.",
          ],
        },
        {
          heading: "Habla de límites y acceso antes de compartirlos",
          paragraphs: [
            "Explica qué contenido no quieres crear, qué información personal quieres mantener fuera y qué decisiones necesitan tu aprobación. Pregunta quién puede cambiar un perfil, publicar o intervenir en una conversación. Las respuestas permiten evaluar si la forma de trabajar respeta tus límites.",
            "No hace falta entregar contraseñas para comparar servicios. Si luego se requiere acceso, revisa las opciones y reglas vigentes de la plataforma, y acuerda permisos por tarea. La revisión de una propuesta y la concesión de acceso son decisiones distintas.",
          ],
        },
        {
          heading: "Revisa el trabajo y las condiciones de salida",
          paragraphs: [
            "Antes de avanzar, revisa honorarios, pagos, duración, cambios y finalización. Pregunta qué se entrega si el trabajo termina y cómo se retiran los accesos. Si una cláusula sobre derechos, responsabilidad o jurisdicción no te resulta clara, consulta a un profesional que pueda revisar tu situación.",
            "No necesitas una promesa de ingresos para valorar un servicio. Evalúa si el trabajo propuesto responde a tu necesidad, si puedes cumplir tu parte y si las condiciones son comprensibles. Una duda pendiente merece una respuesta antes de firmar.",
          ],
        },
      ],
      checklist: [
        "Necesidad y tareas que quieres resolver por escrito.",
        "Operador y contacto identificados.",
        "Ejemplos separados de resultados verificables.",
        "Entregables, responsables y aprobaciones definidos.",
        "Honorarios, accesos y salida revisados.",
      ],
      relatedServices: ["strategy", "operations"],
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
    {
      id: "fees",
      title: "Honorarios de una agencia de OnlyFans: qué comparar",
      description:
        "Qué preguntar sobre modelos de cobro, comisiones, gastos y finalización sin asumir una tarifa estándar.",
      lead: "Comparar honorarios requiere más que mirar un número. Primero necesitas saber qué trabajo incluye, cómo se calcula el cobro y qué pasa cuando cambian las tareas. Esta guía no fija tarifas ni porcentajes: te ayuda a pedir una propuesta que puedas evaluar.",
      sections: [
        {
          heading: "Separa el modelo de cobro del servicio",
          paragraphs: [
            "Pregunta si la propuesta contempla un importe por proyecto, un pago periódico, una comisión o una combinación. Cada modelo necesita una explicación sobre el trabajo que remunera. Un nombre comercial de paquete no reemplaza la lista de servicios, y una comisión no implica disponibilidad ilimitada.",
            "Pide que la propuesta identifique cuándo nace cada obligación de pago y qué condición la activa. Por ejemplo, la entrega de un documento y la realización de tareas durante un período son compromisos distintos. Compara modelos solamente después de entender qué recibirías en cada caso.",
          ],
        },
        {
          heading: "Pregunta cómo se calcula la comisión",
          paragraphs: [
            "Si hay comisión, pregunta sobre qué importe se calcula y durante qué período. Pide que se explique el tratamiento de descuentos, devoluciones, cargos de plataforma y otros conceptos que puedan afectar esa base. No des por hecho que dos propuestas usan la misma definición de ingreso.",
            "También necesitas saber qué información permite comprobar el cálculo y cómo se corrige una diferencia. Un ejemplo de liquidación puede facilitar la conversación si está marcado como ilustrativo. Revisa las implicaciones contables o fiscales con una persona capacitada cuando tu situación lo requiera.",
          ],
        },
        {
          heading: "Mira los entregables y los gastos por separado",
          paragraphs: [
            "Relaciona el honorario con documentos y tareas: revisión de perfil, brief, calendario, reuniones o notas de seguimiento. Pregunta qué cantidad o frecuencia se acuerda, quién revisa y cuántas modificaciones están contempladas. La planificación no incluye automáticamente producción, edición, publicación ni atención de mensajes.",
            "Identifica gastos que puedan requerir autorización adicional, como herramientas o servicios externos. La pregunta útil es quién propone ese gasto, quién lo aprueba y quién lo paga. No aceptes como incluido algo que todavía no está definido ni presupuestado.",
          ],
        },
        {
          heading: "Confirma moneda, comprobantes y cambios",
          paragraphs: [
            "Si el pago involucra monedas o proveedores de distintos países, pide que se indique la moneda de la obligación y el mecanismo de pago. Aclarar quién asume los costos de transferencia o cómo se resuelve una conversión evita dejar esa decisión para el vencimiento.",
            "Revisa los plazos, los comprobantes y el procedimiento para agregar o quitar tareas. Si cambia el alcance, necesitas conocer el nuevo precio antes de aprobar el trabajo adicional. Guarda la versión aceptada y cualquier modificación junto con los entregables relacionados.",
          ],
        },
        {
          heading: "Comprueba los pagos finales y la cancelación",
          paragraphs: [
            "Pregunta qué ocurre con trabajos pendientes, importes ya pagados y posibles comisiones cuando termina la colaboración. No supongas que dejar de usar un servicio cierra por sí solo todas las obligaciones. La propuesta debe permitirte identificar las condiciones que seguirían aplicándose.",
            "Onlytop Agency no publica una tarifa ni un modelo de comisión cerrado. Antes de decidir, el trabajo y las condiciones económicas deben quedar por escrito. Si no puedes explicar con tus palabras cómo se calcula un cobro, pide una aclaración.",
          ],
        },
      ],
      checklist: [
        "Modelo de cobro y momento de pago.",
        "Base y comprobación de cualquier comisión.",
        "Tareas incluidas, revisiones y gastos adicionales.",
        "Moneda, transferencia y comprobantes.",
        "Cambios de alcance y pagos al finalizar.",
      ],
      relatedServices: ["operations", "strategy"],
      relatedGuides: ["choose-agency", "contracts"],
    },
    {
      id: "contracts",
      title: "Contrato con una agencia de OnlyFans: qué revisar",
      description:
        "Una guía para revisar servicios, aprobaciones, honorarios, derechos y condiciones de salida antes de firmar.",
      lead: "Un acuerdo escrito sirve para saber qué acepta cada parte y cómo se resuelven los cambios. No basta con que el documento diga gestión integral. Si estás evaluando una agencia, usa estas preguntas para convertir esa descripción en tareas y condiciones que puedas entender.",
      sections: [
        {
          heading: "Identifica las partes y la versión que revisas",
          paragraphs: [
            "Comprueba quién presta el servicio, quién contrata y qué datos permiten identificar a cada parte. Revisa que el nombre usado en la propuesta coincida con quien asume las obligaciones. Si otra persona firma o interviene, pregunta en qué carácter lo hace y qué responsabilidad tiene.",
            "Mantén juntos el acuerdo, sus anexos y la propuesta de servicios. Una presentación o un intercambio de mensajes puede contener promesas que no aparecen en la versión final. Señala esas diferencias antes de aceptar y guarda una copia del texto que efectivamente acordaste.",
          ],
        },
        {
          heading: "Acuerda quién se ocupa de cada tarea",
          paragraphs: [
            "Busca una descripción de entregables, plazos y participación de cada persona. Si se propone un plan de contenido, pregunta quién lo prepara, quién aporta materiales, quién revisa y quién publica. Nombrar una actividad no determina quién debe realizarla ni con qué recursos cuenta.",
            "Define cómo se aprueban las piezas y los cambios. Una cláusula que permite modificar el trabajo necesita un procedimiento comprensible: qué se solicita, cómo se estima el impacto y cuándo se considera aceptado. Incluye cómo se registran decisiones que alteran el calendario o los honorarios.",
          ],
        },
        {
          heading: "Revisa dinero, contenido y uso de información",
          paragraphs: [
            "El documento debe permitirte identificar honorarios, pagos, gastos y cualquier comisión, junto con su forma de cálculo. No completes mentalmente lo que falta. Si un importe depende de información de una cuenta, aclarar cómo se consulta y comprueba también forma parte de la conversación.",
            "Pregunta qué usos se autorizan sobre materiales y datos, quién conserva copias y si se permite usar contenido como muestra o promoción. Una autorización para trabajar no tiene por qué describir todos esos usos. Revisa las cláusulas concretas y pide asesoramiento sobre derechos cuando sea necesario.",
          ],
        },
        {
          heading: "Comprueba la duración y las condiciones de salida",
          paragraphs: [
            "Identifica inicio, duración, posibles renovaciones, plazos de aviso y forma de comunicar una finalización. Pregunta qué sucede con tareas sin terminar, materiales, pagos y permisos. Es mejor conocer el procedimiento mientras la relación se está definiendo que reconstruirlo cuando ya quieres cerrar.",
            "Separa el fin del trabajo de la retirada de acceso. El cierre puede requerir una entrega de archivos, un repaso de tareas pendientes y cambios en las personas autorizadas. Deja establecido quién confirma cada paso y qué información necesita recibir la otra parte.",
          ],
        },
        {
          heading: "Pide revisión profesional de lo que no entiendas",
          paragraphs: [
            "Las cláusulas sobre responsabilidad, confidencialidad, derechos y resolución de conflictos pueden tener consecuencias distintas según el acuerdo y tu situación. Esta guía no determina qué legislación corresponde ni reemplaza una revisión legal. Un profesional legal de tu jurisdicción puede ayudarte a interpretar las obligaciones específicas de tu acuerdo.",
            "No uses un modelo encontrado en internet como prueba de que todo está resuelto. Anota las dudas, pide respuestas por escrito y verifica que queden incorporadas donde corresponda. Firmar debería ser el resultado de entender el texto, no de confiar en un título o una promesa verbal.",
          ],
        },
      ],
      checklist: [
        "Partes, anexos y versión final identificados.",
        "Entregables, plazos y aprobaciones claros.",
        "Honorarios, comisiones y usos de contenido revisados.",
        "Duración, cambios y salida comprensibles.",
        "Dudas legales consultadas antes de aceptar.",
      ],
      relatedServices: ["operations", "content"],
      relatedGuides: ["fees", "account-ownership", "choose-agency"],
    },
    {
      id: "account-ownership",
      title: "Tu cuenta de OnlyFans: propiedad, accesos y aprobaciones",
      description:
        "Cómo separar la titularidad de una cuenta, los permisos de trabajo y las decisiones creativas al evaluar una agencia.",
      lead: "Recibir apoyo no debería convertir la propiedad de tu cuenta en una cuestión confusa. Antes de permitir que una agencia intervenga, separa quién es titular, qué puede hacer cada persona y qué acciones necesitan tu aprobación. Son conversaciones relacionadas, pero no equivalentes.",
      sections: [
        {
          heading: "Diferencia la titularidad del permiso para una tarea",
          paragraphs: [
            "Una cuenta puede reunir identidad, contenido, conversaciones y datos vinculados a pagos. No todos esos elementos requieren el mismo acceso para preparar un plan. Pide que se explique qué información hace falta y para qué, en lugar de tratar la cuenta como un único bloque que se entrega.",
            "La revisión de un perfil público no exige necesariamente acceso a sus controles. Si se propone intervenir en la cuenta, revisa las opciones disponibles y las reglas actuales de la plataforma. No asumas que una forma de colaboración válida en una herramienta también lo es en otra.",
          ],
        },
        {
          heading: "Asigna permisos a personas y responsabilidades",
          paragraphs: [
            "Prepara una lista de tareas: revisar una oferta, proponer un calendario, editar materiales o publicar. Para cada una, identifica quién la realiza, qué necesita consultar y qué puede modificar. Si alguien más interviene, pregunta cómo se incorpora y quién responde por el trabajo.",
            "Acuerda un método de acceso adecuado a las funciones que realmente existan en la plataforma. No compartas contraseñas dentro de formularios generales o documentos abiertos. La seguridad y los canales de acceso deben revisarse antes de habilitar una tarea, no quedar como un detalle de último momento.",
          ],
        },
        {
          heading: "Acuerda los límites y cómo se aprueba el contenido",
          paragraphs: [
            "Tu comodidad con un tema, un formato o una conversación no se deduce de publicaciones anteriores. Explica qué no quieres mostrar y qué decisiones prefieres revisar. Por ejemplo, un límite sobre ubicaciones personales puede convertirse en una revisión del fondo y de los datos visibles antes de publicar.",
            "Define qué pasa si una pieza no está aprobada, si aparece una consulta delicada o si quieres cambiar una indicación. Un flujo útil identifica a quién se consulta y qué se detiene mientras tanto. No confundas una guía de tono con permiso para responder cualquier mensaje en tu nombre.",
          ],
        },
        {
          heading: "Separa el trabajo de los usos promocionales",
          paragraphs: [
            "Poder consultar materiales para una tarea no aclara si pueden mostrarse en un portfolio, un anuncio o una presentación comercial. Pregunta por esos usos de manera específica. Si se propone compartir una captura, una cifra o un testimonio, revisa qué información contiene y qué autorización se está pidiendo.",
            "Lo mismo vale para los archivos que circulan durante la colaboración. Acuerda dónde se comparten, quién necesita verlos y qué ocurre con las copias al terminar. No hace falta inventar una política estándar: necesitas conocer las condiciones de la propuesta que estás evaluando.",
          ],
        },
        {
          heading: "Prepara también la retirada de acceso",
          paragraphs: [
            "Incluye una revisión de permisos cuando cambian las tareas o termina la relación. Registra qué personas y herramientas tenían acceso y qué materiales quedan por entregar. Así puedes comprobar el cierre sin depender de recordar cada cambio realizado durante meses de trabajo.",
            "Si hay dudas sobre titularidad de materiales, facultades para actuar o responsabilidades, busca asesoramiento sobre el acuerdo concreto. Una lista operativa ayuda a ordenar acciones, pero no decide por sí sola los derechos de cada parte.",
          ],
        },
      ],
      checklist: [
        "Titularidad y acceso de trabajo separados.",
        "Personas, tareas y permisos identificados.",
        "Aprobaciones y límites creativos documentados.",
        "Uso promocional de materiales tratado por separado.",
        "Retirada de accesos y entrega de archivos previstas.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "starting-out",
      title:
        "Cómo preparar tu proyecto antes de buscar una agencia de OnlyFans",
      description:
        "Prepara objetivos, límites y un primer alcance de planificación antes de buscar una agencia de OnlyFans.",
      lead: "No necesitas tener todas las respuestas para ordenar un proyecto, pero sí distinguir qué quieres crear y qué ayuda estás buscando. Si acabas de empezar, estas preguntas te permiten preparar una conversación sobre servicios sin convertir expectativas en promesas de ingresos.",
      sections: [
        {
          heading: "Empieza por tus límites y tu disponibilidad",
          paragraphs: [
            "Anota los temas y formatos que te interesa explorar, además de aquello que no quieres hacer público. Incluye información personal que prefieres mantener fuera. Estos límites no son un obstáculo que un plan deba superar: son una parte del brief que orienta las decisiones creativas.",
            "Después mira tu tiempo real para preparar, crear, revisar y organizar materiales. Una agenda de publicaciones no explica por sí sola cuánto trabajo lleva producirlas. Si otras obligaciones cambian semana a semana, necesitas que la propuesta contemple esa realidad en lugar de asumir una disponibilidad constante.",
          ],
        },
        {
          heading: "Escribe qué experiencia quieres ofrecer",
          paragraphs: [
            "Describe con palabras sencillas qué tipo de contenido quieres compartir y qué podría esperar alguien que se suscriba. No hace falta presentar una marca terminada. La utilidad del ejercicio es descubrir preguntas pendientes sobre temas, frecuencia, tono y diferencias entre contenido público y de suscripción.",
            "Separa esa propuesta de una previsión de resultados. Tener una idea clara no permite deducir ingresos, seguidores ni plazos de crecimiento. Puedes evaluar un primer trabajo por la claridad de sus entregables y por las decisiones que te ayuda a tomar.",
          ],
        },
        {
          heading: "Prepara un ejemplo de contenido",
          paragraphs: [
            "Un ejercicio de planificación puede partir de una serie: presentar tu enfoque, responder una pregunta y explicar qué contenido quieres desarrollar. Úsalo para discutir formato, preparación y aprobación. Es un ejemplo de estructura, no una receta de rendimiento ni un caso de una creadora concreta.",
            "Pide que se distinga el brief de la producción. Saber qué quieres grabar no resuelve quién graba, edita o publica. Si todavía no hay materiales, la propuesta puede indicar qué información necesitas aportar antes de cerrar un calendario útil.",
          ],
        },
        {
          heading: "Decide en qué necesitas ayuda",
          paragraphs: [
            "En vez de pedir ayuda con todo, señala dónde aparece la dificultad principal: presentar el perfil, convertir ideas en un plan, organizar la experiencia de suscripción o repartir tareas. Una necesidad delimitada facilita comparar servicios y entender qué parte del trabajo sigue siendo tuya.",
            "Revisa qué herramientas ya usas y qué documentación puedes compartir sin entregar accesos innecesarios. No compres servicios adicionales solo para que una propuesta parezca completa. Pregunta qué es imprescindible, qué es opcional y qué podría evaluarse más adelante.",
          ],
        },
        {
          heading: "Evalúa una propuesta antes de comprometerte",
          paragraphs: [
            "Comprueba entregables, responsabilidades, honorarios, condiciones de pago y salida. Acuerda qué se revisa y cómo se plantean cambios. Si hay cláusulas que no entiendes, busca asesoramiento antes de aceptar; empezar no te obliga a resolver cuestiones contractuales por intuición.",
            "Para Onlytop Agency, el alcance descrito es de planificación. La creación, edición, publicación y gestión de mensajes requieren responsabilidades expresas. En la página de solicitud puedes consultar la disponibilidad actual y los requisitos. Usa esta guía para preparar tus preguntas y envía información solo por los canales publicados.",
          ],
        },

        {
          heading: "Ejemplo de planificación: tu oferta en una página",
          paragraphs: [
            "Este ejemplo de planificación toma ideas de material formativo para ayudarte a describir tu proyecto. No es el brief de una clienta ni prueba de resultados; complétalo con tus decisiones.",
            "Úsalo antes de cambiar la biografía, elegir imágenes o comparar una agencia. Revisa que perfil, propuesta y capacidad de trabajo cuenten lo mismo; todavía no hace falta compartir contraseñas ni información privada.",
          ],
          bullets: [
            "Público adulto: quién tendría interés real, qué busca y qué no estás ofreciendo; evita inventar una identidad para atraerlo.",
            "Tema y voz: qué ideas quieres desarrollar y cómo las explicarías con palabras propias, sin copiar otras creadoras.",
            "Valor incluido: formatos y acceso que recibe la suscripción; separa cualquier material o servicio que se cotizaría aparte.",
            "Ritmo sostenible: tiempo disponible para preparar, crear, editar y revisar, con margen para cambios y descanso.",
            "Límites: temas, ubicaciones o datos personales que prefieres mantener fuera y decisiones que requieren tu aprobación.",
            "Revisión del perfil: nombre recordable, imagen legible, texto claro y enlaces permitidos que describan la misma oferta.",
          ],
        },
      ],
      checklist: [
        "Temas, límites y tiempo disponible anotados.",
        "Propuesta de contenido explicada sin previsiones de ingresos.",
        "Ejemplo pequeño para discutir el proceso.",
        "Necesidad principal y tu participación identificadas.",
        "Alcance, honorarios y salida revisados antes de aceptar.",
      ],
      relatedServices: ["strategy", "content", "operations"],
      relatedGuides: ["choose-agency", "fees", "account-ownership"],
    },
  ],
  servicePages: [
    {
      id: "strategy",
      title: "Marca y estrategia para creadores de OnlyFans",
      description:
        "Posicionamiento, revisión de perfil y oferta de suscripción, con prioridades y decisiones a acordar.",
      lead: "La planificación de marca ordena cómo quieres presentar tu contenido y qué propuesta de suscripción quieres explicar. El trabajo parte de tus objetivos y límites, y se concreta en documentos y decisiones que puedas revisar.",
      sections: [
        {
          heading: "Qué se analiza",
          paragraphs: [
            "Revisamos la relación entre tu punto de vista, la audiencia que quieres alcanzar y la presentación de tu perfil. El objetivo del análisis es identificar qué se entiende, qué falta explicar y qué preguntas conviene resolver sobre tu oferta.",
            "Tus referencias y materiales actuales sirven como punto de partida. Si todavía no tienes un perfil definido, el alcance debe indicar qué información necesitas aportar y qué decisiones se pueden trabajar sin inventar una identidad o una audiencia.",
          ],
        },
        {
          heading: "Cómo se documentan las prioridades",
          paragraphs: [
            "Las notas de posicionamiento y tono resumen decisiones para que no dependan de recordar una conversación. La revisión del perfil y de la oferta distingue observaciones de cambios propuestos. Una hoja de ruta ordena cuáles revisar primero y quién debe dar su aprobación.",
          ],
        },
        {
          heading: "Qué se acuerda antes de empezar",
          paragraphs: [
            "La propuesta identifica documentos, formato, revisiones y tu participación. También permite separar una recomendación de la tarea de aplicarla. Revisa esas diferencias junto con los honorarios y cualquier acceso que se proponga.",
          ],
        },
      ],
      outputs: [
        "Notas de posicionamiento y tono de voz",
        "Revisión del perfil y la oferta",
        "Hoja de ruta con prioridades",
      ],
      creatorRole: [
        "Compartir tus objetivos, referencias y límites.",
        "Revisar el posicionamiento y las propuestas de cambio.",
        "Aprobar decisiones sobre tu identidad y tus cuentas.",
      ],
      executionBoundary:
        "La estrategia no incluye por sí sola reescribir perfiles, diseñar piezas ni gestionar cuentas. Cada tarea de ejecución necesita un responsable y un alcance expreso en la propuesta.",
      relatedGuides: ["choose-agency", "starting-out", "fees"],
    },
    {
      id: "content",
      title: "Planificación de contenido para OnlyFans",
      description:
        "Temas, guías de preparación y calendario para organizar contenido público y de suscripción sin asumir la producción.",
      lead: "Un plan de contenido conecta ideas con preparación, revisión y publicación. El alcance se organiza alrededor de lo que quieres crear, el tiempo que puedes dedicar y las decisiones que necesitan tu aprobación.",
      sections: [
        {
          heading: "De las ideas a un brief",
          paragraphs: [
            "La planificación puede definir temas recurrentes, formatos y guías de preparación. Cada brief identifica qué se quiere comunicar, qué materiales se necesitan y qué límites hay que respetar. No reemplaza una conversación sobre aquello que te resulta cómodo crear.",
            "Un ejemplo ilustrativo puede mostrar cómo un límite se convierte en una revisión: si no quieres revelar ubicaciones personales, el brief recuerda comprobar fondos y datos visibles. Ese ejemplo explica el método; no representa un trabajo para un cliente.",
          ],
        },
        {
          heading: "Un calendario con responsabilidades",
          paragraphs: [
            "El calendario relaciona contenido público y de suscripción con las tareas de preparación y aprobación. Define quién aporta materiales, quién revisa y qué pasa si una pieza necesita cambios. Una fecha propuesta no equivale a contenido ya creado o aprobado.",
          ],
        },
        {
          heading: "Revisiones y cambios de alcance",
          paragraphs: [
            "La propuesta debe indicar el formato de los documentos y las revisiones incluidas. Si cambia tu disponibilidad o el tipo de contenido que quieres producir, revisa cómo afecta el plan. Acuerda cualquier trabajo adicional antes de encargarlo.",
          ],
        },
      ],
      outputs: [
        "Temas y guías para preparar contenido",
        "Orientación de edición y textos",
        "Calendario público y de suscripción",
      ],
      creatorRole: [
        "Definir tu disponibilidad y tus límites creativos.",
        "Aportar ideas y materiales según el alcance.",
        "Revisar y aprobar el plan y las piezas.",
      ],
      executionBoundary:
        "Filmar, editar, organizar una producción y publicar son tareas distintas de planificar. Solo se incluyen cuando la propuesta indica cuáles se harán, quién las realiza y qué aportas tú.",
      relatedGuides: ["starting-out", "contracts", "account-ownership"],
    },
    {
      id: "community",
      title: "Audiencia y experiencia de suscripción",
      description:
        "Planificación de canales, bienvenida, contenido recurrente y criterios de conversación para tu proyecto de OnlyFans.",
      lead: "Este trabajo relaciona cómo te descubre una persona con la experiencia que encuentra después de suscribirse. Se centra en prioridades y criterios de comunicación, sin implicar atención diaria de mensajes ni prometer crecimiento.",
      sections: [
        {
          heading: "Planificar cómo te encuentran los suscriptores",
          paragraphs: [
            "El plan revisa qué canales y formatos quieres explorar y cómo explican tu contenido. No se trata de abrir cuentas en todos lados, sino de identificar opciones que puedas sostener y decisiones que necesiten más información antes de avanzar.",
            "La bienvenida, las series recurrentes y las indicaciones sobre lo que ofreces forman parte de la experiencia de suscripción. Documentar esos puntos ayuda a revisar si lo que se comunica coincide con lo que quieres crear, sin convertirlo en una promesa de retención.",
          ],
        },
        {
          heading: "Criterios para las conversaciones",
          paragraphs: [
            "Una guía puede definir tono, límites y consultas que requieren tu intervención. Acuerda qué se puede responder, qué necesita aprobación y qué debe detenerse para consultarte. Un documento de orientación no autoriza a cualquier persona a conversar en tu nombre.",
          ],
        },
        {
          heading: "Qué revisamos contigo",
          paragraphs: [
            "La propuesta identifica los entregables y los momentos de revisión. Comparte los canales que usas, las preguntas que quieres ordenar y tus límites. Si se propone cambiar el alcance, distingue el nuevo trabajo de lo que ya estaba previsto.",
          ],
        },
      ],
      outputs: [
        "Plan de canales y descubrimiento",
        "Prioridades de la experiencia de suscripción",
        "Guía de tono, límites y derivación de consultas",
      ],
      creatorRole: [
        "Explicar la experiencia que quieres ofrecer.",
        "Definir límites y aprobaciones para conversaciones.",
        "Revisar canales, mensajes y prioridades propuestas.",
      ],
      executionBoundary:
        "La planificación de audiencia no incluye automáticamente publicar en redes ni gestionar una bandeja de mensajes. Cobertura, respuestas, supervisión y accesos deben acordarse como tareas expresas si se proponen.",
      relatedGuides: ["account-ownership", "choose-agency", "contracts"],
    },
    {
      id: "operations",
      title: "Organización del trabajo y responsabilidades",
      description:
        "Mapa de tareas, permisos y revisiones para ordenar el trabajo de tu proyecto de contenido por suscripción.",
      lead: "La planificación operativa hace visible quién prepara, aprueba y publica, y qué información necesita cada tarea. Su resultado es una estructura de trabajo que puedas revisar, no una transferencia de la propiedad de tus cuentas.",
      sections: [
        {
          heading: "Organizar las tareas habituales",
          paragraphs: [
            "El primer paso es identificar tareas recurrentes, materiales y decisiones pendientes. A partir de tus rutinas, el mapa distingue responsables y dependencias: qué necesita estar listo antes de revisar una pieza y quién confirma que puede avanzar.",
            "Esta organización también muestra lo que sigue a tu cargo. Si una tarea no tiene responsable o requiere más tiempo del disponible, conviene resolverlo en el alcance. Una lista de actividades no demuestra que exista cobertura para ejecutarlas.",
          ],
        },
        {
          heading: "Relacionar permisos con tareas",
          paragraphs: [
            "La lista de accesos documenta para qué se necesita cada permiso y cómo se revisa cuando cambian las responsabilidades. Las opciones y reglas de las plataformas deben comprobarse en su versión vigente. No se solicitan contraseñas para explicar o comparar este servicio.",
          ],
        },
        {
          heading: "Registrar decisiones y próximos pasos",
          paragraphs: [
            "Las notas de revisión separan observaciones, decisiones y tareas pendientes. La propuesta define qué se revisa, con qué información y quién participa. Revisa también cómo se entrega esa documentación y qué pasos se prevén cuando termina la colaboración.",
          ],
        },
      ],
      outputs: [
        "Mapa de tareas y responsables",
        "Lista de permisos y revisión de accesos",
        "Notas de decisiones y próximas acciones",
      ],
      creatorRole: [
        "Compartir rutinas y tareas que quieres organizar.",
        "Aprobar responsables y permisos necesarios.",
        "Revisar decisiones y cambios del flujo de trabajo.",
      ],
      executionBoundary:
        "La administración cotidiana, la publicación y los informes recurrentes necesitan tareas y responsables expresos. Un mapa operativo o una lista de accesos no implica que la agencia ejecute todo el trabajo descrito.",
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
  ],
} satisfies AgencyEditorial;
