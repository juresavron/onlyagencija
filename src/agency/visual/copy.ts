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
  supportingHeadline: string;
  focusLabel: string;
  sample: {
    formatTags: readonly [string, string, string];
    calendarLabel: string;
    ideaLabel: string;
    preparationLabel: string;
    approvalLabel: string;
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
    applicationsClosedNote:
      "Las solicitudes todavía no están abiertas. Volvé a consultar pronto.",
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
      title: "Buenas preguntas. Decisiones más claras.",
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
      caption: "Fotografía ilustrativa; no representa a un cliente.",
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
    applicationsClosedNote:
      "Las solicitudes todavía no están abiertas. Vuelve a consultar pronto.",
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
      title: "Buenas preguntas. Decisiones más claras.",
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
      caption: "Fotografía ilustrativa; no representa a un cliente.",
      creditLabel: "Créditos de las fotografías",
    },
    workingPrinciples: "Una forma de trabajar clara desde el principio",
  },
  ukraine: {
    collage: {
      label: "Ілюстративна фотокомпозиція творчого процесу",
      caption: "Ілюстративні фотографії, а не зображення клієнтів чи команди.",
      sourceLabel: "Джерела та авторство",
      phoneLabel: "Твій творчий простір",
      planningLabel: "План контенту",
      approvalLabel: "Ти погоджуєш рішення",
      contentLabel: "Ідеї з чітким напрямом",
    },
    applicationStatusLabel: "Статус заявок",
    applicationStatusShortLabel: "Заявки",
    applicationsClosedNote:
      "Прийом заявок ще не розпочався. Завітайте знову незабаром.",
    supportingHeadline: "Твоя творчість. Чіткий напрям.",
    focusLabel: "Із чим можемо допомогти",
    sample: {
      formatTags: ["Повний бриф", "Ідеї та напрям", "Межі та погодження"],
      calendarLabel: "Приклад планування",
      ideaLabel: "Ідея",
      preparationLabel: "Підготовка",
      approvalLabel: "Твоє погодження",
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
      title: "Влучні запитання. Зрозуміліші рішення.",
      description:
        "Поради, які допоможуть порівняти агенції, розібратися з оплатою й умовами співпраці та зберегти контроль над акаунтами.",
      allGuides: "Усі поради",
      readGuide: "Читати поради",
      guides: [
        {
          id: "choose-agency",
          title: "Як обрати агенцію",
          description:
            "Порівняй завдання, відповідальність і пропозиції, перш ніж рухатися далі.",
        },
        {
          id: "fees",
          title: "Що перевірити в оплаті",
          description:
            "Уточни, які роботи входять у вартість, як оплачуються послуги та які можливі додаткові витрати.",
        },
        {
          id: "account-ownership",
          title: "Контроль над акаунтом",
          description:
            "Визнач, хто й що може робити та які рішення потребують твого погодження.",
        },
      ],
    },
    photography: {
      caption: "Ілюстративна фотографія, а не зображення клієнта.",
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
    applicationStatusLabel: "Starea înscrierilor",
    applicationStatusShortLabel: "Înscrieri",
    applicationsClosedNote:
      "Înscrierile nu sunt încă deschise. Revino în curând.",
    supportingHeadline: "Creativitatea ta. O direcție clară.",
    focusLabel: "Cu ce te putem ajuta",
    sample: {
      formatTags: ["Brief complet", "Idei și direcție", "Limite și aprobare"],
      calendarLabel: "Exemplu de planificare",
      ideaLabel: "Idee",
      preparationLabel: "Pregătire",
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
      title: "Întrebări bune. Decizii mai clare.",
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
      caption: "Fotografie ilustrativă; nu reprezintă un client.",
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
    applicationsClosedNote:
      "As candidaturas ainda não estão abertas. Volta em breve.",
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
      approvalLabel: "A tua aprovação",
    },
    magazine: {
      eyebrow: "Contexto e atualidade",
      title: "OnlyFans nos meios de comunicação",
      description:
        "Artigos externos sobre o OnlyFans e a economia dos criadores. Estas publicações não representam referências nem recomendações da Onlytop Agency.",
      readArticle: "Ler o artigo",
    },
    blog: {
      eyebrow: "Antes de decidir",
      title: "Boas perguntas. Decisões mais claras.",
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
      caption: "Fotografia ilustrativa; não representa um cliente.",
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
      contentLabel: "Pomysły z kierunkiem",
    },
    applicationStatusLabel: "Status zgłoszeń",
    applicationStatusShortLabel: "Zgłoszenia",
    applicationsClosedNote:
      "Zgłoszenia nie są jeszcze przyjmowane. Zajrzyj ponownie wkrótce.",
    supportingHeadline: "Twoja twórczość. Jasny kierunek.",
    focusLabel: "W czym możemy pomóc",
    sample: {
      formatTags: ["Pełny brief", "Pomysły i kierunek", "Granice i akceptacja"],
      calendarLabel: "Przykładowy plan",
      ideaLabel: "Pomysł",
      preparationLabel: "Przygotowanie",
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
      title: "Dobre pytania. Jaśniejsze decyzje.",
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
            "Ustal, kto ma dostęp do konta i które decyzje wymagają Twojej akceptacji.",
        },
      ],
    },
    photography: {
      caption: "Zdjęcie poglądowe; nie przedstawia klienta.",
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
    applicationsClosedNote:
      "Οι αιτήσεις δεν έχουν ανοίξει ακόμη. Επισκέψου μας ξανά σύντομα.",
    supportingHeadline: "Η δημιουργικότητά σου. Μια ξεκάθαρη κατεύθυνση.",
    focusLabel: "Πού μπορούμε να βοηθήσουμε",
    sample: {
      formatTags: ["Πλήρες πλάνο", "Ιδέες και κατεύθυνση", "Όρια και έγκριση"],
      calendarLabel: "Ενδεικτικός σχεδιασμός",
      ideaLabel: "Ιδέα",
      preparationLabel: "Προετοιμασία",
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
      title: "Καλές ερωτήσεις. Πιο ξεκάθαρες αποφάσεις.",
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
      caption: "Ενδεικτική φωτογραφία· δεν απεικονίζει πελάτη.",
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
    applicationsClosedNote:
      "Applications are not open yet. Please check back soon.",
    supportingHeadline: "Your creativity. A clear direction.",
    focusLabel: "Where we can help",
    sample: {
      formatTags: ["Full brief", "Ideas & direction", "Boundaries & approval"],
      calendarLabel: "Illustrative plan",
      ideaLabel: "Idea",
      preparationLabel: "Preparation",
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
      title: "Good questions. Clearer decisions.",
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
      caption: "Illustrative photography, not a client portrait.",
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
