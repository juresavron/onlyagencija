import type { AgencyEditorial } from "../types";
import acquisitionGuides from "../acquisition/portugal.ts";

export default {
  marketId: "portugal",
  blog: {
    title: "Guias OnlyFans para criadoras: crescimento, preços e decisões",
    description:
      "Para mulheres adultas e outros criadores em Portugal: subscritores pagos, preços, modelos gratuitos ou pagos e questões legais ao escolher uma agência.",
  },
  services: {
    title: "Planeamento para o teu negócio de criação de conteúdos",
    description:
      "Conhece o apoio à marca, ao planeamento de conteúdos, à experiência dos subscritores e à organização do trabalho. A execução exige um âmbito acordado à parte.",
  },
  labels: {
    home: "Início",
    contents: "Nesta página",
    checklist: "Lista de verificação prática",
    sources: "Recursos oficiais para consultar",
    relatedGuides: "Guias relacionados",
    relatedServices: "Serviços de planeamento relacionados",
    readGuide: "Ler o guia",
    viewService: "Conhecer o serviço",
    allGuides: "Todos os guias",
    allServices: "Todos os serviços",
    outputs: "Possíveis entregáveis acordados",
    creatorRole: "A tua parte no trabalho",
    execution: "Onde termina o planeamento",
    apply: "Sobre as candidaturas",
    applicationNote:
      "As candidaturas ainda não estão abertas. Podes conhecer os serviços e preparar as tuas perguntas antes de existir um formulário disponível.",
    editorialNote:
      "Estes guias ajudam a preparar decisões e perguntas; não substituem aconselhamento jurídico, fiscal ou financeiro individual. Confirma o acordo por escrito e procura um profissional independente quando necessário.",
    breadcrumb: "Caminho de navegação",
    byline: "Onlytop Agency",
  },
  guides: [
    ...acquisitionGuides,
    {
      id: "choose-agency",
      title: "Como escolher uma agência de OnlyFans",
      description:
        "Perguntas sobre serviços, aprovação, acessos e comunicação para comparares uma proposta de apoio ao teu negócio de criação de conteúdos.",
      lead: "Procurar uma agência de OnlyFans em Portugal não deve começar por uma promessa de rendimentos. Para criadoras e criadores, a decisão envolve tempo, contas e limites pessoais. Começa pelo problema que queres resolver e pede uma explicação concreta do trabalho proposto. Assim, consegues comparar propostas sem confundir uma apresentação apelativa com um serviço adequado.",
      sections: [
        {
          heading: "Define o problema da tua semana de trabalho",
          paragraphs: [
            "Escreve o que está a dificultar a tua rotina: decidir temas, organizar sessões, explicar a subscrição ou acompanhar tarefas. São necessidades diferentes e podem exigir apoios diferentes. Em vez de pedir que alguém trate de tudo, descreve um resultado de trabalho que possas reconhecer, como um briefing aprovado ou um calendário exequível. Essa descrição ajuda a perceber se precisas de planeamento, de execução ou apenas de esclarecer uma decisão antes de contratar qualquer serviço.",
          ],
        },
        {
          heading: "Pede entregáveis e exclusões por escrito",
          paragraphs: [
            "Expressões como apoio a conteúdos ou gestão de conta não explicam, por si só, o que vais receber. Pergunta quais são as tarefas, os documentos entregues, as revisões e os materiais que tens de fornecer. Um serviço de planeamento pode incluir temas e briefings sem incluir fotografia, edição ou publicação. Um exemplo ilustrativo pode tornar o formato mais claro, desde que esteja identificado como exemplo e não seja apresentado como trabalho de um cliente que não consegues verificar.",
          ],
        },
        {
          heading: "Confirma quem decide e quem pode agir",
          paragraphs: [
            "Distingue a aprovação de ideias da autorização para publicar, alterar uma oferta ou comunicar com subscritores. Pergunta que acessos seriam pedidos, para que tarefas e durante quanto tempo. Mantém o controlo dos meios de recuperação das contas e percebe como as permissões seriam retiradas. Não é necessário enviar palavras-passe, documentos de identidade ou conteúdos privados para obter uma primeira explicação do serviço. As necessidades de acesso devem surgir depois de o trabalho estar definido, não antes.",
          ],
        },
        {
          heading: "Avalia a forma de trabalhar contigo",
          paragraphs: [
            "Pede que te expliquem onde ficam registadas as decisões, como são tratadas as dúvidas e o que acontece quando falta um material. Confirma a língua de comunicação e os horários efetivamente propostos, sem assumir uma equipa local por existir uma página em português. Uma pessoa que cria conteúdos a par de outro trabalho pode precisar de um ritmo diferente de revisão. O processo deve ajustar-se à disponibilidade real, em vez de depender de uma promessa vaga de acompanhamento permanente.",
          ],
        },
        {
          heading: "Compara também a saída da colaboração",
          paragraphs: [
            "Lê os honorários, as despesas excluídas, as condições de cessação e a entrega dos ficheiros com o mesmo cuidado que dedicas ao início. Se forem apresentados resultados ou referências, pergunta como podem ser verificados e com que autorização são divulgados. Fotografias de banco de imagens e calendários ilustrativos não demonstram desempenho. Quando existirem dúvidas sobre direitos, responsabilidades ou restrições contratuais, procura aconselhamento independente antes de assinar. Deves conseguir explicar a proposta mesmo depois de terminar a conversa comercial.",
          ],
        },
      ],
      checklist: [
        "Descreve a necessidade principal e o entregável que te ajudaria.",
        "Compara tarefas incluídas, exclusões, materiais e revisões por escrito.",
        "Identifica quem aprova, publica e comunica com os subscritores.",
        "Confirma acessos necessários, língua de trabalho e disponibilidade acordada.",
        "Lê as condições de saída, pagamento final e entrega de ficheiros.",
      ],
      relatedServices: ["strategy", "operations"],
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
    {
      id: "fees",
      title: "Honorários de uma agência de OnlyFans: o que comparar",
      description:
        "Como analisar o trabalho incluído, a base de uma comissão, as despesas adicionais e a faturação sem assumir preços ou resultados.",
      lead: "Uma percentagem ou uma mensalidade não permite avaliar uma proposta sem conhecer o trabalho correspondente. Antes de comparares honorários de agências de OnlyFans, pede que te expliquem o que estás a pagar, como é feito o cálculo e em que momento o valor é devido. A estrutura de pagamento deve ser compreensível e estar ligada a um âmbito de trabalho concreto.",
      sections: [
        {
          heading: "Relaciona o preço com entregáveis definidos",
          paragraphs: [
            "Coloca lado a lado o pagamento proposto e os entregáveis: uma revisão do posicionamento, briefings, um calendário ou documentação de processos, por exemplo. Confirma se se trata de um projeto pontual ou de trabalho recorrente, quantas revisões estão incluídas e que contributos dependem de ti. Um preço de planeamento não significa cobertura diária de mensagens ou publicação nas tuas contas. Se houver execução, essa parte precisa de tarefas, responsabilidades e limites próprios no acordo.",
          ],
        },
        {
          heading: "Percebe a base e o momento do cálculo",
          paragraphs: [
            "Se a proposta incluir uma comissão, pergunta a que montante se aplica e como são tratados reembolsos, descontos, ajustes e deduções. Esclarece se existe atividade fora do âmbito acordado que possa afetar a conta. Num pagamento fixo, confirma o período abrangido, a data de vencimento e o tratamento de pausas. Pede um exemplo de cálculo com valores claramente hipotéticos: serve para compreender o método, não para criar uma previsão do que irás ganhar.",
          ],
        },
        {
          heading: "Identifica despesas que ficam de fora",
          paragraphs: [
            "Pergunta expressamente por fotografia, edição, ferramentas, publicidade, traduções e prestadores externos. Nenhuma destas despesas deve ser considerada incluída apenas porque a proposta fala de conteúdos ou crescimento. Define quem pode autorizar gastos adicionais, como é aprovado um orçamento e que comprovativos recebes. Confirma também como são apresentadas a moeda, as despesas de pagamento e as questões fiscais aplicáveis. Um contabilista pode ajudar-te a avaliar a tua situação concreta sem depender da interpretação dada numa conversa comercial.",
          ],
        },
        {
          heading: "Confirma como o trabalho é registado",
          paragraphs: [
            "Deve ser possível perceber o que foi pedido, o que foi entregue e o que falta rever. Pergunta como são registadas alterações ao trabalho e como se levanta uma dúvida sobre uma tarefa incompleta. Uma mudança no âmbito não deve transformar-se numa despesa inesperada sem um processo de aprovação acordado. Distingue sempre um entregável verificável de um resultado futuro: podes avaliar um briefing ou um calendário, mas não tratar procura, subscrições ou rendimentos como retornos garantidos.",
          ],
        },
        {
          heading: "Confirma os pagamentos finais e o cancelamento",
          paragraphs: [
            "Lê o que acontece quando a colaboração termina: aviso, faturas finais, trabalho pago e ainda não realizado, ficheiros e retirada de acessos. Se for proposta uma comissão sobre atividade posterior, a base e a duração merecem uma análise cuidadosa. Não te fiques por uma garantia verbal de que a cláusula nunca será usada. Compara propostas a partir das mesmas perguntas e pede apoio independente se não conseguires avaliar o compromisso financeiro ou o efeito do contrato.",
          ],
        },
      ],
      checklist: [
        "Liga cada pagamento a entregáveis e a um período identificado.",
        "Pede a definição da base de cálculo e dos ajustes.",
        "Lista despesas excluídas e exige aprovação para gastos adicionais.",
        "Esclarece faturação, moeda, vencimentos e dúvidas com o contabilista.",
        "Confirma pagamentos finais e obrigações propostas após a cessação.",
      ],
      relatedServices: ["operations", "strategy"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "contracts",
      title: "Contrato com uma agência de OnlyFans: o que verificar",
      description:
        "Um guia para rever âmbito, aprovações, direitos, acessos, pagamentos e saída da colaboração sem substituir aconselhamento jurídico.",
      lead: "Um contrato deve tornar a relação de trabalho mais clara, não mais difícil de compreender. Deve ligar o serviço apresentado às tarefas, permissões e custos que aceitas efetivamente. Este guia reúne perguntas para preparares essa leitura; não interpreta um contrato específico nem estabelece regras jurídicas para todas as situações. Se uma cláusula tiver consequências que não compreendes, procura apoio independente.",
      sections: [
        {
          heading: "Identifica a contraparte e o serviço real",
          paragraphs: [
            "Confirma com quem vais contratar e através de que contacto podem ser enviadas perguntas ou comunicações formais. Compara depois o contrato com a proposta: inclui os mesmos entregáveis, exclusões e momentos de revisão? A expressão gestão completa pode esconder um serviço limitado ou abranger tarefas que não esperavas autorizar. Pede uma lista que distinga aconselhamento, preparação, publicação e comunicação com subscritores. Guarda a versão final do acordo juntamente com os anexos e documentos para os quais remete.",
          ],
        },
        {
          heading: "Combina como o conteúdo é aprovado",
          paragraphs: [
            "Define que decisões ficam contigo e como é registada a aprovação. Isso pode incluir temas, utilização de imagens, ofertas, datas de publicação e tom das mensagens. Pergunta o que acontece quando recusas uma ideia ou retiras uma aprovação antes da execução. Também deve ficar claro quem entrega materiais, quem os revê e como um atraso afeta o calendário. Uma frase geral sobre colaboração não substitui os limites e os passos de decisão de que precisas no dia a dia.",
          ],
        },
        {
          heading: "Separa acessos, direitos e utilização da imagem",
          paragraphs: [
            "Ter acesso a uma conta não é o mesmo que ter direitos sobre conteúdos ou autorização para usar a tua imagem na promoção de uma agência. Pergunta que materiais podem ser utilizados, com que finalidade, onde e durante quanto tempo. Analisa eventuais licenças, exclusividade e restrições que ultrapassem o serviço contratado. Quando a redação sobre titularidade ou reutilização for pouco clara, pede a um profissional que a reveja. Não precisas de entregar ficheiros privados para obter uma explicação destas condições.",
          ],
        },
        {
          heading: "Esclarece pagamentos, alterações e divergências",
          paragraphs: [
            "O acordo deve permitir compreender o cálculo dos honorários, o momento de pagamento e a autorização de despesas adicionais. Confirma como se altera o âmbito e qual é a versão válida se existirem mensagens e anexos diferentes. Pergunta como se regista uma preocupação, que informação documenta uma tarefa e como pode ser pedida uma correção. Lê com atenção cláusulas sobre responsabilidade, confidencialidade e resolução de conflitos. O efeito depende da redação e das circunstâncias, não de uma explicação genérica encontrada na internet.",
          ],
        },
        {
          heading: "Planeia a saída antes de começar",
          paragraphs: [
            "Verifica duração, renovação, aviso e cessação, incluindo obrigações ou custos que possam continuar depois. Define o destino dos acessos, briefings, calendários, ficheiros de origem e informação pessoal. Pergunta quem confirma a retirada de permissões e como são identificadas tarefas pendentes. Se a relação envolver países diferentes ou termos jurídicos que desconheces, procura aconselhamento adequado antes de aceitar. Uma decisão informada inclui compreender tanto o início da colaboração como o processo para a terminar sem ambiguidades práticas.",
          ],
        },
      ],
      checklist: [
        "Identifica a contraparte e guarda contrato, proposta e anexos finais.",
        "Confirma que o âmbito escrito corresponde ao serviço discutido.",
        "Separa aprovações, acessos e direitos de utilização dos conteúdos.",
        "Define alterações de preço, registos e tratamento de dúvidas.",
        "Revê renovação, cessação, retirada de permissões e entrega de ficheiros.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["account-ownership", "fees", "choose-agency"],
    },
    {
      id: "account-ownership",
      title: "Conta de OnlyFans: propriedade e acessos",
      description:
        "Perguntas sobre recuperação de contas, permissões, aprovação, ficheiros e retirada de acessos numa colaboração com uma agência.",
      lead: "Receber apoio não deve deixar-te sem saber quem entra nas tuas contas ou decide em teu nome. Antes de atribuíres qualquer tarefa, identifica os acessos necessários e o controlo que queres manter. Um serviço de planeamento e uma atividade executada diretamente numa conta podem exigir arranjos muito diferentes, que precisam de ser discutidos separadamente.",
      sections: [
        {
          heading: "Mapeia as contas e os meios de recuperação",
          paragraphs: [
            "Faz uma lista das ferramentas envolvidas: plataforma de subscrição, redes públicas, correio eletrónico, armazenamento e documentos de trabalho. Regista quem controla cada conta e os respetivos contactos de recuperação. Evita substituir esses contactos apenas por conveniência sem compreender as consequências. Para discutir um plano de conteúdos não é necessário partilhar palavras-passe ou documentos de identidade. Primeiro define a tarefa; só depois avalia se é realmente necessário algum acesso e que alternativas existem para realizar o trabalho.",
          ],
        },
        {
          heading: "Pede apenas as permissões necessárias",
          paragraphs: [
            "Para cada permissão proposta, pergunta que tarefa permite executar e durante quanto tempo seria usada. Consulta diretamente a documentação atual da plataforma para conhecer os métodos disponíveis, em vez de assumir que todos os serviços funcionam da mesma maneira. Quando existir uma opção adequada de acesso limitado, avalia se resolve a necessidade. Se o processo não for explicado com clareza, adia a autorização. Isto não significa que um determinado método esteja disponível ou seja permitido em todas as plataformas.",
          ],
        },
        {
          heading: "Distingue acesso de autoridade para decidir",
          paragraphs: [
            "Conseguir abrir uma ferramenta não esclarece quem pode publicar, mudar uma oferta ou responder a um subscritor. Regista os momentos de aprovação e os assuntos que exigem a tua intervenção. Se estiver em discussão apoio a comunicações, define tarefas, limites e situações a encaminhar para ti. Planear a experiência dos subscritores não é o mesmo que falar em teu nome. Pergunta como a atividade seria documentada, para que possas perceber o que aconteceu sem depender de recordações ou garantias informais.",
          ],
        },
        {
          heading: "Organiza ficheiros e materiais pessoais",
          paragraphs: [
            "Acorda onde ficam os materiais de origem, as versões em revisão e os ficheiros aprovados, assim como quem lhes pode aceder. Uma pasta partilhada perde utilidade se misturar rascunhos com conteúdos prontos para utilizar. Define nomes e estados de aprovação claros. Discute que materiais não podem ser copiados ou reutilizados e o destino de eventuais cópias quando o trabalho termina. Uma boa estrutura de pastas ajuda a rotina, mas não resolve, por si só, direitos, privacidade ou obrigações contratuais.",
          ],
        },
        {
          heading: "Combina a entrega e verifica a retirada de acessos",
          paragraphs: [
            "Antes de começar, pergunta como seriam devolvidos os ficheiros, identificadas as tarefas pendentes e retiradas as permissões. Mantém um registo de acessos que possa ser revisto sempre que mudam responsabilidades. No fim, confirma as ferramentas e os meios de recuperação, em vez de considerar uma mensagem de despedida como prova de que o acesso terminou. Se suspeitares de atividade indesejada, utiliza os canais atuais de segurança e apoio da plataforma e procura ajuda adequada; não dependas apenas do antigo prestador.",
          ],
        },
      ],
      checklist: [
        "Regista quem controla cada conta e os contactos de recuperação.",
        "Liga cada permissão a uma tarefa concreta e a uma duração.",
        "Define separadamente quem aprova, publica e comunica com subscritores.",
        "Organiza rascunhos, versões aprovadas e registos de acessos.",
        "Acorda a entrega de materiais e verifica a retirada de permissões.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "starting-out",
      title:
        "Começar no OnlyFans: prepara o teu projeto antes de escolher uma agência",
      description:
        "Um ponto de partida para definir oferta, limites, capacidade de produção e necessidades de apoio sem promessas de rendimentos.",
      lead: "Não precisas de contratar um conjunto amplo de serviços para começares a fazer perguntas úteis sobre o teu projeto. Primeiro, percebe o que queres criar, os limites que queres manter e o tempo de que dispões. Depois, será mais fácil avaliar se precisas de apoio e que trabalho concreto faria sentido pedir a uma agência.",
      sections: [
        {
          heading: "Explica a tua oferta com palavras simples",
          paragraphs: [
            "Escreve uma descrição curta dos conteúdos que queres criar e do motivo pelo qual alguém poderia valorizar uma subscrição. Pensa em temas, tom e experiência, sem copiar a identidade de outra pessoa. O perfil público e a oferta devem contar uma história coerente. Trata as primeiras ideias como hipóteses para rever, não como promessas de procura. Uma conversa de planeamento de marca pode ajudar a organizar essas decisões, mas não permite saber antecipadamente quantas pessoas vão subscrever.",
          ],
        },
        {
          heading: "Define os limites antes do calendário",
          paragraphs: [
            "Decide que temas, formatos e interações te deixam confortável e o que não queres disponibilizar. Considera como a exposição pública pode afetar a vida pessoal e que elementos de identificação preferes manter separados. Consulta as condições atuais e as definições de privacidade diretamente na plataforma. Não dependas de um resumo informal feito por terceiros. Se houver uma questão jurídica, fiscal ou de segurança pessoal que exija conhecimentos especializados, procura apoio adequado; um plano de conteúdos não resolve todas essas decisões.",
          ],
        },
        {
          heading: "Planeia uma semana que consigas cumprir",
          paragraphs: [
            "Distribui o tempo entre ideias, preparação, criação, revisão e administração. Inclui tarefas menos visíveis, como organizar ficheiros ou confirmar um briefing. Um calendário pequeno e sustentável pode ser mais útil do que uma agenda ambiciosa que não consegues manter. Prepara alguns temas e define como aprovarás alterações. Distingue as tuas responsabilidades de produção do apoio proposto: um calendário não inclui automaticamente fotografia, edição, publicação ou resposta a mensagens. Essa divisão deve ficar clara antes de reservares tempo ou assumires despesas.",
          ],
        },
        {
          heading: "Lista os custos e os documentos do negócio",
          paragraphs: [
            "Lista as ferramentas que esperas utilizar, os gastos que autorizarias e os registos de que precisas. Mantém o controlo das contas e dos meios de recuperação. Prepara perguntas para um contabilista ou outro profissional sobre as tuas circunstâncias, sem assumir que um contrato de agência substitui esse aconselhamento. Evita comprar serviços com base em rendimentos futuros apresentados como certos. Se te propuserem um pacote, pede que expliquem como cada entregável responde à necessidade que identificaste, em vez de aceitar apenas uma promessa de crescimento.",
          ],
        },
        {
          heading: "Escolhe uma primeira necessidade de apoio",
          paragraphs: [
            "Revê onde ainda tens dúvidas: posicionamento, briefings, experiência dos subscritores ou organização do trabalho. Pede uma explicação delimitada de como o apoio funcionaria, do que receberias e do que continuaria a depender de ti. Compara essas respostas antes de decidir se faz sentido colaborar. Não inventes números de seguidores nem partilhes conteúdos privados para tornar o pedido mais convincente. Um briefing honesto, perguntas concretas e limites realistas já são uma base útil para avaliar a adequação de um serviço.",
          ],
        },
        {
          heading: "Ficha de planeamento: oferta e perfil",
          paragraphs: [
            "Este é um exemplo de planeamento para preencheres antes de publicar, não um processo real da Onlytop Agency nem um trabalho de cliente. Usa uma página para ligar a ideia do projeto ao que alguém encontra no perfil, sem imitar outra criadora.",
            "Escreve uma versão provisória e lê a descrição como se não conhecesses a conta. Deve esclarecer o valor incluído e os limites. Revê a ficha quando mudares de disponibilidade, em vez de prometeres uma frequência que ainda não testaste.",
          ],
          bullets: [
            "Público adulto: que interesses comuns queres servir? Descreve o público sem recolher nomes ou dados pessoais.",
            "Tema e tom: resume a proposta numa frase e escolhe ideias próprias que a tornem reconhecível.",
            "Valor incluído: identifica os formatos da subscrição e distingue qualquer compra adicional, sem promessas vagas de acesso total.",
            "Ritmo possível: reserva tempo para preparação, criação, revisão e descanso; escreve a frequência provisória e a data de reavaliação.",
            "Limites: lista temas, contactos e detalhes pessoais que ficam de fora, incluindo o que o fundo das imagens não deve revelar.",
            "Perfil: propõe um nome, uma apresentação e uma imagem coerentes com o tema; verifica direitos e condições atuais antes de publicar.",
          ],
        },
      ],
      checklist: [
        "Descreve a oferta e os temas com palavras tuas.",
        "Escreve os teus limites e consulta as condições atuais da plataforma.",
        "Reserva tempo para preparação, criação, revisão e administração.",
        "Lista custos autorizados, controlos das contas e dúvidas para profissionais.",
        "Escolhe uma necessidade de apoio e pede entregáveis concretos.",
      ],
      relatedServices: ["strategy", "content"],
      relatedGuides: ["choose-agency", "fees", "account-ownership"],
    },
  ],
  servicePages: [
    {
      id: "strategy",
      title: "Planeamento de marca e estratégia para criadores de OnlyFans",
      description:
        "Clarifica o posicionamento, o perfil e a oferta de subscrição num âmbito de planeamento acordado, sempre com a tua aprovação.",
      lead: "O planeamento de marca e estratégia ajuda a dar uma direção mais clara ao teu negócio. Parte dos conteúdos que queres criar, das pessoas que queres alcançar e dos limites que pretendes manter. O objetivo é uma oferta compreensível e prioridades práticas, não uma promessa de rendimentos ou crescimento.",
      sections: [
        {
          heading: "Torna a oferta mais clara",
          paragraphs: [
            "Revê a ligação entre perfil, tom e oferta de subscrição. Uma conversa de planeamento pode identificar mensagens confusas, prioridades em conflito ou temas que não correspondem ao trabalho que queres fazer. As tuas preferências e exclusões fazem parte do briefing; não devem ser substituídas por uma identidade copiada de outro projeto.",
          ],
        },
        {
          heading: "Define as prioridades da marca",
          paragraphs: [
            "Acorda as perguntas a que o projeto deve responder e o formato das recomendações. Um documento de posicionamento, uma revisão do perfil e uma lista de prioridades tornam o trabalho utilizável. Regista as ideias aceites, as que precisam de revisão e as que recusas. Distingue experiências propostas de compromissos já assumidos com os subscritores.",
          ],
        },
        {
          heading: "Define como o trabalho é revisto",
          paragraphs: [
            "Combina os materiais necessários, os momentos de revisão e o que permite considerar a tarefa concluída. A definição inicial do serviço não exige palavras-passe nem documentos de identidade. Se uma recomendação implicar alterar contas, produzir materiais ou contratar terceiros, decide à parte quem executa, quem aprova e que despesa está autorizada.",
          ],
        },
      ],
      outputs: [
        "Briefing de posicionamento e tom de comunicação",
        "Revisão das mensagens do perfil e da oferta de subscrição",
        "Lista de próximos passos organizada por prioridades",
      ],
      creatorRole: [
        "Explicar objetivos, disponibilidade e limites pessoais",
        "Rever recomendações e aprovar a direção escolhida",
        "Fornecer apenas materiais que tens direito a partilhar",
      ],
      executionBoundary:
        "Este serviço descreve planeamento e revisão. Alterações no perfil, design, produção, publicação, mensagens e publicidade só estão incluídos quando constam expressamente do âmbito escrito. As recomendações não garantem rendimentos nem crescimento da audiência.",
      relatedGuides: ["choose-agency", "starting-out", "fees"],
    },
    {
      id: "content",
      title: "Planeamento de conteúdos para OnlyFans",
      description:
        "Organiza temas, briefings e um calendário de publicação sem assumir que a produção ou a execução nas contas estão incluídas.",
      lead: "Um plano de conteúdos deve facilitar a preparação do trabalho seguinte. Liga os temas escolhidos a briefings concretos, momentos de aprovação e um calendário realista. O ponto de partida é o teu tempo e conforto, não a obrigação de produzir uma quantidade de materiais que não consegues sustentar.",
      sections: [
        {
          heading: "Escolhe temas que façam sentido",
          paragraphs: [
            "Identifica temas e formatos recorrentes que correspondam à tua oferta. Discute a relação entre materiais públicos e conteúdos para subscritores, sem assumir que cada peça deve aparecer nos dois contextos. Os teus limites continuam a fazer parte do briefing. Uma ideia precisa de ser suficientemente clara para a aprovares antes de dedicar tempo à produção.",
          ],
        },
        {
          heading: "Prepara um briefing de conteúdos",
          paragraphs: [
            "O briefing pode descrever finalidade, formato, preparação, materiais e fase de revisão de uma peça. Acorda o nível de detalhe necessário e a forma de tratar alterações. Separa direção criativa de instruções que exijam autorizações, recursos ou apoio de produção que não estejam incluídos no serviço de planeamento contratado.",
          ],
        },
        {
          heading: "Constrói um calendário exequível",
          paragraphs: [
            "Reserva tempo para preparação, criação, comentários e mudanças, não apenas para as datas de publicação. Define o que acontece quando faltam materiais ou uma aprovação chega tarde. Rever o que foi possível executar ajuda a preparar o calendário seguinte; não demonstra que uma determinada frequência vai produzir subscrições ou um resultado financeiro.",
          ],
        },
      ],
      outputs: [
        "Conjunto acordado de temas e formatos de conteúdos",
        "Briefings com preparação e pontos de aprovação",
        "Calendário que relaciona conteúdos públicos e de subscrição",
        "Orientações para legendas e edição, quando acordadas",
      ],
      creatorRole: [
        "Confirmar disponibilidade, recursos e limites de conteúdos",
        "Aprovar briefings e alterações antes de produzir",
        "Criar e fornecer os materiais que ficam a teu cargo",
      ],
      executionBoundary:
        "O planeamento não inclui automaticamente fotografia, filmagem, edição, publicação, agendamento nas contas ou resposta a mensagens. Qualquer execução, acesso, prazo ou custo adicional precisa de ser acordado expressamente antes do início do trabalho.",
      relatedGuides: ["starting-out", "contracts", "choose-agency"],
    },
    {
      id: "community",
      title: "Planeamento da audiência e da experiência dos subscritores",
      description:
        "Planeia descoberta, pontos de contacto e orientações de comunicação, mantendo claras a aprovação e a eventual atividade nas contas.",
      lead: "O planeamento da audiência e da experiência dos subscritores analisa como as pessoas encontram o teu trabalho e o que podem esperar da subscrição. Pode ligar ideias para canais públicos, conteúdos recorrentes e princípios de comunicação. Procura uma experiência mais clara, aprovada por ti, sem prometer crescimento ou retenção.",
      sections: [
        {
          heading: "Planeia o que os novos subscritores vão encontrar",
          paragraphs: [
            "Discute o caminho entre descobrir os teus conteúdos públicos e compreender a oferta de subscrição. Identifica expectativas pouco claras ou informação em falta que o planeamento possa melhorar. Descreve a experiência a partir da tua capacidade real, em vez de acrescentar benefícios ou expectativas de resposta que não consegues assegurar de forma consistente.",
          ],
        },
        {
          heading: "Define princípios de comunicação",
          paragraphs: [
            "Acorda o tom, os limites e os assuntos que exigem a tua decisão. As orientações podem explicar como encaminhar pedidos sensíveis, reclamações ou propostas de oferta. São decisões de planeamento, não uma autorização para alguém falar em teu nome. Se houver execução mais tarde, as tarefas e a autoridade precisam de um acordo específico.",
          ],
        },
        {
          heading: "Combina o que será revisto",
          paragraphs: [
            "Define que informação ajuda a avaliar se a experiência planeada é compreensível e praticável. Separa observações de suposições e evita tratar um período curto de atividade como prova de causalidade. A utilização de informação das contas deve ter finalidade, tarefas e acessos definidos, com aprovação sobre aquilo que será efetivamente analisado.",
          ],
        },
      ],
      outputs: [
        "Mapa dos pontos de descoberta e contacto com subscritores",
        "Ideias para experiências e conteúdos recorrentes",
        "Orientações de tom, limites e encaminhamento de situações",
        "Perguntas e prioridades acordadas para rever a experiência",
      ],
      creatorRole: [
        "Definir as expectativas que te sentes confortável em oferecer",
        "Aprovar limites de comunicação e situações a encaminhar",
        "Confirmar que informação pode ser revista e com que finalidade",
      ],
      executionBoundary:
        "Este âmbito de planeamento não inclui respostas diárias, cobertura de mensagens, atuação em teu nome, promoção paga ou publicação. Qualquer atividade exige tarefas, permissões e supervisão acordadas. Não é garantido um resultado de subscritores ou rendimentos.",
      relatedGuides: ["account-ownership", "contracts", "fees"],
    },
    {
      id: "operations",
      title: "Planeamento de processos e organização do trabalho",
      description:
        "Documenta responsabilidades, aprovações, acessos e entrega de materiais para tornar mais claro o trabalho que acompanha os teus conteúdos.",
      lead: "O planeamento operacional torna visível o trabalho à volta dos conteúdos. Pode esclarecer quem prepara um briefing, quem aprova uma versão, onde ficam os ficheiros e como se trata um atraso. O objetivo é um processo utilizável, adequado ao teu negócio, e não afirmar que todas as tarefas são executadas por terceiros.",
      sections: [
        {
          heading: "Define quem assume cada tarefa",
          paragraphs: [
            "Divide o trabalho proposto em tarefas e identifica a parte responsável, o material necessário e o ponto de aprovação de cada uma. Evita atribuir a todos a mesma responsabilidade vaga. Uma lista prática ajuda a distinguir informação em falta de trabalho incompleto e torna mais simples discutir pedidos de apoio adicional.",
          ],
        },
        {
          heading: "Organiza ficheiros e permissões",
          paragraphs: [
            "Planeia onde ficam os materiais de origem, os rascunhos e as versões aprovadas. Regista que ferramentas são necessárias e a razão de cada acesso pedido. Inclui desde o início os meios de recuperação e a retirada de permissões. O processo deve apoiar o teu controlo, não criar dependência de contas sem documentação clara.",
          ],
        },
        {
          heading: "Combina revisões e entrega final",
          paragraphs: [
            "Define como se acompanha o trabalho, se aprova uma mudança e se regista uma preocupação. Inclui a entrega de ficheiros, tarefas pendentes e registos de acessos se a colaboração terminar. Quando for necessário interpretar honorários, direitos contratuais ou obrigações de privacidade, procura aconselhamento adequado; um documento de processos não substitui esse apoio especializado.",
          ],
        },
      ],
      outputs: [
        "Mapa de tarefas, responsáveis e pontos de aprovação",
        "Estrutura de pastas e estados das versões",
        "Registo de acessos e lista para a entrega final",
        "Ritmo de revisão e processo para pedir alterações",
      ],
      creatorRole: [
        "Identificar ferramentas, compromissos e limitações de trabalho",
        "Manter claras as decisões sobre titularidade e aprovação",
        "Rever o processo e comunicar dificuldades práticas",
      ],
      executionBoundary:
        "Desenhar processos não equivale a administração contínua das contas, publicação, contabilidade, aconselhamento jurídico ou apoio a subscritores. Execução, disponibilidade, acessos e pagamento de tarefas adicionais precisam de um âmbito escrito acordado antes do início.",
      relatedGuides: ["contracts", "account-ownership", "fees"],
    },
  ],
} satisfies AgencyEditorial;
