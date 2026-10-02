const BASE_IMAGE = 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&fm=jpg&q=86&w=1600';

export const insideSalesPillarArticle = {
  slug: 'inside-sales-o-que-e-como-funciona',
  title: 'Inside Sales: o que é, como funciona e como estruturar uma operação de vendas internas',
  metaTitle: 'Inside Sales: o que é, como funciona e como estruturar',
  metaDescription: 'Entenda o que é Inside Sales, como trabalham SDR, BDR e closer, quais métricas acompanhar e como treinar a equipe com role play de vendas.',
  category: 'VENDAS E OPERAÇÃO COMERCIAL',
  dateLabel: '02 OUT, 2026',
  datePublished: '2026-10-02',
  dateModified: '2026-10-02',
  image: BASE_IMAGE,
  imageAlt: 'Equipe comercial reunida em uma mesa com notebooks para planejar uma operação de Inside Sales',
  introduction: 'Inside Sales é um modelo de vendas conduzido remotamente, com telefone, e-mail, videoconferência, mensagens e CRM. O formato reduz deslocamentos, mas não reduz a necessidade de método: uma operação saudável depende de papéis claros, boas perguntas, registro das etapas e treinamento contínuo.',
  directAnswer: 'Inside Sales é a venda realizada de forma remota, sem depender de reuniões presenciais. Para funcionar, a empresa precisa organizar a jornada desde a prospecção e a qualificação até discovery, proposta, negociação e fechamento. SDRs e BDRs criam e qualificam oportunidades; closers conduzem conversas de solução e decisão; o CRM registra contexto, próximos passos e motivos de perda.',
  editorialPerspective: 'Este é um guia operacional, não uma promessa de conversão. O desenho ideal varia conforme ticket, ciclo, complexidade da solução, perfil do comprador e capacidade de atendimento. As recomendações abaixo priorizam clareza de processo, aprendizado com conversas reais e mensuração sem confundir atividade com resultado.',
  sections: [
    {
      title: 'O que é Inside Sales?',
      paragraphs: [
        'Inside Sales é um modelo comercial em que a equipe vende sem precisar visitar o cliente. O contato acontece por telefone, vídeo, e-mail, chat, WhatsApp e outras ferramentas digitais. O vendedor trabalha de dentro da operação, mas isso não significa trabalhar de forma automática ou impessoal.',
        {
          text: 'A diferença mais importante é operacional: a conversa, o contexto, o histórico e o próximo passo precisam ser coordenados à distância. Um bom processo combina comunicação humana, tecnologia e uma rotina de revisão. O Salesforce descreve Inside Sales como a venda remota por canais digitais, definição que ajuda a separar o modelo de uma simples central de ligações.',
          links: [{ label: 'Salesforce', path: 'https://www.salesforce.com/sales/what-is-inside-sales/', external: true }]
        }
      ],
      bullets: [
        'Vendas acontecem por canais remotos e podem ser registradas no CRM.',
        'A equipe consegue atender mais contas sem depender de deslocamentos.',
        'A produtividade deve ser lida junto com qualidade, contexto e avanço de etapa.',
        'O comprador continua esperando escuta, clareza e confiança, não apenas velocidade.'
      ]
    },
    {
      title: 'Inside Sales, telemarketing e vendas externas não são a mesma coisa',
      paragraphs: [
        'Telemarketing costuma ser associado a grande volume de chamadas com roteiro mais padronizado. Inside Sales pode usar ligações, mas geralmente envolve pesquisa, segmentação, descoberta de contexto, demonstração, proposta e acompanhamento consultivo. O canal é parecido; a profundidade da operação pode ser bem diferente.',
        'Vendas externas, ou field sales, dependem de reuniões presenciais e deslocamento. A empresa pode combinar os dois modelos: uma equipe remota qualifica e prepara oportunidades, enquanto uma equipe de campo participa de negociações estratégicas. O critério não é escolher o modelo mais moderno, e sim o que combina com a complexidade e o custo da venda.'
      ],
      bullets: [
        'Telemarketing: foco frequente em volume, alcance e roteiro.',
        'Inside Sales: foco em conversas remotas com contexto, processo e próximos passos.',
        'Field sales: foco em reuniões presenciais e cobertura de contas no território.',
        'Modelo híbrido: cada etapa usa o canal que aumenta clareza sem criar atrito.'
      ]
    },
    {
      title: 'SDR, BDR e closer: quem faz o quê?',
      paragraphs: [
        'Os nomes variam entre empresas, mas a lógica é separar atividades que exigem ritmos e habilidades diferentes. SDR, ou Sales Development Representative, costuma trabalhar leads que chegaram por algum canal e validar se existe aderência, necessidade e intenção. BDR, ou Business Development Representative, costuma prospectar contas e pessoas que ainda não iniciaram uma conversa.',
        'O closer recebe uma oportunidade mais madura e conduz discovery, demonstração, proposta, negociação e fechamento. Em times pequenos, a mesma pessoa pode acumular funções. O importante é explicitar o momento da passagem: quais critérios precisam estar confirmados, que contexto deve ir para o CRM e qual é o próximo compromisso com o prospect.'
      ],
      bullets: [
        'SDR: responder, pesquisar, qualificar e agendar o próximo passo.',
        'BDR: definir contas-alvo, prospectar e abrir conversas relevantes.',
        'Closer: conduzir a oportunidade, construir solução, negociar e fechar.',
        'Liderança: revisar critérios, ouvir conversas e remover gargalos do processo.'
      ]
    },
    {
      title: 'Como funciona a jornada de uma operação de Inside Sales',
      paragraphs: [
        'Uma jornada simples pode começar na prospecção ou na entrada de um lead. Depois, a equipe confirma perfil e problema, agenda uma conversa de discovery, entende impacto e processo decisório, apresenta uma solução coerente e combina a próxima ação. Cada avanço precisa de evidência no CRM, não apenas de uma impressão positiva.',
        {
          text: 'A passagem entre etapas deve ser explícita. Se o negócio ainda está definindo critérios, o conteúdo sobre ',
          links: [{ label: 'qualificação de leads', path: '/insights/como-qualificar-leads' }]
        },
        ' pode ajudar a transformar fit, necessidade, intenção e momento em uma regra de trabalho. Quando a oportunidade avança sem critério, o pipeline fica cheio e a previsão perde credibilidade.'
      ],
      bullets: [
        'Prospecção ou entrada do lead.',
        'Contato inicial e confirmação de contexto.',
        'Qualificação e agendamento de discovery.',
        'Discovery, demonstração ou diagnóstico.',
        'Proposta, negociação e validação de decisão.',
        'Fechamento, perda documentada ou nutrição para outro momento.'
      ]
    },
    {
      title: 'CRM, cadência e handoff: a infraestrutura mínima',
      paragraphs: [
        'O CRM não deve ser apenas um lugar para guardar nomes. Ele precisa responder o que aconteceu, quem é o responsável, qual problema foi relatado, qual etapa está confirmada e qual é a próxima ação com data. Se a informação fica em planilhas pessoais, mensagens soltas ou memória do vendedor, a operação não escala.',
        'Cadência é a sequência planejada de tentativas e conteúdos, com espaço para personalização e encerramento claro. Handoff é a passagem de uma oportunidade de uma função para outra. Os dois processos precisam preservar contexto: motivo do contato, hipótese de problema, interlocutores, objeções e compromisso combinado.'
      ],
      bullets: [
        'Defina campos obrigatórios que realmente mudam a decisão.',
        'Registre próximos passos com data e responsável.',
        'Crie motivos de perda que gerem aprendizado, não apenas categorias genéricas.',
        'Revise a cadência quando a taxa de resposta cair ou o contato parecer insistente.',
        'Faça o handoff com resumo da conversa, não apenas com o link do registro.'
      ]
    },
    {
      title: 'Quais métricas acompanhar em Inside Sales?',
      paragraphs: [
        'Atividade é fácil de contar: ligações, mensagens, reuniões e propostas. Resultado exige mais contexto. A equipe pode fazer muitas atividades e ainda produzir poucas oportunidades boas. Por isso, acompanhe conversões entre etapas, tempo de ciclo, taxa de comparecimento, avanço por origem, motivos de perda e receita por segmento.',
        'Não existe um número universal para definir uma boa operação. O valor da métrica está na comparação com a própria realidade: antes e depois de uma mudança de roteiro, por SDR, por segmento, por canal e por etapa. O painel deve mostrar onde a venda está travando para orientar uma ação de treinamento ou de processo.'
      ],
      bullets: [
        'Taxa de contato e de resposta por canal.',
        'Conversão de lead para reunião e de reunião para oportunidade.',
        'Show rate e tempo entre etapas.',
        'Win rate, ciclo médio e motivos de perda.',
        'Distribuição das oportunidades por origem, segmento e responsável.',
        'Qualidade do CRM e cumprimento do próximo passo combinado.'
      ]
    },
    {
      title: 'Treinamento e role play fazem parte da operação',
      paragraphs: [
        'Uma equipe não aprende Inside Sales apenas lendo um script. Ela precisa praticar decisões: quando perguntar, quando aprofundar, quando reconhecer uma objeção, quando não enviar proposta e como combinar um próximo passo. O treino fica mais útil quando simula situações próximas da rotina e produz feedback específico.',
        {
          text: 'O ',
          links: [{ label: 'simulador de Inside Sales', path: '/ferramentas/simulador-inside-sales' }]
        },
        ' foi criado para esse tipo de prática. Ele apresenta cenários, alternativas de condução e consequências para que SDRs, BDRs e closers observem como confiança, clareza, resistência e prontidão mudam ao longo da conversa. Depois, a liderança pode conectar o aprendizado a ligações e oportunidades reais.'
      ],
      bullets: [
        'Treine um cenário por vez, com objetivo comercial explícito.',
        'Avalie a decisão e a qualidade da investigação, não apenas a frase usada.',
        'Repita o mesmo cenário após o feedback para verificar evolução.',
        'Compare o treino com conversões e motivos de perda no CRM.',
        'Atualize cenários quando objeções reais mudarem.'
      ]
    },
    {
      title: 'Como começar uma operação de Inside Sales sem complicar',
      paragraphs: [
        'Comece pelo processo que já existe. Escolha um segmento, descreva o cliente ideal, liste as etapas atuais e ouça algumas conversas. Em seguida, defina o que precisa ser confirmado para uma oportunidade avançar. Só depois escolha automações, dashboards e novas ferramentas.',
        'Uma operação pequena pode começar com CRM, agenda, cadência simples, critérios de passagem e uma reunião semanal de revisão. O objetivo inicial não é aumentar toda métrica ao mesmo tempo. É criar uma linha de base e descobrir qual mudança melhora a qualidade da próxima conversa.'
      ],
      bullets: [
        'Defina ICP, papéis e critérios de qualificação.',
        'Documente a jornada em poucas etapas compreensíveis.',
        'Crie uma cadência curta e revisável.',
        'Treine uma objeção ou etapa de discovery por semana.',
        'Acompanhe conversões e perdas antes de aumentar volume.',
        'Use o simulador para praticar decisões antes de calls importantes.'
      ]
    }
  ],
  faqs: [
    {
      question: 'O que é Inside Sales?',
      answer: 'Inside Sales é um modelo de vendas realizado remotamente por telefone, vídeo, e-mail, chat, WhatsApp e outros canais digitais. A equipe não depende de visitas presenciais, mas continua precisando de processo, escuta, registro e próximos passos claros.'
    },
    {
      question: 'Qual é a diferença entre Inside Sales e telemarketing?',
      answer: 'Telemarketing costuma enfatizar volume e roteiros de contato. Inside Sales pode usar telefone, mas normalmente envolve pesquisa, qualificação, discovery, proposta e acompanhamento consultivo. A diferença está mais na profundidade do processo do que no canal isolado.'
    },
    {
      question: 'O que fazem SDR, BDR e closer?',
      answer: 'SDR costuma qualificar leads que chegaram por algum canal; BDR costuma prospectar contas e pessoas; closer conduz oportunidades mais maduras até proposta, negociação e fechamento. Em equipes menores, uma pessoa pode acumular essas funções, desde que os critérios de passagem sejam claros.'
    },
    {
      question: 'Quais métricas são importantes em Inside Sales?',
      answer: 'Além de atividades, acompanhe conversões entre etapas, taxa de comparecimento, tempo de ciclo, qualidade das oportunidades, win rate, motivos de perda e receita por origem ou segmento. As métricas devem ajudar a localizar gargalos e orientar mudanças de processo.'
    },
    {
      question: 'Como treinar a equipe de Inside Sales?',
      answer: 'Combine escuta de conversas reais, role play com cenários próximos da rotina, feedback específico, repetição e acompanhamento de métricas do CRM. O treino deve praticar decisões e perguntas, não apenas decorar frases prontas.'
    }
  ],
  references: [
    { label: 'Salesforce — What is Inside Sales & How it Works', url: 'https://www.salesforce.com/sales/what-is-inside-sales/' },
    { label: 'Salesforce — Inside Sales vs. Outside Sales Explained', url: 'https://www.salesforce.com/blog/sales/inside-sales-outside-sales/' },
    { label: 'HubSpot Academy — Inbound Sales Certification', url: 'https://academy.hubspot.com/courses/inbound-sales' },
    { label: 'Google Search Central — conteúdo útil e confiável', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' }
  ],
  relatedLinks: [
    { label: 'Simulador de Inside Sales', path: '/ferramentas/simulador-inside-sales' },
    { label: 'Como treinar SDR com role play de vendas', path: '/insights/como-treinar-sdr-com-role-play' },
    { label: 'Perguntas de discovery em vendas', path: '/insights/perguntas-de-discovery-em-vendas' },
    { label: 'Como qualificar leads', path: '/insights/como-qualificar-leads' },
    { label: 'Calculadora de Funil de Vendas', path: '/ferramentas/calculadora-funil-de-vendas' }
  ],
  keywords: [
    'inside sales',
    'o que é inside sales',
    'como funciona inside sales',
    'vendas internas',
    'operação de inside sales',
    'SDR',
    'BDR',
    'closer',
    'treinamento de vendas',
    'simulador de inside sales'
  ]
};

export const sdrRolePlayArticle = {
  slug: 'como-treinar-sdr-com-role-play',
  title: 'Como treinar SDR com role play de vendas: cenários, feedback e métricas',
  metaTitle: 'Como treinar SDR com role play de vendas | Cout Solutions',
  metaDescription: 'Aprenda a estruturar treinamento de SDR com role play de vendas: cenários, rubrica de avaliação, feedback, objeções e métricas para acompanhar evolução.',
  category: 'VENDAS E OPERAÇÃO COMERCIAL',
  dateLabel: '02 OUT, 2026',
  datePublished: '2026-10-02',
  dateModified: '2026-10-02',
  image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&fm=jpg&q=86&w=1600',
  imageAlt: 'Duas profissionais simulando uma conversa comercial em uma mesa de reunião',
  introduction: 'Treinar SDR com role play é criar um espaço seguro para praticar conversas que terão consequência no funil. O exercício fica mais forte quando usa situações reais, critérios visíveis e feedback que ajuda a melhorar a próxima decisão, sem transformar o treinamento em uma disputa de performance.',
  directAnswer: 'Um bom treinamento de SDR com role play começa por um cenário concreto, define o objetivo da conversa, apresenta uma persona e avalia poucas competências observáveis: preparação, abertura, perguntas, escuta, qualificação, tratamento de objeção e próximo passo. Depois da simulação, o SDR recebe feedback específico, repete o trecho mais difícil e relaciona o aprendizado a métricas reais.',
  editorialPerspective: 'Role play não deve ser teatro nem prova de memorização. O objetivo é ensaiar decisões comerciais em um ambiente com baixo risco, revelar padrões de comportamento e construir repertório. A avaliação abaixo é um ponto de partida; cada empresa deve calibrá-la com seu ciclo, seu ICP e suas conversas reais.',
  sections: [
    {
      title: 'Por que o role play é útil no treinamento de SDR?',
      paragraphs: [
        'Uma apresentação pode explicar o processo, mas não mostra como uma pessoa reage quando o prospect muda de assunto, responde pouco, questiona o preço ou diz que já tem fornecedor. O role play transforma uma regra em uma escolha observável. A liderança consegue ver onde o SDR pergunta cedo demais, fala sem confirmar contexto ou encerra sem combinar uma próxima ação.',
        'O exercício também reduz o custo do erro. É melhor perceber uma falha de qualificação durante um treino do que depois de enviar uma proposta para uma oportunidade sem perfil. Para isso, o ambiente precisa ser respeitoso: o foco é aprender, não constranger quem está praticando.'
      ],
      bullets: [
        'Pratica situações que ainda não acontecem com frequência.',
        'Cria linguagem comum para feedback entre liderança e SDR.',
        'Ajuda a separar intenção positiva de comportamento que gera resistência.',
        'Permite repetir a mesma conversa depois de uma orientação.'
      ]
    },
    {
      title: 'Como montar um cenário de role play que parece real',
      paragraphs: [
        'Um cenário bom não precisa de uma história longa. Ele precisa de contexto suficiente para que a decisão tenha consequência. Defina quem é o prospect, qual é a empresa, qual problema aparece na superfície, o que ainda não foi dito, qual é o objetivo do SDR e qual evento encerra a rodada.',
        'Evite entregar todas as respostas antes de começar. Se o SDR sabe que o prospect possui orçamento, é decisor e quer comprar este mês, a conversa vira um formulário. O aprendizado aparece quando a pessoa precisa investigar sem presumir.'
      ],
      bullets: [
        'Persona e contexto da empresa.',
        'Origem do contato: inbound, prospecção ou indicação.',
        'Problema percebido e informação que está faltando.',
        'Objeção provável ou restrição de momento.',
        'Objetivo da rodada e próximo passo aceitável.',
        'Critério que define avanço, nutrição ou desqualificação.'
      ]
    },
    {
      title: 'Avalie comportamentos observáveis, não carisma',
      paragraphs: [
        'Uma pessoa comunicativa pode parecer excelente e ainda assim não qualificar nada. Outra pode ser mais reservada e conduzir uma conversa muito precisa. A rubrica do role play deve reduzir o peso da impressão geral e observar ações que a operação realmente precisa.',
        'Use uma escala curta, como precisa praticar, consistente e referência. Não transforme a avaliação em uma soma com falsa precisão. O número serve para comparar a evolução do próprio SDR e escolher o próximo exercício.'
      ],
      bullets: [
        'Preparação: chegou sabendo por que aquela conta faz sentido?',
        'Abertura: explicou o motivo do contato e pediu permissão para continuar?',
        'Perguntas: explorou situação, problema, impacto e prioridade?',
        'Escuta: usou a resposta do prospect ou voltou ao roteiro automaticamente?',
        'Qualificação: confirmou fit, momento e processo de decisão?',
        'Próximo passo: combinou ação, responsável e data?'
      ]
    },
    {
      title: 'Como dar feedback depois da simulação',
      paragraphs: [
        'O melhor feedback é específico e próximo da decisão. Em vez de dizer que faltou confiança, mostre o momento em que o SDR respondeu à objeção antes de entender sua causa. Em vez de dizer que a conversa foi longa, indique qual pergunta poderia ter organizado melhor a resposta.',
        'Comece pedindo a autoavaliação: o que a pessoa tentou fazer, onde sentiu dificuldade e qual trecho repetiria? Depois, reconheça uma prática que deve continuar, escolha um ponto prioritário e proponha uma nova tentativa. Poucos ajustes aplicados são melhores que uma lista extensa esquecida no dia seguinte.'
      ],
      bullets: [
        'Descreva o comportamento e o efeito percebido.',
        'Conecte o comentário a uma etapa do processo.',
        'Peça que o SDR formule uma alternativa.',
        'Repita o trecho difícil imediatamente.',
        'Registre o foco de desenvolvimento para a próxima sessão.'
      ]
    },
    {
      title: 'Inclua objeções sem transformar o treino em duelo',
      paragraphs: [
        'Objeção não é um personagem mal-humorado que precisa ser vencido. “Está caro”, “já tenho fornecedor”, “não é prioridade” e “me manda por e-mail” podem esconder falta de contexto, baixa urgência, pouca confiança ou ausência do decisor. O treino deve ensinar o SDR a investigar antes de responder.',
        'O facilitador pode variar a intensidade: primeiro uma objeção direta, depois uma resposta curta, depois uma informação nova que muda o cenário. Assim, o SDR pratica flexibilidade, não apenas uma réplica decorada.'
      ],
      bullets: [
        'Peça ao SDR para nomear o que ouviu antes de argumentar.',
        'Use uma pergunta para descobrir a causa da objeção.',
        'Diferencie falta de prioridade de falta de problema.',
        'Treine quando encerrar com respeito e quando manter uma próxima ação.',
        'Não premie insistência que desconsidera o contexto do prospect.'
      ]
    },
    {
      title: 'Repita, conecte ao CRM e acompanhe evolução',
      paragraphs: [
        'Uma única simulação mostra um recorte. A evolução aparece quando o mesmo SDR repete competências em cenários diferentes e leva o aprendizado para conversas reais. Depois de cada sessão, registre o foco de desenvolvimento e revise exemplos do CRM que tenham relação com o tema.',
        'As métricas ajudam a verificar se o treino está mudando o processo, sem atribuir cada variação a uma única causa. Observe qualidade das reuniões, comparecimento, passagem de etapa, motivos de perda e comentários dos closers. O role play é uma hipótese de melhoria que precisa ser confrontada com a operação.'
      ],
      bullets: [
        'Defina uma competência principal por sessão.',
        'Repita o cenário após o feedback.',
        'Compare a qualidade das reuniões antes e depois do ciclo.',
        'Use motivos de perda para criar os próximos cenários.',
        'Revise a rubrica quando ela não explicar a diferença entre conversas.'
      ]
    },
    {
      title: 'Use um simulador para aumentar a frequência da prática',
      paragraphs: [
        'Nem toda empresa consegue reservar uma hora com um gestor para cada conversa. Um simulador ajuda a criar microtreinos independentes, com decisões curtas e feedback imediato. O gestor continua essencial para calibrar o processo, mas a equipe chega à sessão ao vivo com mais repertório.',
        {
          text: 'No ',
          links: [{ label: 'simulador de Inside Sales da Cout Solutions', path: '/ferramentas/simulador-inside-sales' }]
        },
        ' o SDR escolhe como conduzir momentos de uma conversa e observa efeitos em confiança, clareza, resistência e prontidão. A ferramenta não substitui o CRM ou a escuta de calls; ela acelera a repetição de decisões que precisam ficar mais naturais.'
      ],
      bullets: [
        'Use o simulador antes de uma rodada de role play ao vivo.',
        'Escolha cenários relacionados a objeções recentes.',
        'Peça que o SDR explique por que escolheu uma abordagem.',
        'Conecte o diagnóstico a uma conversa real para revisão.',
        'Atualize o treino conforme o processo comercial amadurece.'
      ]
    },
    {
      title: 'Um roteiro de 30 minutos para treinar SDR',
      paragraphs: [
        'A rotina pode ser curta e consistente. Comece explicando o objetivo e o contexto, faça a primeira rodada sem interromper, peça autoavaliação, dê um feedback prioritário e repita o trecho. Termine registrando o compromisso que será observado em uma conversa real.',
        'Com o tempo, uma sessão semanal por competência cria um histórico de desenvolvimento mais útil do que um treinamento anual. O importante é que o exercício esteja conectado ao processo, ao público e às métricas que a equipe acompanha.'
      ],
      bullets: [
        '5 minutos: contexto, objetivo e critério de avanço.',
        '8 minutos: primeira simulação sem interrupções.',
        '5 minutos: autoavaliação e feedback objetivo.',
        '8 minutos: repetição do trecho mais difícil.',
        '4 minutos: registro do foco e da métrica a observar.'
      ]
    }
  ],
  faqs: [
    {
      question: 'O que é role play de vendas?',
      answer: 'É uma simulação de conversa comercial em que uma pessoa pratica como SDR, vendedor ou closer e outra representa o prospect. O objetivo é ensaiar decisões, perguntas e respostas antes de situações reais, com espaço para feedback e repetição.'
    },
    {
      question: 'Como fazer um role play de vendas para SDR?',
      answer: 'Defina uma persona, contexto, problema, objetivo da conversa e critério de avanço. Faça a primeira rodada sem interromper, avalie comportamentos observáveis, dê um feedback prioritário e repita o trecho mais difícil. Depois, conecte o aprendizado a métricas e conversas reais.'
    },
    {
      question: 'O que avaliar no treinamento de SDR?',
      answer: 'Avalie preparação, abertura, clareza do motivo do contato, qualidade das perguntas, escuta, confirmação de fit, tratamento de objeções e definição do próximo passo. A rubrica deve refletir o processo comercial da empresa, não uma ideia genérica de carisma.'
    },
    {
      question: 'Como treinar SDR para lidar com objeções?',
      answer: 'Use objeções reais e ensine o SDR a investigar a causa antes de responder. “Está caro”, “já tenho fornecedor” e “não é prioridade” podem significar coisas diferentes. O treino deve praticar reconhecimento, pergunta de aprofundamento e próximo passo adequado.'
    },
    {
      question: 'Um simulador substitui o treinamento com gestor?',
      answer: 'Não. O simulador aumenta a frequência de prática e oferece feedback imediato, mas a liderança ainda precisa calibrar cenários, ouvir conversas reais e relacionar o treino ao CRM. As duas formas de prática se complementam.'
    }
  ],
  references: [
    { label: 'Salesforce — What is Inside Sales & How it Works', url: 'https://www.salesforce.com/sales/what-is-inside-sales/' },
    { label: 'HubSpot Academy — Inbound Sales Certification', url: 'https://academy.hubspot.com/courses/inbound-sales' },
    { label: 'Google Search Central — conteúdo útil e confiável', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' }
  ],
  relatedLinks: [
    { label: 'Simulador de Inside Sales', path: '/ferramentas/simulador-inside-sales' },
    { label: 'Inside Sales: o que é e como funciona', path: '/insights/inside-sales-o-que-e-como-funciona' },
    { label: 'Perguntas de discovery em vendas', path: '/insights/perguntas-de-discovery-em-vendas' },
    { label: 'Como qualificar leads', path: '/insights/como-qualificar-leads' }
  ],
  keywords: [
    'treinamento de SDR',
    'como treinar SDR',
    'role play de vendas',
    'simulação de vendas',
    'treinamento de Inside Sales',
    'objeções de vendas',
    'feedback para SDR',
    'simulador de vendas'
  ]
};

export const discoveryQuestionsArticle = {
  slug: 'perguntas-de-discovery-em-vendas',
  title: 'Perguntas de discovery em vendas: roteiro para qualificar oportunidades',
  metaTitle: 'Perguntas de discovery em vendas: roteiro prático | Cout Solutions',
  metaDescription: 'Veja perguntas de discovery em vendas para entender situação, problema, impacto, prioridade e decisão sem transformar a conversa em interrogatório.',
  category: 'VENDAS E OPERAÇÃO COMERCIAL',
  dateLabel: '02 OUT, 2026',
  datePublished: '2026-10-02',
  dateModified: '2026-10-02',
  image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&fm=jpg&q=86&w=1600',
  imageAlt: 'Equipe comercial conversando em uma reunião para entender necessidades e próximos passos de uma oportunidade',
  introduction: 'Discovery é a conversa em que vendas transforma interesse em contexto. As melhores perguntas não servem para preencher um formulário: ajudam o prospect a explicar o que acontece hoje, o que está travando o resultado, por que isso importa agora e como uma decisão seria tomada.',
  directAnswer: 'Perguntas de discovery devem seguir uma lógica de investigação: situação atual, problema, impacto, prioridade, solução tentada, processo de decisão e próximo passo. Comece com perguntas abertas, escute sem interromper, aprofunde pontos relevantes e confirme o que entendeu. Só apresente proposta quando houver contexto suficiente para conectá-la a uma necessidade real.',
  editorialPerspective: 'Não existe um roteiro universal de discovery. Uma conversa com uma pequena empresa, uma compra técnica e uma negociação com múltiplos decisores exigem profundidades diferentes. O roteiro abaixo organiza hipóteses para o vendedor investigar; ele não deve ser lido como uma lista obrigatória para ser disparada na mesma ordem.',
  sections: [
    {
      title: 'O que é discovery em vendas?',
      paragraphs: [
        'Discovery é a etapa de entendimento de uma oportunidade. O vendedor busca descobrir como o prospect trabalha hoje, qual dificuldade está enfrentando, quais efeitos essa dificuldade produz e que condições precisam existir para uma mudança acontecer. O resultado não é apenas uma lista de necessidades: é uma visão compartilhada do problema e do próximo passo.',
        'Uma discovery bem feita também pode concluir que a solução não é adequada ou que o momento ainda não chegou. Isso protege o prospect de uma recomendação precipitada e protege a equipe de vendas de investir tempo em oportunidades sem aderência.'
      ],
      bullets: [
        'Contextualiza a situação atual.',
        'Diferencia sintoma de problema relevante.',
        'Explora impacto e prioridade.',
        'Revela quem participa da decisão.',
        'Define o próximo passo com base em evidências.'
      ]
    },
    {
      title: 'Comece por perguntas abertas de contexto',
      paragraphs: [
        'Perguntas abertas convidam o prospect a explicar a própria realidade. Elas são úteis no início porque evitam que o vendedor encaixe a conversa em uma hipótese antes de conhecer o cenário. Depois de ouvir, perguntas fechadas podem confirmar detalhes.',
        'O objetivo não é fazer perguntas longas ou sofisticadas. É escolher uma pergunta que avance o entendimento e usar a resposta para decidir o que investigar em seguida.'
      ],
      bullets: [
        'Como vocês fazem esse processo hoje?',
        'O que motivou a busca por uma solução neste momento?',
        'Quem participa dessa operação no dia a dia?',
        'O que costuma acontecer depois que esse problema aparece?',
        'O que já foi tentado e com qual resultado?'
      ]
    },
    {
      title: 'Investigue problema, impacto e prioridade',
      paragraphs: [
        'Dizer que existe um problema não explica sua relevância. O vendedor precisa entender o que o problema impede, quanto esforço gera, que risco cria e por que merece atenção agora. A profundidade deve ser proporcional à complexidade da oportunidade; não é necessário transformar toda conversa em uma auditoria.',
        'Perguntas de impacto não precisam pressionar o prospect a inventar um número. É possível explorar efeitos operacionais, atrasos, retrabalho, perda de visibilidade, risco de decisão e custo de manter o processo como está.'
      ],
      bullets: [
        'Qual parte do processo fica mais difícil por causa disso?',
        'Quem é afetado quando o problema acontece?',
        'O que deixa de ser feito ou decidido a tempo?',
        'O que mudaria se esse ponto fosse resolvido?',
        'Por que vale tratar disso agora e não em outro trimestre?'
      ]
    },
    {
      title: 'Entenda solução, critérios e processo de decisão',
      paragraphs: [
        'Mesmo quando o problema é claro, a compra pode depender de critérios técnicos, orçamento, segurança, integração, aprovação jurídica ou consenso entre áreas. Descobrir esses elementos cedo evita uma proposta que parece boa para uma pessoa, mas não consegue avançar internamente.',
        {
          text: 'Frameworks de qualificação, como BANT, podem ajudar a lembrar orçamento, autoridade, necessidade e prazo. Eles devem orientar a investigação, não virar um interrogatório. A própria ',
          links: [{ label: 'qualificação de leads', path: '/insights/como-qualificar-leads' }]
        },
        ' precisa refletir o processo de decisão real da empresa.'
      ],
      bullets: [
        'O que precisa ser verdade para uma solução ser aprovada?',
        'Quais critérios serão usados para comparar alternativas?',
        'Quem precisa participar da avaliação ou aprovação?',
        'Existe uma janela de decisão ou evento que influencia o prazo?',
        'Que tipo de evidência reduziria o risco da escolha?'
      ]
    },
    {
      title: 'Ouça ativamente e devolva um resumo',
      paragraphs: [
        'Discovery não é uma competição para ver quem fala mais. A escuta ativa aparece quando o vendedor retoma palavras do prospect, confirma interpretações e percebe contradições sem corrigi-las de imediato. Um resumo curto no meio ou no fim da conversa mostra se os dois lados estão tratando do mesmo problema.',
        'Também vale respeitar o silêncio. O prospect pode precisar de alguns segundos para organizar uma resposta. Preencher toda pausa com explicação do produto reduz a chance de descobrir o que realmente está por trás da primeira resposta.'
      ],
      bullets: [
        'Faça uma pergunta por vez.',
        'Não interrompa para apresentar a solução.',
        'Confirme: “Entendi que o ponto principal é…”.',
        'Separe fato, hipótese e opinião.',
        'Peça correção quando o resumo não estiver preciso.'
      ]
    },
    {
      title: 'Saiba quando a discovery está incompleta',
      paragraphs: [
        'Uma conversa pode ser agradável e ainda assim não produzir contexto suficiente. Se o vendedor não consegue explicar qual problema existe, quem é afetado, por que é relevante e qual ação foi combinada, a oportunidade provavelmente não está pronta para proposta.',
        'Sinais de discovery incompleta incluem enviar apresentação genérica para qualquer contato, registrar no CRM apenas “interessado” e marcar reunião sem objetivo. Antes de avançar, vale voltar a uma pergunta de situação ou combinar uma conversa com outra pessoa envolvida na decisão.'
      ],
      bullets: [
        'O problema foi descrito apenas como uma vontade vaga.',
        'Não está claro quem decide ou influencia.',
        'O prazo foi presumido, não confirmado.',
        'A solução foi demonstrada antes de entender critérios.',
        'O próximo passo depende de um “vamos falando”.'
      ]
    },
    {
      title: 'Transforme perguntas em um roteiro flexível',
      paragraphs: [
        'O roteiro deve funcionar como mapa, não como teleprompter. Organize perguntas por blocos e escolha apenas as que ajudam a resolver a dúvida atual. Em uma oportunidade madura, poucas perguntas de confirmação podem bastar; em uma conversa inicial, será necessário construir mais contexto.',
        {
          text: 'Para treinar a escolha da próxima pergunta, use o ',
          links: [{ label: 'simulador de Inside Sales', path: '/ferramentas/simulador-inside-sales' }]
        },
        ' e observe como uma abordagem mais apressada pode aumentar resistência. Depois, leve as perguntas que funcionaram para o CRM e para os role plays da equipe.'
      ],
      bullets: [
        'Bloco 1: situação e processo atual.',
        'Bloco 2: problema, impacto e prioridade.',
        'Bloco 3: solução tentada e critérios de decisão.',
        'Bloco 4: envolvidos, prazo e próximo passo.',
        'Bloco 5: resumo e confirmação de entendimento.'
      ]
    },
    {
      title: 'Um exemplo de sequência para a primeira conversa',
      paragraphs: [
        'Imagine que uma empresa procure ajuda porque recebe contatos, mas não sabe quais canais geram oportunidades. O vendedor poderia começar entendendo como os contatos chegam, como são registrados e em que momento a equipe perde visibilidade.',
        'Depois, deve investigar impacto e prioridade: o problema atrasa atendimento, dificulta investimento ou impede a gestão de comparar canais? A conversa termina com uma síntese, a confirmação de quem precisa participar e uma próxima ação que produza informação útil.'
      ],
      bullets: [
        '“Como os novos contatos chegam hoje?”',
        '“Onde essa informação é registrada?”',
        '“Em que momento vocês percebem que um contato merece prioridade?”',
        '“O que fica mais difícil de decidir sem essa visibilidade?”',
        '“Quem precisa participar da definição do próximo passo?”'
      ]
    }
  ],
  faqs: [
    {
      question: 'O que é discovery em vendas?',
      answer: 'Discovery é a conversa de investigação em que vendas entende situação atual, problema, impacto, prioridade, critérios e processo de decisão do prospect. Ela ajuda a definir se existe uma oportunidade real e qual deve ser o próximo passo.'
    },
    {
      question: 'Quais perguntas fazer em uma discovery?',
      answer: 'Comece por perguntas abertas sobre processo atual e motivo da busca. Depois, aprofunde problema, impacto, prioridade, solução tentada, critérios, envolvidos, prazo e próximo passo. A sequência deve ser adaptada à resposta do prospect.'
    },
    {
      question: 'Discovery é a mesma coisa que qualificação?',
      answer: 'São etapas relacionadas, mas não idênticas. Discovery busca entender a realidade e o problema; qualificação usa esse contexto para avaliar aderência, intenção, momento e condições de avanço. Uma boa discovery fornece evidências para a qualificação.'
    },
    {
      question: 'Como evitar que a discovery vire interrogatório?',
      answer: 'Faça uma pergunta por vez, escute a resposta, retome pontos relevantes e explique por que uma informação ajuda a conversa. Não tente preencher todos os campos do CRM na mesma ordem; escolha as perguntas que resolvem a dúvida atual.'
    },
    {
      question: 'Quando apresentar a solução em uma discovery?',
      answer: 'Apresente quando houver contexto suficiente para conectar a solução a um problema e a critérios reais do prospect. Uma breve hipótese pode ser validada antes, mas uma demonstração completa ou proposta sem contexto tende a ser genérica.'
    }
  ],
  references: [
    { label: 'HubSpot Academy — Inbound Sales Certification', url: 'https://academy.hubspot.com/courses/inbound-sales' },
    { label: 'Salesforce — BANT e qualificação comercial', url: 'https://www.salesforce.com/blog/what-is-bant-lead-generation/' },
    { label: 'Salesforce — qualificação de leads', url: 'https://www.salesforce.com/blog/sales/lead-qualification/' },
    { label: 'Google Search Central — conteúdo útil e confiável', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' }
  ],
  relatedLinks: [
    { label: 'Simulador de Inside Sales', path: '/ferramentas/simulador-inside-sales' },
    { label: 'Inside Sales: o que é e como funciona', path: '/insights/inside-sales-o-que-e-como-funciona' },
    { label: 'Como treinar SDR com role play', path: '/insights/como-treinar-sdr-com-role-play' },
    { label: 'Como qualificar leads', path: '/insights/como-qualificar-leads' },
    { label: 'Calculadora de Funil de Vendas', path: '/ferramentas/calculadora-funil-de-vendas' }
  ],
  keywords: [
    'perguntas de discovery',
    'discovery em vendas',
    'roteiro de discovery',
    'perguntas para qualificar oportunidades',
    'qualificação de oportunidades',
    'perguntas de vendas consultivas',
    'treinamento de Inside Sales',
    'simulador de vendas'
  ]
};

export const insideSalesArticles = [
  insideSalesPillarArticle,
  sdrRolePlayArticle,
  discoveryQuestionsArticle
];
