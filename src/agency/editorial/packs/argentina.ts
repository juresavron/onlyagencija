import type { AgencyEditorial } from "../types";
import acquisitionGuides from "../acquisition/argentina.ts";

export default {
  marketId: "argentina",
  blog: {
    title: "Guías para creadoras de OnlyFans: crecer, cobrar y elegir agencia",
    description:
      "Guías para creadoras adultas en Argentina: suscriptores de pago, precios, cuenta gratuita o de pago y un plan de crecimiento, con preguntas sobre agencias, contratos e impuestos.",
  },
  services: {
    title: "Servicios de planificación para creadores de OnlyFans",
    description:
      "Planificá tu marca, contenido, experiencia de suscripción y organización en OnlyFans. Conocé los entregables, tu participación y los límites de cada servicio.",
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
      title: "Cómo elegir una agencia de OnlyFans en Argentina",
      description:
        "Compará tareas, entregables, honorarios y accesos antes de elegir una agencia para tu proyecto de OnlyFans.",
      lead: "Si sos creadora o creador en Argentina, elegir una agencia empieza por entender qué trabajo necesitás delegar o planificar. Una presentación atractiva puede despertar interés; la decisión requiere responsabilidades claras, ejemplos identificables y condiciones que puedas revisar sin apuro.",
      sections: [
        {
          heading: "Definí primero qué ayuda buscás",
          paragraphs: [
            "Anotá las tareas que hoy te cuestan: explicar tu propuesta, preparar ideas, organizar publicaciones o definir conversaciones con suscriptores. Separá las decisiones estratégicas de la ejecución cotidiana. Una agencia puede ofrecer planificación sin filmar, editar ni responder mensajes; la palabra gestión no aclara por sí sola esas diferencias.",
            "Convertí cada necesidad en una pregunta sobre trabajo concreto. Si pedís apoyo de contenido, preguntá qué documento recibís, quién crea las piezas y cómo se aprueban. Incluí tu disponibilidad: un plan que exige más trabajo del que podés sostener tampoco resuelve tu problema.",
          ],
        },
        {
          heading: "Identificá quién está detrás de la propuesta",
          paragraphs: [
            "Pedí el nombre del operador y una vía de contacto publicada. Verificá que la propuesta, el sitio y las condiciones se refieran a la misma organización. Una fotografía de una persona no demuestra que integre el equipo ni que sea cliente; buscá una atribución explícita.",
            "Si muestran resultados o testimonios, preguntá qué trabajo se hizo y con qué permiso se comparte. Un ejemplo ilustrativo también puede servir para evaluar la claridad de un brief, siempre que se identifique como tal. No lo confundas con evidencia de experiencia con clientes.",
          ],
        },
        {
          heading: "Compará propuestas sobre la misma base",
          paragraphs: [
            "Usá un único resumen de tus necesidades para comparar opciones. Armá una tabla con entregables, responsables, frecuencia de revisión, trabajo que aportás vos y precio a confirmar. Así evitás comparar una asesoría puntual con una propuesta que incluye tareas recurrentes como si fueran el mismo servicio.",
            "Pedí que se distingan los ejemplos de los compromisos. Un calendario mostrado durante una conversación no significa que recibirás ese formato o esa cantidad de trabajo. Lo que importe para tu decisión tiene que quedar identificado en la propuesta escrita.",
          ],
        },
        {
          heading: "Hablá de límites y acceso antes de compartirlos",
          paragraphs: [
            "Explicá qué contenido no querés crear, qué información personal querés mantener fuera y qué decisiones necesitan tu aprobación. Preguntá quién puede cambiar un perfil, publicar o intervenir en una conversación. Las respuestas permiten evaluar si la forma de trabajar respeta tus límites.",
            "No hace falta entregar contraseñas para comparar servicios. Si luego se requiere acceso, revisá las opciones y reglas vigentes de la plataforma, y acordá permisos por tarea. La revisión de una propuesta y la concesión de acceso son decisiones distintas.",
          ],
        },
        {
          heading: "Revisá el trabajo y las condiciones de salida",
          paragraphs: [
            "Antes de avanzar, revisá honorarios, pagos, duración, cambios y finalización. Preguntá qué se entrega si el trabajo termina y cómo se retiran los accesos. Si una cláusula sobre derechos, responsabilidad o jurisdicción no te resulta clara, consultá a un profesional que pueda revisar tu situación.",
            "No necesitás una promesa de ingresos para valorar un servicio. Evaluá si el trabajo propuesto responde a tu necesidad, si podés cumplir tu parte y si las condiciones son comprensibles. Una duda pendiente merece una respuesta antes de firmar.",
          ],
        },
      ],
      checklist: [
        "Necesidad y tareas que querés resolver por escrito.",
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
      title: "Honorarios y comisiones de una agencia de OnlyFans",
      description:
        "Compará cuánto cobra una agencia de OnlyFans en Argentina. Usá ejemplos en dólares y una hoja para revisar honorarios, comisiones y gastos de dos propuestas.",
      lead: "Una agencia de OnlyFans puede cobrar un honorario fijo, un porcentaje o una combinación de los dos. Pedí el costo total para el mismo mes y las mismas tareas. Así podés comparar cuánto vas a pagar y cuánto te quedaría antes de impuestos y gastos propios.",
      sections: [
        {
          heading: "Separá el modelo de cobro del servicio",
          paragraphs: [
            "Preguntá si la propuesta contempla un importe por proyecto, un pago periódico, una comisión o una combinación. Cada modelo necesita una explicación sobre el trabajo que remunera. Un nombre comercial de paquete no reemplaza la lista de servicios, y una comisión no implica disponibilidad ilimitada.",
            "Pedí que la propuesta identifique cuándo nace cada obligación de pago y qué condición la activa. Por ejemplo, la entrega de un documento y la realización de tareas durante un período son compromisos distintos. Compará modelos solamente después de entender qué recibirías en cada caso.",
          ],
        },
        {
          heading: "Cuánto cobra una agencia de OnlyFans en Argentina",
          paragraphs: [
            "Para comparar dos propuestas, pedí una liquidación de muestra por el mismo trabajo y período. Confirmá qué ventas se incluyen y cómo se aplican los descuentos, las devoluciones y los cargos de plataforma antes de calcular la comisión.",
            "En un mes hipotético, tu cuenta genera USD 1.000 brutos. Después de USD 200 en devoluciones y cargos de plataforma, quedan USD 800. Las dos propuestas del ejemplo aplican una comisión del 25 %. En ambas pagás, por separado, USD 30 por una herramienta externa que aprobaste. La primera calcula la comisión sobre los USD 1.000 brutos y la segunda sobre los USD 800 netos definidos en el ejemplo.",
            "La base de cálculo explica la diferencia de USD 50 entre ambas liquidaciones. Si vas a pagar en pesos argentinos, pedí que la propuesta indique la referencia y la fecha del tipo de cambio, además de quién asume los costos de transferencia. Revisá el preaviso, el tratamiento de las tareas pendientes y cualquier cobro posterior al cierre en esa misma propuesta.",
          ],
          table: {
            caption: "Dos propuestas hipotéticas para el mismo mes",
            columns: ["Concepto", "Sobre bruto", "Sobre neto"],
            rows: [
              ["Base de cálculo", "USD 1.000", "USD 800"],
              ["Comisión del 25 %", "USD 250", "USD 200"],
              ["Gasto aprobado", "USD 30", "USD 30"],
              ["Total a pagar", "USD 280", "USD 230"],
              ["Saldo antes de otros gastos e impuestos", "USD 520", "USD 570"],
            ],
          },
        },
        {
          heading: "Mirá los entregables y los gastos por separado",
          paragraphs: [
            "Relacioná el honorario con documentos y tareas: revisión de perfil, brief, calendario, reuniones o notas de seguimiento. Preguntá qué cantidad o frecuencia se acuerda, quién revisa y cuántas modificaciones están contempladas. La planificación no incluye automáticamente producción, edición, publicación ni atención de mensajes.",
            "Identificá gastos que puedan requerir autorización adicional, como herramientas o servicios externos. La pregunta útil es quién propone ese gasto, quién lo aprueba y quién lo paga. No aceptes como incluido algo que todavía no está definido ni presupuestado.",
          ],
        },
        {
          heading: "Confirmá moneda, comprobantes y cambios",
          paragraphs: [
            "Si la propuesta está en dólares y pagás en pesos argentinos, pedí que la liquidación muestre el importe de origen, los pesos a pagar, la referencia y fecha del tipo de cambio y quién cubre las comisiones de transferencia. Compará los importes en una misma moneda y registrá por separado el monto acreditado y los costos que todavía tenés que pagar.",
            "Revisá los plazos, los comprobantes y el procedimiento para agregar o quitar tareas. Si cambia el alcance, necesitás conocer el nuevo precio antes de aprobar el trabajo adicional. Guardá la versión aceptada y cualquier modificación junto con los entregables relacionados.",
            "Si una devolución entra después del cierre, preguntá en qué período se ajusta la comisión y cómo vas a reconocer ese ajuste en el comprobante siguiente. Chequeá que el mismo importe figure una sola vez.",
          ],
        },
        {
          heading: "Revisá los pagos finales y la cancelación",
          paragraphs: [
            "Preguntá qué ocurre con trabajos pendientes, importes ya pagados y posibles comisiones cuando termina la colaboración. No supongas que dejar de usar un servicio cierra por sí solo todas las obligaciones. La propuesta debe permitirte identificar las condiciones que seguirían aplicándose.",
            "Onlytop Agency no publica una tarifa ni un modelo de comisión cerrado. Antes de decidir, el trabajo y las condiciones económicas deben quedar por escrito. Si no podés explicar con tus palabras cómo se calcula un cobro, pedí una aclaración.",
          ],
        },
        {
          heading: "Compará un fijo, una comisión y un modelo mixto",
          paragraphs: [
            "Usá el mismo mes hipotético del ejemplo anterior. Partís de USD 800 después de los cargos de plataforma y las devoluciones. Las tres propuestas cubren las mismas tareas y suman el mismo gasto aprobado de USD 30. Para el porcentaje, las dos propuestas que lo usan toman como base esos USD 800.",
            "El modelo mixto suma USD 90 de fijo y USD 80 de comisión antes del gasto. Si cambia la base de las ventas, volvé a hacer la cuenta con el nuevo importe. Revisá también si el primer mes incluye algún cargo de puesta en marcha que no se repite.",
          ],
          table: {
            caption: "Tres propuestas hipotéticas con el mismo gasto aprobado",
            columns: [
              "Modelo de cobro",
              "Total con el gasto",
              "Saldo disponible",
            ],
            rows: [
              ["Fijo de USD 180", "USD 210", "USD 590"],
              ["Comisión del 25 % sobre el neto", "USD 230", "USD 570"],
              ["Mixto de USD 90 más 10 % sobre el neto", "USD 200", "USD 600"],
            ],
          },
        },
        {
          heading: "Hoja para comparar dos propuestas de agencia",
          paragraphs: [
            "Copiá esta tabla y completala con las propuestas por escrito. Anotá el mes, el alcance y la moneda que vas a usar para comparar. Si convertís importes, registrá también la cotización y la fecha.",
            "Sumá el fijo, la comisión y los gastos aprobados que te quedan por pagar. Restá el resultado de lo acreditado antes de los cobros de agencia. El saldo sirve para comparar las propuestas antes de impuestos y gastos propios.",
          ],
          table: {
            caption: "Plantilla para comparar dos liquidaciones",
            columns: ["Dato para revisar", "Propuesta A", "Propuesta B"],
            rows: [
              ["Mes, moneda y tareas incluidas", "", ""],
              ["Importe acreditado antes de los cobros de agencia", "", ""],
              ["Base, porcentaje e importe de la comisión", "", ""],
              ["Fijo y cargos aprobados", "", ""],
              ["Comprobante y ajuste de devoluciones", "", ""],
              ["Total a pagar y saldo disponible", "", ""],
              ["Preaviso y liquidación final", "", ""],
            ],
          },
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
      lead: "Un acuerdo escrito sirve para saber qué acepta cada parte y cómo se resuelven los cambios. No alcanza con que el documento diga gestión integral. Si estás evaluando una agencia, usá estas preguntas para convertir esa descripción en tareas y condiciones que puedas entender.",
      sections: [
        {
          heading: "Identificá las partes y la versión que revisás",
          paragraphs: [
            "Comprobá quién presta el servicio, quién contrata y qué datos permiten identificar a cada parte. Revisá que el nombre usado en la propuesta coincida con quien asume las obligaciones. Si otra persona firma o interviene, preguntá en qué carácter lo hace y qué responsabilidad tiene.",
            "Mantené juntos el acuerdo, sus anexos y la propuesta de servicios. Una presentación o un intercambio de mensajes puede contener promesas que no aparecen en la versión final. Señalá esas diferencias antes de aceptar y guardá una copia del texto que efectivamente acordaste.",
          ],
        },
        {
          heading: "Acordá quién se ocupa de cada tarea",
          paragraphs: [
            "Buscá una descripción de entregables, plazos y participación de cada persona. Si se propone un plan de contenido, preguntá quién lo prepara, quién aporta materiales, quién revisa y quién publica. Nombrar una actividad no determina quién debe realizarla ni con qué recursos cuenta.",
            "Definí cómo se aprueban las piezas y los cambios. Una cláusula que permite modificar el trabajo necesita un procedimiento comprensible: qué se solicita, cómo se estima el impacto y cuándo se considera aceptado. Incluí cómo se registran decisiones que alteran el calendario o los honorarios.",
          ],
        },
        {
          heading: "Revisá dinero, contenido y uso de información",
          paragraphs: [
            "El documento debe permitirte identificar honorarios, pagos, gastos y cualquier comisión, junto con su forma de cálculo. No completes mentalmente lo que falta. Si un importe depende de información de una cuenta, aclarar cómo se consulta y comprueba también forma parte de la conversación.",
            "Preguntá qué usos se autorizan sobre materiales y datos, quién conserva copias y si se permite usar contenido como muestra o promoción. Una autorización para trabajar no tiene por qué describir todos esos usos. Revisá las cláusulas concretas y pedí asesoramiento sobre derechos cuando sea necesario.",
          ],
        },
        {
          heading: "Revisá la duración y las condiciones de salida",
          paragraphs: [
            "Identificá inicio, duración, posibles renovaciones, plazos de aviso y forma de comunicar una finalización. Preguntá qué sucede con tareas sin terminar, materiales, pagos y permisos. Es mejor conocer el procedimiento mientras la relación se está definiendo que reconstruirlo cuando ya querés cerrar.",
            "Separá el fin del trabajo de la retirada de acceso. El cierre puede requerir una entrega de archivos, un repaso de tareas pendientes y cambios en las personas autorizadas. Dejá establecido quién confirma cada paso y qué información necesita recibir la otra parte.",
          ],
        },
        {
          heading: "Pedí revisión profesional de lo que no entiendas",
          paragraphs: [
            "Las cláusulas sobre responsabilidad, confidencialidad, derechos y resolución de conflictos pueden tener consecuencias distintas según el acuerdo y tu situación. Esta guía no determina qué legislación corresponde ni reemplaza una revisión legal. Un profesional legal de tu jurisdicción puede ayudarte a interpretar las obligaciones específicas de tu acuerdo.",
            "No uses un modelo encontrado en internet como prueba de que todo está resuelto. Anotá las dudas, pedí respuestas por escrito y verificá que queden incorporadas donde corresponda. Firmar debería ser el resultado de entender el texto, no de confiar en un título o una promesa verbal.",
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
      lead: "Recibir apoyo no debería convertir la propiedad de tu cuenta en una cuestión confusa. Antes de permitir que una agencia intervenga, separá quién es titular, qué puede hacer cada persona y qué acciones necesitan tu aprobación. Son conversaciones relacionadas, pero no equivalentes.",
      sections: [
        {
          heading: "Diferenciá la titularidad del permiso para una tarea",
          paragraphs: [
            "Una cuenta puede reunir identidad, contenido, conversaciones y datos vinculados a pagos. No todos esos elementos requieren el mismo acceso para preparar un plan. Pedí que se explique qué información hace falta y para qué, en lugar de tratar la cuenta como un único bloque que se entrega.",
            "La revisión de un perfil público no exige necesariamente acceso a sus controles. Si se propone intervenir en la cuenta, revisá las opciones disponibles y las reglas actuales de la plataforma. No asumas que una forma de colaboración válida en una herramienta también lo es en otra.",
          ],
        },
        {
          heading: "Asigná permisos a personas y responsabilidades",
          paragraphs: [
            "Prepará una lista de tareas: revisar una oferta, proponer un calendario, editar materiales o publicar. Para cada una, identificá quién la realiza, qué necesita consultar y qué puede modificar. Si alguien más interviene, preguntá cómo se incorpora y quién responde por el trabajo.",
            "Acordá un método de acceso adecuado a las funciones que realmente existan en la plataforma. No compartas contraseñas dentro de formularios generales o documentos abiertos. La seguridad y los canales de acceso deben revisarse antes de habilitar una tarea, no quedar como un detalle de último momento.",
          ],
        },
        {
          heading: "Acordá los límites y cómo se aprueba el contenido",
          paragraphs: [
            "Tu comodidad con un tema, un formato o una conversación no se deduce de publicaciones anteriores. Explicá qué no querés mostrar y qué decisiones preferís revisar. Por ejemplo, un límite sobre ubicaciones personales puede convertirse en una revisión del fondo y de los datos visibles antes de publicar.",
            "Definí qué pasa si una pieza no está aprobada, si aparece una consulta delicada o si querés cambiar una indicación. Un flujo útil identifica a quién se consulta y qué se detiene mientras tanto. No confundas una guía de tono con permiso para responder cualquier mensaje en tu nombre.",
          ],
        },
        {
          heading: "Separá el trabajo de los usos promocionales",
          paragraphs: [
            "Poder consultar materiales para una tarea no aclara si pueden mostrarse en un portfolio, un anuncio o una presentación comercial. Preguntá por esos usos de manera específica. Si se propone compartir una captura, una cifra o un testimonio, revisá qué información contiene y qué autorización se está pidiendo.",
            "Lo mismo vale para los archivos que circulan durante la colaboración. Acordá dónde se comparten, quién necesita verlos y qué ocurre con las copias al terminar. No hace falta inventar una política estándar: necesitás conocer las condiciones de la propuesta que estás evaluando.",
          ],
        },
        {
          heading: "Prepará también la retirada de acceso",
          paragraphs: [
            "Incluí una revisión de permisos cuando cambian las tareas o termina la relación. Registrá qué personas y herramientas tenían acceso y qué materiales quedan por entregar. Así podés comprobar el cierre sin depender de recordar cada cambio realizado durante meses de trabajo.",
            "Si hay dudas sobre titularidad de materiales, facultades para actuar o responsabilidades, buscá asesoramiento sobre el acuerdo concreto. Una lista operativa ayuda a ordenar acciones, pero no decide por sí sola los derechos de cada parte.",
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
        "Prepará objetivos, límites y un primer alcance de planificación antes de buscar una agencia de OnlyFans.",
      lead: "No necesitás tener todas las respuestas para ordenar un proyecto, pero sí distinguir qué querés crear y qué ayuda estás buscando. Si recién empezás, estas preguntas te permiten preparar una conversación sobre servicios sin convertir expectativas en promesas de ingresos.",
      sections: [
        {
          heading: "Empezá por tus límites y tu disponibilidad",
          paragraphs: [
            "Anotá los temas y formatos que te interesa explorar, además de aquello que no querés hacer público. Incluí información personal que preferís mantener fuera. Estos límites no son un obstáculo que un plan deba superar: son una parte del brief que orienta las decisiones creativas.",
            "Después mirá tu tiempo real para preparar, crear, revisar y organizar materiales. Una agenda de publicaciones no explica por sí sola cuánto trabajo lleva producirlas. Si otras obligaciones cambian semana a semana, necesitás que la propuesta contemple esa realidad en lugar de asumir una disponibilidad constante.",
          ],
        },
        {
          heading: "Escribí qué experiencia querés ofrecer",
          paragraphs: [
            "Describí con palabras sencillas qué tipo de contenido querés compartir y qué podría esperar alguien que se suscriba. No hace falta presentar una marca terminada. La utilidad del ejercicio es descubrir preguntas pendientes sobre temas, frecuencia, tono y diferencias entre contenido público y de suscripción.",
            "Separá esa propuesta de una previsión de resultados. Tener una idea clara no permite deducir ingresos, seguidores ni plazos de crecimiento. Podés evaluar un primer trabajo por la claridad de sus entregables y por las decisiones que te ayuda a tomar.",
          ],
        },
        {
          heading: "Prepará un ejemplo de contenido",
          paragraphs: [
            "Un ejercicio de planificación puede partir de una serie: presentar tu enfoque, responder una pregunta y explicar qué contenido querés desarrollar. Usalo para discutir formato, preparación y aprobación. Es un ejemplo de estructura, no una receta de rendimiento ni un caso de una creadora concreta.",
            "Pedí que se distinga el brief de la producción. Saber qué querés grabar no resuelve quién filma, edita o publica. Si todavía no hay materiales, la propuesta puede indicar qué información necesitás aportar antes de cerrar un calendario útil.",
          ],
        },
        {
          heading: "Decidí en qué necesitás ayuda",
          paragraphs: [
            "En vez de pedir ayuda con todo, señalá dónde aparece la dificultad principal: presentar el perfil, convertir ideas en un plan, organizar la experiencia de suscripción o repartir tareas. Una necesidad delimitada facilita comparar servicios y entender qué parte del trabajo sigue siendo tuya.",
            "Revisá qué herramientas ya usás y qué documentación podés compartir sin entregar accesos innecesarios. No compres servicios adicionales solo para que una propuesta parezca completa. Preguntá qué es imprescindible, qué es opcional y qué podría evaluarse más adelante.",
          ],
        },
        {
          heading: "Evaluá una propuesta antes de comprometerte",
          paragraphs: [
            "Comprobá entregables, responsabilidades, honorarios, condiciones de pago y salida. Acordá qué se revisa y cómo se plantean cambios. Si hay cláusulas que no entendés, buscá asesoramiento antes de aceptar; empezar no te obliga a resolver cuestiones contractuales por intuición.",
            "Para Onlytop Agency, el alcance descrito es de planificación. La creación, edición, publicación y gestión de mensajes requieren responsabilidades expresas. En la página de solicitud podés consultar la disponibilidad actual y los requisitos. Usá esta guía para preparar tus preguntas y enviá información solo por los canales publicados.",
          ],
        },

        {
          heading: "Ejemplo de planificación: tu oferta en una página",
          paragraphs: [
            "Este ejemplo de planificación toma ideas de material formativo para ayudarte a describir tu proyecto. No es el brief de una clienta ni prueba de resultados; completalo con tus decisiones.",
            "Usalo antes de cambiar la biografía, elegir imágenes o comparar una agencia. Revisá que perfil, propuesta y capacidad de trabajo cuenten lo mismo; todavía no hace falta compartir contraseñas ni información privada.",
          ],
          bullets: [
            "Público adulto: quién tendría interés real, qué busca y qué no estás ofreciendo; evitá inventar una identidad para atraerlo.",
            "Tema y voz: qué ideas querés desarrollar y cómo las explicarías con palabras propias, sin copiar otras creadoras.",
            "Valor incluido: formatos y acceso que recibe la suscripción; separá cualquier material o servicio que se cotizaría aparte.",
            "Ritmo sostenible: tiempo disponible para preparar, crear, editar y revisar, con margen para cambios y descanso.",
            "Límites: temas, ubicaciones o datos personales que preferís mantener fuera y decisiones que requieren tu aprobación.",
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
      lead: "La planificación de marca ordena cómo querés presentar tu contenido y qué propuesta de suscripción querés explicar. El trabajo parte de tus objetivos y límites, y se concreta en documentos y decisiones que puedas revisar.",
      sections: [
        {
          heading: "Qué se analiza",
          paragraphs: [
            "Revisamos la relación entre tu punto de vista, la audiencia que querés alcanzar y la presentación de tu perfil. El objetivo del análisis es identificar qué se entiende, qué falta explicar y qué preguntas conviene resolver sobre tu oferta.",
            "Tus referencias y materiales actuales sirven como punto de partida. Si todavía no tenés un perfil definido, el alcance debe indicar qué información necesitás aportar y qué decisiones se pueden trabajar sin inventar una identidad o una audiencia.",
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
            "La propuesta identifica documentos, formato, revisiones y tu participación. También permite separar una recomendación de la tarea de aplicarla. Revisá esas diferencias junto con los honorarios y cualquier acceso que se proponga.",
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
      lead: "Un plan de contenido conecta ideas con preparación, revisión y publicación. El alcance se organiza alrededor de lo que querés crear, el tiempo que podés dedicar y las decisiones que necesitan tu aprobación.",
      sections: [
        {
          heading: "De las ideas a un brief",
          paragraphs: [
            "La planificación puede definir temas recurrentes, formatos y guías de preparación. Cada brief identifica qué se quiere comunicar, qué materiales se necesitan y qué límites hay que respetar. No reemplaza una conversación sobre aquello que te resulta cómodo crear.",
            "Un ejemplo ilustrativo puede mostrar cómo un límite se convierte en una revisión: si no querés revelar ubicaciones personales, el brief recuerda comprobar fondos y datos visibles. Ese ejemplo explica el método; no representa un trabajo para un cliente.",
          ],
        },
        {
          heading: "Un calendario con responsabilidades",
          paragraphs: [
            "El calendario relaciona contenido público y de suscripción con las tareas de preparación y aprobación. Definí quién aporta materiales, quién revisa y qué pasa si una pieza necesita cambios. Una fecha propuesta no equivale a contenido ya creado o aprobado.",
          ],
        },
        {
          heading: "Revisiones y cambios de alcance",
          paragraphs: [
            "La propuesta debe indicar el formato de los documentos y las revisiones incluidas. Si cambia tu disponibilidad o el tipo de contenido que querés producir, revisá cómo afecta el plan. Acordá cualquier trabajo adicional antes de encargarlo.",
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
        "Filmar, editar, organizar una producción y publicar son tareas distintas de planificar. Solo se incluyen cuando la propuesta indica cuáles se harán, quién las realiza y qué aportás vos.",
      relatedGuides: ["starting-out", "contracts", "account-ownership"],
    },
    {
      id: "community",
      title: "Planificación de audiencia y suscriptores de OnlyFans",
      description:
        "Planificación de canales, bienvenida, contenido recurrente y criterios de conversación para tu proyecto de OnlyFans.",
      lead: "Este trabajo relaciona cómo te descubre una persona con la experiencia que encuentra después de suscribirse. Se centra en prioridades y criterios de comunicación, sin implicar atención diaria de mensajes ni prometer crecimiento.",
      sections: [
        {
          heading: "Planificar cómo te encuentran los suscriptores",
          paragraphs: [
            "El plan revisa qué canales y formatos querés explorar y cómo explican tu contenido. No se trata de abrir cuentas en todos lados, sino de identificar opciones que puedas sostener y decisiones que necesiten más información antes de avanzar.",
            "La bienvenida, las series recurrentes y las indicaciones sobre lo que ofrecés forman parte de la experiencia de suscripción. Documentar esos puntos ayuda a revisar si lo que se comunica coincide con lo que querés crear, sin convertirlo en una promesa de retención.",
          ],
        },
        {
          heading: "Criterios para las conversaciones",
          paragraphs: [
            "Una guía puede definir tono, límites y consultas que requieren tu intervención. Acordá qué se puede responder, qué necesita aprobación y qué debe detenerse para consultarte. Un documento de orientación no autoriza a cualquier persona a conversar en tu nombre.",
          ],
        },
        {
          heading: "Qué revisamos con vos",
          paragraphs: [
            "La propuesta identifica los entregables y los momentos de revisión. Compartí los canales que usás, las preguntas que querés ordenar y tus límites. Si se propone cambiar el alcance, distinguí el nuevo trabajo de lo que ya estaba previsto.",
          ],
        },
      ],
      outputs: [
        "Plan de canales y descubrimiento",
        "Prioridades de la experiencia de suscripción",
        "Guía de tono, límites y derivación de consultas",
      ],
      creatorRole: [
        "Explicar la experiencia que querés ofrecer.",
        "Definir límites y aprobaciones para conversaciones.",
        "Revisar canales, mensajes y prioridades propuestas.",
      ],
      executionBoundary:
        "La planificación de audiencia no incluye automáticamente publicar en redes ni gestionar una bandeja de mensajes. Cobertura, respuestas, supervisión y accesos deben acordarse como tareas expresas si se proponen.",
      relatedGuides: ["account-ownership", "choose-agency", "contracts"],
    },
    {
      id: "operations",
      title: "Organización del trabajo y responsabilidades en OnlyFans",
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
            "Las notas de revisión separan observaciones, decisiones y tareas pendientes. La propuesta define qué se revisa, con qué información y quién participa. Revisá también cómo se entrega esa documentación y qué pasos se prevén cuando termina la colaboración.",
          ],
        },
      ],
      outputs: [
        "Mapa de tareas y responsables",
        "Lista de permisos y revisión de accesos",
        "Notas de decisiones y próximas acciones",
      ],
      creatorRole: [
        "Compartir rutinas y tareas que querés organizar.",
        "Aprobar responsables y permisos necesarios.",
        "Revisar decisiones y cambios del flujo de trabajo.",
      ],
      executionBoundary:
        "La administración cotidiana, la publicación y los informes recurrentes necesitan tareas y responsables expresos. Un mapa operativo o una lista de accesos no implica que la agencia ejecute todo el trabajo descrito.",
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
  ],
} satisfies AgencyEditorial;
