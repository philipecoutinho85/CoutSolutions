import {
  classifySalesMessage,
  emptyProspectState,
  insideSalesScenarios,
  questionCategoryLabels,
  type QuestionCategory,
  type SalesScenarioId,
} from './inside-sales';

export type GuidedStudyModuleId = 'discovery' | 'listening' | 'qualification' | 'value' | 'objection' | 'nextStep';

export type GuidedStudyOption = {
  id: string;
  text: string;
  correct: boolean;
  explanation: string;
};

export type GuidedStudyModule = {
  id: GuidedStudyModuleId;
  title: string;
  shortTitle: string;
  objective: string;
  principle: string;
  learn: readonly string[];
  identifyPrompt: string;
  identifyOptions: readonly GuidedStudyOption[];
  constructPrompt: string;
  expectedCategories: readonly QuestionCategory[];
  requiresListening?: boolean;
  scenarioId: SalesScenarioId;
  practiceGoal: string;
};

export const guidedStudyModules: readonly GuidedStudyModule[] = [
  {
    id: 'discovery',
    title: 'Investigação diagnóstica',
    shortTitle: 'Discovery',
    objective: 'Sair do sintoma e chegar a causa, impacto e custo de inação antes de prescrever solução.',
    principle: 'Diagnóstico antes da prescrição.',
    learn: [
      'Perguntas genéricas coletam informação; perguntas contextuais produzem diagnóstico.',
      'A primeira resposta do prospect costuma descrever o sintoma. Aprofunde causa e consequência.',
      'Não mude de assunto assim que ouvir uma dor: explore o que acontece, com quem e com qual impacto.',
    ],
    identifyPrompt: 'O prospect diz: “Nosso forecast varia muito de um mês para outro.” Qual intervenção aprofunda melhor o diagnóstico?',
    identifyOptions: [
      { id: 'a', text: 'Qual CRM vocês usam hoje?', correct: false, explanation: 'É contexto cadastral e não aprofunda o problema relatado.' },
      { id: 'b', text: 'Quando essa variação acontece, em qual etapa do funil vocês perdem mais previsibilidade e o que isso provoca no fechamento?', correct: true, explanation: 'Reaproveita a fala do prospect e investiga problema + impacto.' },
      { id: 'c', text: 'Nossa plataforma resolve forecast. Posso mostrar uma demo?', correct: false, explanation: 'É pitch prematuro: prescreve antes de entender causa e impacto.' },
    ],
    constructPrompt: 'Escreva uma pergunta que investigue causa ou impacto depois de ouvir: “os leads chegam sem contexto para os closers”.',
    expectedCategories: ['problem', 'impact'],
    scenarioId: 'concorrente',
    practiceGoal: 'Desbloqueie o problema real e o impacto antes de falar em fornecedor, orçamento ou agenda.',
  },
  {
    id: 'listening',
    title: 'Escuta ativa e aprofundamento',
    shortTitle: 'Escuta',
    objective: 'Mostrar que a resposta do prospect alterou sua próxima pergunta, em vez de apenas esperar sua vez de falar.',
    principle: 'Escutar é incorporar o que foi dito na próxima intervenção.',
    learn: [
      'Parafraseie com precisão antes de aprofundar quando houver risco de interpretação errada.',
      'Use termos que o próprio prospect trouxe para evitar perguntas desconectadas.',
      'Escuta não é concordar com tudo: é demonstrar compreensão antes de explorar.',
    ],
    identifyPrompt: 'O prospect diz: “Tenho medo de contratar algo que o time não use.” Qual resposta demonstra melhor escuta?',
    identifyOptions: [
      { id: 'a', text: 'Entendo. Se captei corretamente, seu risco maior não é a tecnologia em si, mas a adoção pelo time. O que aconteceu em iniciativas anteriores para esse receio existir?', correct: true, explanation: 'Valida a preocupação e usa a resposta para abrir uma investigação de risco.' },
      { id: 'b', text: 'Pode ficar tranquilo, nossa solução é simples.', correct: false, explanation: 'Minimiza a preocupação e troca escuta por garantia genérica.' },
      { id: 'c', text: 'Qual é o orçamento?', correct: false, explanation: 'Muda de assunto sem reconhecer o que o prospect acabou de revelar.' },
    ],
    constructPrompt: 'Responda com uma validação curta e uma pergunta depois de ouvir: “não quero sobrecarregar o time com mais um projeto”.',
    expectedCategories: ['problem', 'risk', 'priority'],
    requiresListening: true,
    scenarioId: 'prioridade',
    practiceGoal: 'Use pelo menos uma validação de escuta antes de aprofundar prioridade, risco ou impacto.',
  },
  {
    id: 'qualification',
    title: 'Governança e decisão',
    shortTitle: 'Qualificação',
    objective: 'Mapear autoridade, processo, orçamento e timing sem transformar a conversa em interrogatório.',
    principle: 'Qualificação é entender como a decisão acontece, não testar se o contato “tem a caneta”.',
    learn: [
      'Reconheça o papel do interlocutor antes de perguntar quem mais participa.',
      'Prefira perguntas de processo a perguntas binárias de poder.',
      'Orçamento e timing fazem mais sentido depois de existir impacto suficiente.',
    ],
    identifyPrompt: 'O prospect diz: “preciso falar com meu sócio”. Qual pergunta preserva a autoridade do contato?',
    identifyOptions: [
      { id: 'a', text: 'Então você não decide?', correct: false, explanation: 'Reduz a relevância do interlocutor e tende a aumentar resistência.' },
      { id: 'b', text: 'Como você lidera essa frente, sua validação é central. Quando vocês avaliam um projeto desse porte, que papel seu sócio costuma assumir na decisão?', correct: true, explanation: 'Reconhece o papel atual e investiga governança com respeito.' },
      { id: 'c', text: 'Quanto ele pode aprovar?', correct: false, explanation: 'Vai direto a poder e orçamento sem mapear o processo.' },
    ],
    constructPrompt: 'Escreva uma pergunta para entender quem participa da decisão sem perguntar “você decide?”.',
    expectedCategories: ['authority', 'decision_process'],
    scenarioId: 'decisor',
    practiceGoal: 'Mapeie autoridade e processo decisório sem elevar a resistência do prospect.',
  },
  {
    id: 'value',
    title: 'Enquadramento de valor',
    shortTitle: 'Valor',
    objective: 'Conectar a conversa a impacto e retorno percebido, evitando catálogo de funcionalidades.',
    principle: 'Valor nasce da dor validada, não da quantidade de features.',
    learn: [
      'Use impacto já reconhecido pelo prospect como referência para falar de valor.',
      'Não declare o benefício antes de entender qual resultado realmente importa.',
      'Quando possível, transforme problema operacional em consequência de negócio.',
    ],
    identifyPrompt: 'O prospect diz que perde propostas por follow-up lento. Qual pergunta constrói melhor percepção de valor?',
    identifyOptions: [
      { id: 'a', text: 'Quer ver todas as automações da nossa plataforma?', correct: false, explanation: 'Desvia para funcionalidades antes de quantificar o que importa.' },
      { id: 'b', text: 'Se vocês reduzissem esse atraso de follow-up, qual mudança teria mais valor: recuperar propostas, reduzir ciclo ou aumentar previsibilidade?', correct: true, explanation: 'Faz o comprador articular o resultado valorizado.' },
      { id: 'c', text: 'Você concorda que automação melhora vendas?', correct: false, explanation: 'Pergunta sugestiva, com resposta previsível e pouco diagnóstico.' },
    ],
    constructPrompt: 'Escreva uma pergunta que conecte um problema comercial já validado a resultado ou retorno.',
    expectedCategories: ['impact', 'value_proposition'],
    scenarioId: 'preco',
    practiceGoal: 'Construa valor antes de defender preço ou apresentar funcionalidades.',
  },
  {
    id: 'objection',
    title: 'Desconstrução de objeções',
    shortTitle: 'Objeções',
    objective: 'Acolher a objeção, separar sintoma de causa e investigar o risco real antes de responder.',
    principle: 'Objeção não é adversário; é informação incompleta.',
    learn: [
      'Evite rebate imediato, desconto automático ou garantias absolutas.',
      'Diferencie preço, risco, esforço de implementação e confiança no retorno.',
      'Uma boa pergunta de objeção reduz ambiguidade antes da argumentação.',
    ],
    identifyPrompt: 'O prospect diz: “está caro”. Qual resposta investiga melhor o bloqueio?',
    identifyOptions: [
      { id: 'a', text: 'Consigo 15% de desconto se fecharmos hoje.', correct: false, explanation: 'Concede valor antes de entender a causa da objeção e adiciona pressão.' },
      { id: 'b', text: 'Faz sentido você comparar o investimento. Quando você diz caro, o que pesa mais hoje: o retorno esperado, o desembolso ou o esforço que sua equipe terá para executar?', correct: true, explanation: 'Acolhe e desmembra a objeção em hipóteses úteis.' },
      { id: 'c', text: 'Somos mais caros porque somos melhores.', correct: false, explanation: 'Resposta defensiva, centrada no vendedor.' },
    ],
    constructPrompt: 'Escreva uma resposta para “já temos fornecedor” que reconheça a objeção e investigue o risco real.',
    expectedCategories: ['objection_handling', 'risk', 'problem'],
    requiresListening: true,
    scenarioId: 'concorrente',
    practiceGoal: 'Descubra a objeção real sem atacar o fornecedor atual nem oferecer desconto.',
  },
  {
    id: 'nextStep',
    title: 'Compromisso e próximo passo',
    shortTitle: 'Próximo passo',
    objective: 'Transformar uma conversa útil em avanço bilateral com objetivo, participantes e critério claro.',
    principle: 'Agenda não é objetivo; validação é objetivo.',
    learn: [
      'Peça avanço apenas depois de existir contexto suficiente para justificá-lo.',
      'Defina o que será validado na próxima interação e quem precisa participar.',
      'Um próximo passo forte cria compromisso dos dois lados, não apenas “te mando uma proposta”.',
    ],
    identifyPrompt: 'Após validar impacto e decisão, qual próximo passo é mais sólido?',
    identifyOptions: [
      { id: 'a', text: 'Te mando uma apresentação e você me avisa.', correct: false, explanation: 'Encerramento passivo, sem data, objetivo ou compromisso.' },
      { id: 'b', text: 'Podemos marcar uma demo?', correct: false, explanation: 'Tem movimento, mas ainda não deixa claro o que precisa ser validado.' },
      { id: 'c', text: 'Faz sentido envolver o diretor comercial por 30 minutos para validar o processo atual e decidir se vale desenhar um piloto? Eu preparo o diagnóstico e você traz os dados de conversão.', correct: true, explanation: 'Define objetivo, participante e compromisso bilateral.' },
    ],
    constructPrompt: 'Escreva um próximo passo bilateral depois de uma conversa em que impacto e processo decisório já foram validados.',
    expectedCategories: ['next_step'],
    scenarioId: 'inbound',
    practiceGoal: 'Chegue ao próximo passo somente depois de criar clareza suficiente de dor, valor e decisão.',
  },
] as const;

export function evaluateGuidedConstruction(module: GuidedStudyModule, text: string) {
  const scenario = insideSalesScenarios.find(item => item.id === module.scenarioId)!;
  const classification = classifySalesMessage(text, 2, emptyProspectState(scenario));
  const categoryMatch = module.expectedCategories.includes(classification.category);
  const listeningMatch = !module.requiresListening || classification.listening;
  const passed = categoryMatch && listeningMatch && classification.qualityScore >= 58;

  let feedback = `A intenção detectada foi ${questionCategoryLabels[classification.category].toLowerCase()}, com qualidade ${classification.qualityTier}.`;
  if (passed) feedback += ' A formulação está pronta para ser testada no role play.';
  else if (!categoryMatch) feedback += ` Para este exercício, tente construir uma intervenção de ${module.expectedCategories.map(item => questionCategoryLabels[item].toLowerCase()).join(' ou ')}.`;
  else if (!listeningMatch) feedback += ' Inclua uma validação breve do que o prospect acabou de dizer antes de aprofundar.';
  else feedback += ' A intenção está correta, mas falta especificidade. Reaproveite o contexto do prospect e evite formulações genéricas.';

  return { passed, classification, feedback };
}
