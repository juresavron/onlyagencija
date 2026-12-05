export type VisualMarketId =
  | "argentina"
  | "spain"
  | "ukraine"
  | "romania"
  | "portugal"
  | "poland"
  | "greece"
  | "united-kingdom";

export type VisualHomepageCopy = {
  collage: {
    label: string;
    caption: string;
    sourceLabel: string;
    phoneLabel: string;
    planningLabel: string;
    approvalLabel: string;
    contentLabel: string;
  };
  applicationStatusLabel: string;
  applicationStatusShortLabel: string;
  applicationsClosedNote: string;
  closedProcessSteps: readonly { title: string; text: string }[];
  closedApplicationsFaq: { q: string; a: string };
  supportingHeadline: string;
  focusLabel: string;
  sample: {
    formatTags: readonly [string, string, string];
    calendarLabel: string;
    ideaLabel: string;
    preparationLabel: string;
    approvalLabel: string;
    directionItems: readonly { label: string; value: string }[];
    approvalItems: readonly { label: string; value: string }[];
  };
  magazine: {
    eyebrow: string;
    title: string;
    description: string;
    readArticle: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    description: string;
    allGuides: string;
    readGuide: string;
    guides: readonly {
      id: "choose-agency" | "fees" | "account-ownership";
      title: string;
      description: string;
    }[];
  };
  photography: { caption: string; creditLabel: string };
  workingPrinciples: string;
};

/** Visual labels complement the existing native offer and editorial catalogs. */
export const visualHomepageCopy: Record<VisualMarketId, VisualHomepageCopy> = {
  argentina: {
    collage: {
      label: "Composición fotográfica ilustrativa del proceso creativo",
      caption: "Fotografías ilustrativas; no muestran clientes ni al equipo.",
      sourceLabel: "Fuentes y créditos",
      phoneLabel: "Tu espacio creativo",
      planningLabel: "Un plan de contenido",
      approvalLabel: "Vos das el visto bueno",
      contentLabel: "Ideas con dirección",
    },
    applicationStatusLabel: "Estado de las solicitudes",
    applicationStatusShortLabel: "Solicitudes",
    applicationsClosedNote: "Las solicitudes están cerradas por el momento.",
    closedProcessSteps: [
      {
        title: "Definí tus prioridades",
        text: "Anotá qué querés crear, cuánto tiempo tenés y qué tareas necesitás ordenar.",
      },
      {
        title: "Explorá el apoyo disponible",
        text: "Compará los servicios y el ejemplo de brief. Distinguí la planificación de las tareas que requieren un acuerdo aparte.",
      },
      {
        title: "Prepará tus preguntas",
        text: "Revisá las guías sobre honorarios, acuerdos y control de la cuenta. Antes de empezar, el alcance y las responsabilidades deben quedar por escrito.",
      },
    ],
    closedApplicationsFaq: {
      q: "¿Están abiertas las solicitudes?",
      a: "Las solicitudes están cerradas por el momento. Podés conocer los servicios y leer las guías para preparar tus preguntas.",
    },
    supportingHeadline: "Tu creatividad. Un rumbo claro.",
    focusLabel: "En qué podemos ayudarte",
    sample: {
      formatTags: [
        "Brief completo",
        "Ideas y dirección",
        "Límites y aprobación",
      ],
      calendarLabel: "Ejemplo de planificación",
      ideaLabel: "Idea",
      preparationLabel: "Preparación",
      directionItems: [
        {
          label: "Ideas",
          value:
            "Tres ideas para una semana: presentar tu enfoque, responder una pregunta frecuente y anticipar una serie de contenido.",
        },
        {
          label: "Preparación",
          value:
            "Definir el objetivo, el formato y el tiempo disponible para cada idea antes de armar el calendario.",
        },
      ],
      approvalItems: [
        {
          label: "Límite creativo",
          value:
            "No mostrar ubicaciones personales ni incluir temas fuera de los límites definidos por la persona creadora.",
        },
        {
          label: "Aprobación",
          value:
            "Revisar el brief y aprobar cada material antes de usarlo. Los cambios vuelven a revisión.",
        },
      ],
      approvalLabel: "Tu aprobación",
    },
    magazine: {
      eyebrow: "Contexto y actualidad",
      title: "OnlyFans en los medios",
      description:
        "Lecturas externas sobre OnlyFans y la economía de creadores. Estas publicaciones no son menciones ni avales de Onlytop Agency.",
      readArticle: "Leer la nota",
    },
    blog: {
      eyebrow: "Antes de decidir",
      title: "Honorarios, acuerdos y control de tu cuenta",
      description:
        "Guías para comparar agencias, entender honorarios y acuerdos, y cuidar el control de tus cuentas.",
      allGuides: "Ver todas las guías",
      readGuide: "Leer la guía",
      guides: [
        {
          id: "choose-agency",
          title: "Cómo elegir una agencia",
          description:
            "Compará tareas, responsabilidades y propuestas antes de dar el siguiente paso.",
        },
        {
          id: "fees",
          title: "Qué comparar en los honorarios",
          description:
            "Pedí un desglose del trabajo incluido, los pagos y los posibles gastos adicionales.",
        },
        {
          id: "account-ownership",
          title: "Control y acceso a tu cuenta",
          description:
            "Definí quién puede hacer qué y qué decisiones necesitan tu aprobación.",
        },
      ],
    },
    photography: {
      caption: "Fotografía ilustrativa de un espacio de trabajo.",
      creditLabel: "Créditos de las fotografías",
    },
    workingPrinciples: "Cómo cuidamos la forma de trabajar",
  },
  spain: {
    collage: {
      label: "Composición fotográfica ilustrativa del proceso creativo",
      caption: "Fotografías ilustrativas; no muestran clientes ni al equipo.",
      sourceLabel: "Fuentes y créditos",
      phoneLabel: "Tu espacio creativo",
      planningLabel: "Un plan de contenido",
      approvalLabel: "Tú das el visto bueno",
      contentLabel: "Ideas con dirección",
    },
    applicationStatusLabel: "Estado de las solicitudes",
    applicationStatusShortLabel: "Solicitudes",
    applicationsClosedNote: "Las solicitudes están cerradas por el momento.",
    closedProcessSteps: [
      {
        title: "Define tus prioridades",
        text: "Anota qué quieres crear, cuánto tiempo tienes y qué tareas necesitas organizar.",
      },
      {
        title: "Explora el apoyo disponible",
        text: "Compara los servicios y el ejemplo de brief. Distingue la planificación de las tareas que requieren un acuerdo aparte.",
      },
      {
        title: "Prepara tus preguntas",
        text: "Revisa las guías sobre honorarios, acuerdos y control de la cuenta. Antes de empezar, el alcance y las responsabilidades deben quedar por escrito.",
      },
    ],
    closedApplicationsFaq: {
      q: "¿Están abiertas las solicitudes?",
      a: "Las solicitudes están cerradas por el momento. Puedes conocer los servicios y leer las guías para preparar tus preguntas.",
    },
    supportingHeadline: "Tu creatividad. Una dirección clara.",
    focusLabel: "En qué podemos ayudarte",
    sample: {
      formatTags: [
        "Brief completo",
        "Ideas y dirección",
        "Límites y aprobación",
      ],
      calendarLabel: "Ejemplo de planificación",
      ideaLabel: "Idea",
      preparationLabel: "Preparación",
      directionItems: [
        {
          label: "Ideas",
          value:
            "Tres ideas para una semana: presentar tu enfoque, responder una pregunta frecuente y anticipar una serie de contenido.",
        },
        {
          label: "Preparación",
          value:
            "Definir el objetivo, el formato y el tiempo disponible para cada idea antes de preparar el calendario.",
        },
      ],
      approvalItems: [
        {
          label: "Límite creativo",
          value:
            "No mostrar ubicaciones personales ni incluir temas fuera de los límites definidos por la persona creadora.",
        },
        {
          label: "Aprobación",
          value:
            "Revisar el brief y aprobar cada material antes de usarlo. Los cambios vuelven a revisión.",
        },
      ],
      approvalLabel: "Tu aprobación",
    },
    magazine: {
      eyebrow: "Contexto y actualidad",
      title: "OnlyFans en los medios",
      description:
        "Lecturas externas sobre OnlyFans y la economía de creadores. Estas publicaciones no son menciones ni avales de Onlytop Agency.",
      readArticle: "Leer el artículo",
    },
    blog: {
      eyebrow: "Antes de decidir",
      title: "Honorarios, acuerdos y control de tu cuenta",
      description:
        "Guías para comparar agencias, entender honorarios y acuerdos, y mantener el control de tus cuentas.",
      allGuides: "Ver todas las guías",
      readGuide: "Leer la guía",
      guides: [
        {
          id: "choose-agency",
          title: "Cómo elegir una agencia",
          description:
            "Compara tareas, responsabilidades y propuestas antes de dar el siguiente paso.",
        },
        {
          id: "fees",
          title: "Qué comparar en los honorarios",
          description:
            "Pide un desglose del trabajo incluido, los pagos y los posibles gastos adicionales.",
        },
        {
          id: "account-ownership",
          title: "Control y acceso a tu cuenta",
          description:
            "Define quién puede hacer qué y qué decisiones necesitan tu aprobación.",
        },
      ],
    },
    photography: {
      caption: "Fotografía ilustrativa de un espacio de trabajo.",
      creditLabel: "Créditos de las fotografías",
    },
    workingPrinciples: "Una forma de trabajar clara desde el principio",
  },
  ukraine: {
    collage: {
      label: "Ілюстративна фотокомпозиція творчого процесу",
      caption: "Ілюстративні фотографії, а не зображення клієнтів чи команди.",
      sourceLabel: "Джерела та авторство",
      phoneLabel: "Ваш творчий простір",
      planningLabel: "План контенту",
      approvalLabel: "Ви погоджуєте рішення",
      contentLabel: "Ідеї з чітким напрямом",
    },
    applicationStatusLabel: "Статус заявок",
    applicationStatusShortLabel: "Заявки",
    applicationsClosedNote: "Приймання заявок наразі закрито.",
    closedProcessSteps: [
      {
        title: "Визначте пріоритети",
        text: "Запишіть, який контент ви хочете створювати, скільки маєте часу та які завдання потрібно впорядкувати.",
      },
      {
        title: "Перегляньте варіанти підтримки",
        text: "Порівняйте послуги й приклад брифу. Відокремте планування від виконання завдань, яке потрібно погодити окремо.",
      },
      {
        title: "Підготуйте запитання",
        text: "Прочитайте матеріали про оплату, договори й контроль над акаунтом. Обсяг роботи та відповідальність потрібно погодити письмово до початку співпраці.",
      },
    ],
    closedApplicationsFaq: {
      q: "Чи можна зараз подати заявку?",
      a: "Приймання заявок наразі закрито. Ви можете переглянути послуги й матеріали, щоб підготувати свої запитання.",
    },
    supportingHeadline: "Ваша творчість. Чіткий напрям.",
    focusLabel: "Із чим можемо допомогти",
    sample: {
      formatTags: ["Повний бриф", "Ідеї та напрям", "Межі та погодження"],
      calendarLabel: "Приклад планування",
      ideaLabel: "Ідея",
      preparationLabel: "Підготовка",
      directionItems: [
        {
          label: "Ідеї",
          value:
            "Три ідеї на тиждень: представити свій підхід, відповісти на поширене запитання й анонсувати серію контенту.",
        },
        {
          label: "Підготовка",
          value:
            "Визначити мету, формат і доступний час для кожної ідеї до складання календаря.",
        },
      ],
      approvalItems: [
        {
          label: "Творчі межі",
          value:
            "Не показувати особисті місця перебування й не включати теми поза межами, визначеними авторкою чи автором.",
        },
        {
          label: "Погодження",
          value:
            "Переглянути бриф і погодити кожен матеріал до використання. Зміни потребують повторного погодження.",
        },
      ],
      approvalLabel: "Ваше погодження",
    },
    magazine: {
      eyebrow: "Контекст і новини",
      title: "OnlyFans у медіа",
      description:
        "Зовнішні публікації про OnlyFans та економіку авторів. Вони не є матеріалами про Onlytop Agency чи підтвердженням її підтримки цими виданнями.",
      readArticle: "Читати статтю",
    },
    blog: {
      eyebrow: "Перш ніж вирішувати",
      title: "Оплата, договори й контроль над акаунтом",
      description:
        "Поради, які допоможуть порівняти агенції, розібратися з оплатою й умовами співпраці та зберегти контроль над акаунтами.",
      allGuides: "Усі поради",
      readGuide: "Читати поради",
      guides: [
        {
          id: "choose-agency",
          title: "Як обрати агенцію",
          description:
            "Порівняйте завдання, відповідальність і пропозиції, перш ніж рухатися далі.",
        },
        {
          id: "fees",
          title: "Що перевірити в оплаті",
          description:
            "Уточніть, які роботи входять у вартість, як оплачуються послуги та які можливі додаткові витрати.",
        },
        {
          id: "account-ownership",
          title: "Контроль над акаунтом",
          description:
            "Визначте, хто й що може робити та які рішення потребують вашого погодження.",
        },
      ],
    },
    photography: {
      caption: "Ілюстративна фотографія робочого простору.",
      creditLabel: "Авторство фотографій",
    },
    workingPrinciples: "Зрозумілі принципи співпраці",
  },
  romania: {
    collage: {
      label: "Colaj fotografic ilustrativ al procesului creativ",
      caption: "Fotografii ilustrative, nu imagini ale clienților sau echipei.",
      sourceLabel: "Surse și credite",
      phoneLabel: "Spațiul tău creativ",
      planningLabel: "Un plan de conținut",
      approvalLabel: "Tu aprobi deciziile",
      contentLabel: "Idei cu direcție",
    },
    applicationStatusLabel: "Starea cererilor",
    applicationStatusShortLabel: "Cereri",
    applicationsClosedNote: "Cererile nu sunt acceptate momentan.",
    closedProcessSteps: [
      {
        title: "Stabilește prioritățile",
        text: "Notează ce vrei să creezi, cât timp ai la dispoziție și ce sarcini trebuie organizate.",
      },
      {
        title: "Explorează sprijinul disponibil",
        text: "Compară serviciile și exemplul de brief. Separă planificarea de executarea sarcinilor care necesită un acord distinct.",
      },
      {
        title: "Pregătește întrebările",
        text: "Citește ghidurile despre costuri, contracte și controlul contului. Serviciile și responsabilitățile trebuie stabilite în scris înainte de colaborare.",
      },
    ],
    closedApplicationsFaq: {
      q: "Pot trimite o cerere acum?",
      a: "Cererile nu sunt acceptate momentan. Poți explora serviciile și ghidurile pentru a-ți pregăti întrebările.",
    },
    supportingHeadline: "Creativitatea ta. O direcție clară.",
    focusLabel: "Cu ce te putem ajuta",
    sample: {
      formatTags: ["Brief complet", "Idei și direcție", "Limite și aprobare"],
      calendarLabel: "Exemplu de planificare",
      ideaLabel: "Idee",
      preparationLabel: "Pregătire",
      directionItems: [
        {
          label: "Idei",
          value:
            "Trei idei pentru o săptămână: prezintă-ți abordarea, răspunde la o întrebare frecventă și anunță o serie de conținut.",
        },
        {
          label: "Pregătire",
          value:
            "Stabilește obiectivul, formatul și timpul disponibil pentru fiecare idee înainte de a alcătui calendarul.",
        },
      ],
      approvalItems: [
        {
          label: "Limite creative",
          value:
            "Nu dezvălui locuri personale și nu include subiecte în afara limitelor stabilite de creatoare sau creator.",
        },
        {
          label: "Aprobare",
          value:
            "Revizuiește brief-ul și aprobă fiecare material înainte de utilizare. Modificările trec din nou prin verificare.",
        },
      ],
      approvalLabel: "Aprobarea ta",
    },
    magazine: {
      eyebrow: "Context și actualitate",
      title: "OnlyFans în presă",
      description:
        "Articole externe despre OnlyFans și economia creatorilor. Aceste publicații nu reprezintă apariții în presă sau recomandări pentru Onlytop Agency.",
      readArticle: "Citește articolul",
    },
    blog: {
      eyebrow: "Înainte să decizi",
      title: "Costuri, contracte și controlul contului",
      description:
        "Ghiduri pentru a compara agenții, a înțelege costurile și acordurile și a păstra controlul asupra conturilor tale.",
      allGuides: "Vezi toate ghidurile",
      readGuide: "Citește ghidul",
      guides: [
        {
          id: "choose-agency",
          title: "Alegerea unei agenții",
          description:
            "Compară sarcinile, responsabilitățile și propunerile înainte de următorul pas.",
        },
        {
          id: "fees",
          title: "Ce compari la costuri",
          description:
            "Cere detalii despre munca inclusă, plăți și eventuale cheltuieli suplimentare.",
        },
        {
          id: "account-ownership",
          title: "Controlul contului tău",
          description:
            "Stabilește cine poate face modificări și ce decizii necesită aprobarea ta.",
        },
      ],
    },
    photography: {
      caption: "Fotografie ilustrativă a unui spațiu de lucru.",
      creditLabel: "Creditele fotografiilor",
    },
    workingPrinciples: "O colaborare clară de la început",
  },
  portugal: {
    collage: {
      label: "Composição fotográfica ilustrativa do processo criativo",
      caption: "Fotografias ilustrativas; não retratam clientes nem a equipa.",
      sourceLabel: "Fontes e créditos",
      phoneLabel: "O teu espaço criativo",
      planningLabel: "Um plano de conteúdos",
      approvalLabel: "Tu aprovas as decisões",
      contentLabel: "Ideias com direção",
    },
    applicationStatusLabel: "Estado das candidaturas",
    applicationStatusShortLabel: "Candidaturas",
    applicationsClosedNote: "As candidaturas estão encerradas de momento.",
    closedProcessSteps: [
      {
        title: "Define as tuas prioridades",
        text: "Anota o que queres criar, o tempo de que dispões e as tarefas que precisas de organizar.",
      },
      {
        title: "Explora o apoio disponível",
        text: "Compara os serviços e o exemplo de briefing. Distingue o planeamento das tarefas que exigem um acordo separado.",
      },
      {
        title: "Prepara as tuas perguntas",
        text: "Lê os guias sobre honorários, acordos e controlo da conta. O âmbito e as responsabilidades devem ficar por escrito antes da colaboração.",
      },
    ],
    closedApplicationsFaq: {
      q: "As candidaturas estão abertas?",
      a: "As candidaturas estão encerradas de momento. Podes conhecer os serviços e ler os guias para preparar as tuas perguntas.",
    },
    supportingHeadline: "A tua criatividade. Um rumo claro.",
    focusLabel: "Em que te podemos ajudar",
    sample: {
      formatTags: [
        "Briefing completo",
        "Ideias e direção",
        "Limites e aprovação",
      ],
      calendarLabel: "Exemplo de planeamento",
      ideaLabel: "Ideia",
      preparationLabel: "Preparação",
      directionItems: [
        {
          label: "Ideias",
          value:
            "Três ideias para uma semana: apresentar a tua abordagem, responder a uma pergunta frequente e antecipar uma série de conteúdos.",
        },
        {
          label: "Preparação",
          value:
            "Definir o objetivo, o formato e o tempo disponível para cada ideia antes de preparar o calendário.",
        },
      ],
      approvalItems: [
        {
          label: "Limites criativos",
          value:
            "Não revelar locais pessoais nem incluir temas fora dos limites definidos pela criadora ou pelo criador.",
        },
        {
          label: "Aprovação",
          value:
            "Rever o briefing e aprovar cada material antes da utilização. As alterações voltam a ser revistas.",
        },
      ],
      approvalLabel: "A tua aprovação",
    },
    magazine: {
      eyebrow: "Contexto e atualidade",
      title: "OnlyFans nos meios de comunicação",
      description:
        "Artigos sobre o OnlyFans e a economia dos criadores. Estas publicações não apresentam nem recomendam a Onlytop Agency.",
      readArticle: "Ler o artigo",
    },
    blog: {
      eyebrow: "Antes de decidir",
      title: "Honorários, acordos e controlo da conta",
      description:
        "Guias para comparar agências, perceber honorários e acordos e manter o controlo das tuas contas.",
      allGuides: "Ver todos os guias",
      readGuide: "Ler o guia",
      guides: [
        {
          id: "choose-agency",
          title: "Como escolher uma agência",
          description:
            "Compara tarefas, responsabilidades e propostas antes de avançar.",
        },
        {
          id: "fees",
          title: "O que comparar nos honorários",
          description:
            "Pede uma descrição do trabalho incluído, dos pagamentos e de possíveis custos adicionais.",
        },
        {
          id: "account-ownership",
          title: "O controlo da tua conta",
          description:
            "Define quem pode fazer o quê e que decisões precisam da tua aprovação.",
        },
      ],
    },
    photography: {
      caption: "Fotografia ilustrativa de um espaço de trabalho.",
      creditLabel: "Créditos das fotografias",
    },
    workingPrinciples: "Uma colaboração clara desde o início",
  },
  poland: {
    collage: {
      label: "Poglądowy kolaż fotograficzny procesu twórczego",
      caption: "Zdjęcia poglądowe; nie przedstawiają klientów ani zespołu.",
      sourceLabel: "Źródła i autorstwo",
      phoneLabel: "Twoja przestrzeń twórcza",
      planningLabel: "Plan treści",
      approvalLabel: "Ty zatwierdzasz decyzje",
      contentLabel: "Pomysły z jasnym planem",
    },
    applicationStatusLabel: "Status zgłoszeń",
    applicationStatusShortLabel: "Zgłoszenia",
    applicationsClosedNote: "Obecnie nie przyjmujemy zgłoszeń.",
    closedProcessSteps: [
      {
        title: "Ustal priorytety",
        text: "Zapisz, co chcesz tworzyć, ile masz czasu i które zadania wymagają uporządkowania.",
      },
      {
        title: "Poznaj zakres wsparcia",
        text: "Porównaj usługi i przykładowy brief. Oddziel planowanie od realizacji zadań, które wymagają osobnego uzgodnienia.",
      },
      {
        title: "Przygotuj pytania",
        text: "Przeczytaj poradniki o opłatach, umowach i kontroli nad kontem. Zakres pracy i odpowiedzialność należy ustalić na piśmie przed rozpoczęciem współpracy.",
      },
    ],
    closedApplicationsFaq: {
      q: "Czy można teraz wysłać zgłoszenie?",
      a: "Obecnie nie przyjmujemy zgłoszeń. Możesz zapoznać się z usługami i poradnikami, aby przygotować swoje pytania.",
    },
    supportingHeadline: "Twoja twórczość. Jasny kierunek.",
    focusLabel: "W czym możemy pomóc",
    sample: {
      formatTags: ["Pełny brief", "Pomysły i kierunek", "Granice i akceptacja"],
      calendarLabel: "Przykładowy plan",
      ideaLabel: "Pomysł",
      preparationLabel: "Przygotowanie",
      directionItems: [
        {
          label: "Pomysły",
          value:
            "Trzy pomysły na tydzień: przedstawienie swojego podejścia, odpowiedź na częste pytanie i zapowiedź serii treści.",
        },
        {
          label: "Przygotowanie",
          value:
            "Określ cel, format i dostępny czas dla każdego pomysłu przed ułożeniem kalendarza.",
        },
      ],
      approvalItems: [
        {
          label: "Granice twórcze",
          value:
            "Nie ujawniaj prywatnych miejsc ani nie uwzględniaj tematów poza granicami ustalonymi przez twórczynię lub twórcę.",
        },
        {
          label: "Akceptacja",
          value:
            "Sprawdź brief i zaakceptuj każdy materiał przed wykorzystaniem. Zmiany wymagają ponownego sprawdzenia.",
        },
      ],
      approvalLabel: "Twoja akceptacja",
    },
    magazine: {
      eyebrow: "Kontekst i aktualności",
      title: "OnlyFans w mediach",
      description:
        "Zewnętrzne publikacje o OnlyFans i gospodarce twórców. Nie są to materiały o Onlytop Agency ani rekomendacje agencji ze strony tych redakcji.",
      readArticle: "Przeczytaj artykuł",
    },
    blog: {
      eyebrow: "Zanim podejmiesz decyzję",
      title: "Opłaty, umowy i kontrola nad kontem",
      description:
        "Poradniki, które pomogą porównać agencje, zrozumieć opłaty i umowy oraz zachować kontrolę nad kontami.",
      allGuides: "Wszystkie poradniki",
      readGuide: "Przeczytaj poradnik",
      guides: [
        {
          id: "choose-agency",
          title: "Jak wybrać agencję",
          description:
            "Porównaj zadania, odpowiedzialność i oferty, zanim zdecydujesz się na współpracę.",
        },
        {
          id: "fees",
          title: "Jak porównać opłaty",
          description:
            "Poproś o zakres pracy, zasady płatności i informacje o dodatkowych kosztach.",
        },
        {
          id: "account-ownership",
          title: "Własność i dostęp do konta",
          description:
            "Ustal, kto ma dostęp do konta i które decyzje wymagają twojej akceptacji.",
        },
      ],
    },
    photography: {
      caption: "Poglądowe zdjęcie miejsca pracy.",
      creditLabel: "Autorstwo zdjęć",
    },
    workingPrinciples: "Jasne zasady współpracy od początku",
  },
  greece: {
    collage: {
      label: "Ενδεικτική φωτογραφική σύνθεση της δημιουργικής διαδικασίας",
      caption:
        "Ενδεικτικές φωτογραφίες· δεν απεικονίζουν πελάτες ή μέλη της ομάδας.",
      sourceLabel: "Πηγές και συντελεστές",
      phoneLabel: "Ο δημιουργικός σου χώρος",
      planningLabel: "Ένα πλάνο περιεχομένου",
      approvalLabel: "Εσύ εγκρίνεις τις αποφάσεις",
      contentLabel: "Ιδέες με κατεύθυνση",
    },
    applicationStatusLabel: "Κατάσταση αιτήσεων",
    applicationStatusShortLabel: "Αιτήσεις",
    applicationsClosedNote: "Προς το παρόν δεν δεχόμαστε αιτήσεις.",
    closedProcessSteps: [
      {
        title: "Όρισε τις προτεραιότητές σου",
        text: "Σημείωσε τι θέλεις να δημιουργήσεις, πόσο χρόνο διαθέτεις και ποιες εργασίες χρειάζονται οργάνωση.",
      },
      {
        title: "Δες τη διαθέσιμη υποστήριξη",
        text: "Σύγκρινε τις υπηρεσίες και το ενδεικτικό brief. Ξεχώρισε τον σχεδιασμό από την εκτέλεση εργασιών που απαιτεί ξεχωριστή συμφωνία.",
      },
      {
        title: "Προετοίμασε τις ερωτήσεις σου",
        text: "Διάβασε τους οδηγούς για αμοιβές, συμφωνίες και έλεγχο λογαριασμού. Το αντικείμενο και οι ευθύνες πρέπει να συμφωνηθούν γραπτώς πριν από τη συνεργασία.",
      },
    ],
    closedApplicationsFaq: {
      q: "Μπορώ να υποβάλω αίτηση τώρα;",
      a: "Προς το παρόν δεν δεχόμαστε αιτήσεις. Μπορείς να δεις τις υπηρεσίες και τους οδηγούς για να προετοιμάσεις τις ερωτήσεις σου.",
    },
    supportingHeadline: "Η δημιουργικότητά σου. Μια ξεκάθαρη κατεύθυνση.",
    focusLabel: "Πού μπορούμε να βοηθήσουμε",
    sample: {
      formatTags: ["Πλήρες πλάνο", "Ιδέες και κατεύθυνση", "Όρια και έγκριση"],
      calendarLabel: "Ενδεικτικός σχεδιασμός",
      ideaLabel: "Ιδέα",
      preparationLabel: "Προετοιμασία",
      directionItems: [
        {
          label: "Ιδέες",
          value:
            "Τρεις ιδέες για μία εβδομάδα: παρουσίαση της προσέγγισής σου, απάντηση σε μια συχνή ερώτηση και προαναγγελία μιας σειράς περιεχομένου.",
        },
        {
          label: "Προετοιμασία",
          value:
            "Όρισε τον στόχο, τη μορφή και τον διαθέσιμο χρόνο για κάθε ιδέα πριν οργανώσεις το ημερολόγιο.",
        },
      ],
      approvalItems: [
        {
          label: "Δημιουργικά όρια",
          value:
            "Μην αποκαλύπτεις ιδιωτικές τοποθεσίες και μην περιλαμβάνεις θέματα πέρα από τα όρια που έχει ορίσει το άτομο που δημιουργεί.",
        },
        {
          label: "Έγκριση",
          value:
            "Έλεγξε το brief και έγκρινε κάθε υλικό πριν χρησιμοποιηθεί. Οι αλλαγές περνούν από νέο έλεγχο.",
        },
      ],
      approvalLabel: "Η έγκρισή σου",
    },
    magazine: {
      eyebrow: "Πλαίσιο και επικαιρότητα",
      title: "Το OnlyFans στα μέσα ενημέρωσης",
      description:
        "Εξωτερικά δημοσιεύματα για το OnlyFans και την οικονομία των δημιουργών. Δεν αποτελούν αναφορές στην Onlytop Agency ούτε συστάσεις της από τα συγκεκριμένα μέσα.",
      readArticle: "Διάβασε το άρθρο",
    },
    blog: {
      eyebrow: "Πριν αποφασίσεις",
      title: "Αμοιβές, συμφωνίες και έλεγχος λογαριασμού",
      description:
        "Οδηγοί για να συγκρίνεις πρακτορεία, να κατανοήσεις αμοιβές και συμφωνίες και να διατηρήσεις τον έλεγχο των λογαριασμών σου.",
      allGuides: "Όλοι οι οδηγοί",
      readGuide: "Διάβασε τον οδηγό",
      guides: [
        {
          id: "choose-agency",
          title: "Πώς να επιλέξεις πρακτορείο",
          description:
            "Σύγκρινε εργασίες, ευθύνες και προτάσεις πριν αποφασίσεις για συνεργασία.",
        },
        {
          id: "fees",
          title: "Τι να συγκρίνεις στις αμοιβές",
          description:
            "Ζήτησε αναλυτικά τις εργασίες, τους όρους πληρωμής και τα πιθανά πρόσθετα έξοδα.",
        },
        {
          id: "account-ownership",
          title: "Ο έλεγχος του λογαριασμού σου",
          description:
            "Συμφώνησε ποιος έχει πρόσβαση και ποιες αποφάσεις χρειάζονται την έγκρισή σου.",
        },
      ],
    },
    photography: {
      caption: "Ενδεικτική φωτογραφία χώρου εργασίας.",
      creditLabel: "Συντελεστές φωτογραφιών",
    },
    workingPrinciples: "Ξεκάθαρη συνεργασία από την αρχή",
  },
  "united-kingdom": {
    collage: {
      label: "Illustrative photographic composition of the creative process",
      caption: "Illustrative photography, not clients or team members.",
      sourceLabel: "Sources and credits",
      phoneLabel: "Your creative space",
      planningLabel: "A content plan",
      approvalLabel: "You approve the decisions",
      contentLabel: "Ideas with direction",
    },
    applicationStatusLabel: "Application status",
    applicationStatusShortLabel: "Applications",
    applicationsClosedNote: "Applications are currently closed.",
    closedProcessSteps: [
      {
        title: "Identify your priorities",
        text: "Note what you want to create, your available time and the tasks you need to organise.",
      },
      {
        title: "Explore the support",
        text: "Compare the services and illustrative brief. Separate planning from hands-on tasks that need their own agreement.",
      },
      {
        title: "Prepare your questions",
        text: "Read the guides on fees, agreements and account access. Agree the scope and responsibilities in writing before work begins.",
      },
    ],
    closedApplicationsFaq: {
      q: "Are applications open?",
      a: "Applications are currently closed. You can explore the services and guides to prepare your questions.",
    },
    supportingHeadline: "Your creativity. A clear direction.",
    focusLabel: "Where we can help",
    sample: {
      formatTags: ["Full brief", "Ideas & direction", "Boundaries & approval"],
      calendarLabel: "Illustrative plan",
      ideaLabel: "Idea",
      preparationLabel: "Preparation",
      directionItems: [
        {
          label: "Ideas",
          value:
            "Three ideas for a week: introduce your approach, answer a common question and preview a content series.",
        },
        {
          label: "Preparation",
          value:
            "Define the objective, format and available time for each idea before drafting the calendar.",
        },
      ],
      approvalItems: [
        {
          label: "Creative boundary",
          value:
            "Keep personal locations private and exclude topics outside the boundaries set by the creator.",
        },
        {
          label: "Approval",
          value:
            "Review the brief and approve each piece before use. Changes return for review.",
        },
      ],
      approvalLabel: "Your approval",
    },
    magazine: {
      eyebrow: "Context and current affairs",
      title: "OnlyFans in the media",
      description:
        "External reporting on OnlyFans and the creator economy. These publications do not indicate coverage or endorsement of Onlytop Agency.",
      readArticle: "Read the article",
    },
    blog: {
      eyebrow: "Before you decide",
      title: "Agency fees, agreements and account access",
      description:
        "Guides to comparing agencies, understanding fees and agreements, and keeping control of your accounts.",
      allGuides: "Explore all guides",
      readGuide: "Read the guide",
      guides: [
        {
          id: "choose-agency",
          title: "Choosing an agency",
          description:
            "Compare tasks, responsibilities and proposals before taking the next step.",
        },
        {
          id: "fees",
          title: "Understanding agency fees",
          description:
            "Ask for a breakdown of the work, payments and possible additional costs.",
        },
        {
          id: "account-ownership",
          title: "Keeping control of your account",
          description:
            "Agree who can do what and which decisions need your approval.",
        },
      ],
    },
    photography: {
      caption: "Illustrative workspace photograph.",
      creditLabel: "Photography credits",
    },
    workingPrinciples: "Clear working principles from the start",
  },
};

export function getVisualHomepageCopy(marketId: string): VisualHomepageCopy {
  if (!Object.hasOwn(visualHomepageCopy, marketId)) {
    throw new Error("Unknown agency visual market.");
  }
  return visualHomepageCopy[marketId as VisualMarketId];
}
