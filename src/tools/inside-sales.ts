export type SalesScenarioId =
  | 'concorrente'
  | 'preco'
  | 'prioridade'
  | 'inbound'
  | 'orcamento'
  | 'email'
  | 'decisor'
  | 'executivo';

export type SalesDifficulty = 'normal' | 'desafiador' | 'executivo';
export type SalesCoachMode = 'guiado' | 'cego';
export type SalesDimension = 'discovery' | 'listening' | 'qualification' | 'value' | 'objection' | 'nextStep';
export type QuestionCategory =
  | 'context'
  | 'problem'
  | 'impact'
  | 'urgency'
  | 'priority'
  | 'authority'
  | 'decision_process'
  | 'budget'
  | 'timing'
  | 'risk'
  | 'objection_handling'
  | 'value_proposition'
  | 'next_step';
export type QualityTier = 'ruim' | 'mediano' | 'bom' | 'excelente';

export type SalesScores = Record<SalesDimension, number>;

export type ProspectState = {
  trust: number;
  openness: number;
  resistance: number;
  urgency: number;
  painClarity: number;
  valuePerception: number;
  nextStepReadiness: number;
};

export type ProspectStateKey = keyof ProspectState;
export type DisclosureKey = 'realProblem' | 'concreteImpact' | 'actualAuthority' | 'realBudget' | 'criticalEvent' | 'decisionFlow' | 'realObjection';

export type SalesScenario = {
  id: SalesScenarioId;
  title: string;
  stage: string;
  persona: string;
  company: string;
  objective: string;
  opening: string;
  facts: readonly string[];
  qualification: string;
  objection: string;
  success: string;
  resistance: string;
  initialState: ProspectState;
  disclosures: Record<DisclosureKey, string>;
  evasive?: Partial<Record<DisclosureKey, string>>;
};

export type MessageClassification = {
  category: QuestionCategory;
  qualityTier: QualityTier;
  qualityScore: number;
  questionCount: number;
  wordCount: number;
  openQuestion: boolean;
  listening: boolean;
  contextual: boolean;
  leading: boolean;
  pitch: boolean;
  pressure: boolean;
  tooLong: boolean;
  signals: string[];
};

export type SalesTurnAnalysis = MessageClassification & {
  deltas: SalesScores;
  stateDelta: Partial<ProspectState>;
  nextState: ProspectState;
  feedback: string;
  prospectReply: string;
  critical: string | null;
  advanced: boolean;
  unlockedInfoKey: DisclosureKey | null;
  blocked: boolean;
};

export const salesDimensionLabels: Record<SalesDimension, string> = {
  discovery: 'Discovery',
  listening: 'Escuta',
  qualification: 'Qualificação',
  value: 'Valor',
  objection: 'Objeções',
  nextStep: 'Próximo passo',
};

export const questionCategoryLabels: Record<QuestionCategory, string> = {
  context: 'Contexto',
  problem: 'Problema',
  impact: 'Impacto',
  urgency: 'Urgência',
  priority: 'Prioridade',
  authority: 'Autoridade',
  decision_process: 'Processo decisório',
  budget: 'Orçamento',
  timing: 'Timing',
  risk: 'Risco',
  objection_handling: 'Objeção',
  value_proposition: 'Valor',
  next_step: 'Próximo passo',
};

export const prospectStateLabels: Record<ProspectStateKey, string> = {
  trust: 'Confiança',
  openness: 'Abertura',
  resistance: 'Resistência',
  urgency: 'Urgência',
  painClarity: 'Clareza da dor',
  valuePerception: 'Percepção de valor',
  nextStepReadiness: 'Prontidão para avançar',
};

export const emptySalesScores = (): SalesScores => ({
  discovery: 0,
  listening: 0,
  qualification: 0,
  value: 0,
  objection: 0,
  nextStep: 0,
});

const state = (
  trust: number,
  openness: number,
  resistance: number,
  urgency: number,
  painClarity: number,
  valuePerception: number,
  nextStepReadiness: number,
): ProspectState => ({ trust, openness, resistance, urgency, painClarity, valuePerception, nextStepReadiness });

export const insideSalesScenarios: readonly SalesScenario[] = [
  {
    id: 'concorrente',
    title: 'Já temos fornecedor',
    stage: 'SDR / discovery',
    persona: 'Marina · Diretora Comercial',
    company: 'Serviços B2B · 12 vendedores',
    objective: 'Conquistar abertura para um diagnóstico sem atacar o fornecedor atual.',
    opening: 'Vou ser bem direta: já trabalhamos com outra empresa e não estamos pensando em trocar agora.',
    facts: [
      'A previsão comercial varia bastante de um mês para o outro, mesmo com volume parecido de leads.',
      'Os closers reclamam que muitos leads chegam sem contexto e prioridade claros.',
      'A diretoria quer previsibilidade, mas não quer trocar fornecedor apenas por promessa.',
    ],
    qualification: 'A decisão passa por mim e pelo CEO. Normalmente revemos fornecedores no fechamento de cada trimestre.',
    objection: 'Minha maior preocupação é mexer no que já funciona e criar uma transição pior do que o problema atual.',
    success: 'Se a conversa for para mapear perdas antes de falar em troca, faz sentido. Posso separar 30 minutos na próxima semana.',
    resistance: 'Ainda não vejo motivo suficiente para colocar mais uma conversa na agenda. O que exatamente você quer entender antes de sugerir qualquer mudança?',
    initialState: state(30, 25, 55, 35, 20, 15, 8),
    disclosures: {
      realProblem: 'O maior problema é a passagem de bastão: marketing gera volume, mas vendas recebe leads sem contexto e perde tempo requalificando tudo.',
      concreteImpact: 'Nos meses ruins, essa falta de contexto derruba nossa conversão de oportunidade para proposta em cerca de 20%.',
      actualAuthority: 'Eu lidero a avaliação, mas o CEO participa da decisão final quando há troca de fornecedor.',
      realBudget: 'Existe verba para melhoria comercial, mas ela precisa competir com outras iniciativas do trimestre.',
      criticalEvent: 'O planejamento do próximo trimestre fecha em três semanas; depois disso, qualquer troca fica para o ciclo seguinte.',
      decisionFlow: 'Primeiro eu valido o diagnóstico, depois envolvo o CEO e, se houver aderência, compras revisa contrato e transição.',
      realObjection: 'Meu medo real não é o fornecedor atual ser perfeito; é trocar e ficar algumas semanas com a operação comercial instável.',
    },
  },
  {
    id: 'preco',
    title: 'Está caro',
    stage: 'Closer / objeção',
    persona: 'Rafael · Sócio-diretor',
    company: 'Empresa de serviços · ticket consultivo',
    objective: 'Entender o que existe por trás da objeção de preço antes de negociar desconto.',
    opening: 'Gostei da proposta, mas para ser sincero achei caro. Tenho opções custando bem menos.',
    facts: [
      'O problema principal não é gerar leads; é transformar oportunidades em vendas com consistência.',
      'Nos últimos meses houve perda de propostas porque o acompanhamento comercial demorou.',
      'Ele compara preço, mas teme contratar algo que exija muita gestão interna.',
    ],
    qualification: 'Eu consigo aprovar, mas acima da faixa planejada preciso justificar o retorno para meu sócio.',
    objection: 'Não é só o valor absoluto. Preciso enxergar por que pagar mais reduziria risco ou aumentaria resultado.',
    success: 'Se você estruturar a comparação por impacto e risco, eu topo revisar os números com meu sócio antes de decidir.',
    resistance: 'Se a resposta for só defender preço, eu provavelmente vou escolher a opção mais barata. O que muda na prática?',
    initialState: state(42, 38, 48, 45, 42, 28, 18),
    disclosures: {
      realProblem: 'O gargalo está no follow-up: oportunidades boas esfriam porque o time demora para retomar propostas abertas.',
      concreteImpact: 'No último trimestre perdemos pelo menos seis propostas que somavam perto de R$ 180 mil em receita potencial.',
      actualAuthority: 'Eu negocio diretamente, mas meu sócio precisa concordar quando o investimento passa da faixa que reservamos.',
      realBudget: 'A faixa original era menor, mas existe flexibilidade se eu conseguir demonstrar retorno e redução de risco.',
      criticalEvent: 'Queremos decidir antes do início do próximo mês, quando começa nossa campanha comercial mais forte.',
      decisionFlow: 'Eu comparo impacto e esforço, levo um resumo para meu sócio e decidimos juntos sem comitê formal.',
      realObjection: 'O receio real é pagar mais e ainda precisar colocar uma pessoa interna para administrar a solução no dia a dia.',
    },
  },
  {
    id: 'prioridade',
    title: 'Não é prioridade agora',
    stage: 'SDR / qualificação',
    persona: 'Fernanda · Head de Marketing',
    company: 'B2B com marketing e vendas separados',
    objective: 'Descobrir impacto, urgência e processo decisório sem forçar uma agenda artificial.',
    opening: 'O tema é interessante, mas não é prioridade agora. Estamos com outras entregas mais urgentes.',
    facts: [
      'Marketing e vendas usam definições diferentes para lead qualificado e isso gera retrabalho.',
      'A equipe reconhece o problema, mas ele nunca ganhou dono formal.',
      'A empresa entra em planejamento do próximo trimestre em poucas semanas.',
    ],
    qualification: 'O orçamento do próximo trimestre ainda está aberto. Levo iniciativas novas para o diretor quando existe impacto claro e um responsável interno.',
    objection: 'Meu receio é abrir mais um projeto sem capacidade do time para executar. Prioridade, para mim, também é capacidade.',
    success: 'Se você me ajudar a dimensionar impacto e esforço antes do planejamento, eu consigo levar isso para a próxima rodada.',
    resistance: 'Eu ainda colocaria isso na fila. O que mudaria se deixássemos esse problema como está por mais um trimestre?',
    initialState: state(38, 32, 42, 20, 28, 18, 8),
    disclosures: {
      realProblem: 'Marketing e vendas discordam sobre o que é lead qualificado e quase toda reunião de pipeline vira discussão de qualidade.',
      concreteImpact: 'O retrabalho consome cerca de oito horas por semana entre coordenação de marketing e liderança comercial.',
      actualAuthority: 'Eu posso patrocinar o projeto, mas o diretor comercial precisa assumir o processo junto comigo.',
      realBudget: 'O orçamento do próximo trimestre ainda não foi fechado e existe uma reserva para iniciativas de eficiência.',
      criticalEvent: 'O planejamento trimestral acontece em duas semanas; se não entrar agora, provavelmente só volta à pauta daqui a três meses.',
      decisionFlow: 'Eu monto o caso de impacto, alinho com o diretor comercial e levamos juntos para aprovação da diretoria.',
      realObjection: 'O maior bloqueio não é acreditar no problema; é o medo de começar mais um projeto sem dono e sobrecarregar as equipes.',
    },
  },
  {
    id: 'inbound',
    title: 'Lead inbound interessado',
    stage: 'SDR / qualificação',
    persona: 'Carlos · Gestor de Operações',
    company: 'SaaS B2B em crescimento',
    objective: 'Fazer discovery suficiente para qualificar o lead e definir um próximo passo relevante.',
    opening: 'Preenchi o formulário porque estamos avaliando melhorar nosso processo comercial. Queria entender como vocês trabalham.',
    facts: [
      'O time cresceu rápido e cada vendedor conduz a qualificação de um jeito diferente.',
      'Há CRM, mas muitos campos ficam vazios e o forecast depende de interpretação manual.',
      'A liderança quer um processo que ajude o time sem criar burocracia desnecessária.',
    ],
    qualification: 'Eu lidero a operação e participo da decisão com o diretor comercial. Queremos testar mudanças ainda neste trimestre.',
    objection: 'Meu receio é contratar uma solução boa no desenho e o time não adotar no dia a dia.',
    success: 'Faz sentido avançar para uma conversa com o diretor comercial e olhar o processo atual antes de discutir solução.',
    resistance: 'Ainda está genérico para mim. Antes de marcar outra reunião, preciso sentir que você entendeu onde nosso processo realmente quebra.',
    initialState: state(55, 58, 22, 48, 35, 30, 24),
    disclosures: {
      realProblem: 'Cada vendedor qualifica de um jeito e o CRM não tem informação suficiente para explicar por que uma oportunidade avança ou trava.',
      concreteImpact: 'O forecast erra com frequência e já tivemos dois meses em que a diferença entre previsto e realizado passou de 30%.',
      actualAuthority: 'Eu lidero a operação, mas o diretor comercial é o sponsor executivo e participa da escolha final.',
      realBudget: 'Temos verba reservada para melhoria da operação comercial neste trimestre.',
      criticalEvent: 'Queremos testar um novo processo antes da próxima contratação de vendedores, prevista para daqui a seis semanas.',
      decisionFlow: 'Eu valido o processo e a adoção; o diretor comercial valida investimento e prioridade.',
      realObjection: 'Minha preocupação é criar uma metodologia bonita que o time abandone depois de duas semanas.',
    },
  },
  {
    id: 'orcamento',
    title: 'Não temos orçamento',
    stage: 'Closer / qualificação',
    persona: 'Juliana · Diretora de Operações',
    company: 'Serviços recorrentes · 80 colaboradores',
    objective: 'Entender restrição financeira, custo de inação e flexibilidade sem pressionar por verba.',
    opening: 'A proposta faz sentido, mas preciso ser transparente: não temos orçamento aprovado para isso agora.',
    facts: [
      'A operação está crescendo e os controles manuais começaram a falhar.',
      'A diretoria congelou novas despesas sem business case claro.',
      'Projetos com retorno comprovável conseguem remanejamento excepcional.',
    ],
    qualification: 'Eu monto o business case e o CFO aprova qualquer remanejamento fora do orçamento anual.',
    objection: 'Se eu levar apenas um pedido de verba, será negado. Preciso levar impacto, risco e prazo.',
    success: 'Se montarmos o business case com impacto e prazo, eu consigo discutir remanejamento com o CFO.',
    resistance: 'Perguntar só quanto temos de verba não resolve. Primeiro preciso entender por que isso merece disputar orçamento.',
    initialState: state(40, 34, 46, 34, 32, 22, 10),
    disclosures: {
      realProblem: 'Os controles manuais estão gerando retrabalho e atrasos de fechamento toda semana.',
      concreteImpact: 'O time calcula cerca de R$ 55 mil por trimestre em horas improdutivas e correções.',
      actualAuthority: 'Eu sou sponsor operacional, mas o CFO é o decisor econômico para qualquer remanejamento.',
      realBudget: 'Não há linha aprovada, porém existe uma reserva de eficiência que pode ser usada com business case.',
      criticalEvent: 'O próximo comitê de orçamento acontece em 20 dias.',
      decisionFlow: 'Eu documento impacto e retorno; o CFO avalia remanejamento e compras valida contrato.',
      realObjection: 'O risco é eu gastar capital político defendendo um projeto que depois não entrega retorno mensurável.',
    },
  },
  {
    id: 'email',
    title: 'Manda por e-mail',
    stage: 'SDR / objeção',
    persona: 'Bruno · Gerente Comercial',
    company: 'Tecnologia B2B · 30 vendedores',
    objective: 'Evitar encerramento passivo e conquistar contexto suficiente para um próximo passo útil.',
    opening: 'Estou entrando em outra reunião. Me manda tudo por e-mail e, se eu achar interessante, retorno para vocês.',
    facts: [
      'Ele recebe dezenas de abordagens por semana e filtra quase todas rapidamente.',
      'A equipe está abaixo da meta há dois meses.',
      'O problema percebido é baixa conversão de reuniões em propostas.',
    ],
    qualification: 'Eu coordeno o time, mas qualquer projeto maior passa pelo diretor de receita.',
    objection: 'Meu filtro é simples: se parecer apresentação genérica, não vou abrir espaço na agenda.',
    success: 'Se você resumir essa hipótese em uma página e trouxer um diagnóstico específico, posso reservar 20 minutos amanhã.',
    resistance: 'Se for só mais um material institucional, prefiro ficar por aqui. O que você precisaria entender para personalizar isso?',
    initialState: state(24, 18, 62, 46, 20, 10, 4),
    disclosures: {
      realProblem: 'As reuniões acontecem, mas os vendedores chegam à proposta sem entender prioridade e processo decisório.',
      concreteImpact: 'A conversão de reunião para proposta caiu de 48% para 31% em dois meses.',
      actualAuthority: 'Eu lidero o time, mas o diretor de receita valida mudanças de processo e fornecedores.',
      realBudget: 'Existe orçamento de enablement, desde que a proposta esteja vinculada à recuperação da conversão.',
      criticalEvent: 'O trimestre fecha em cinco semanas e a equipe está abaixo da meta acumulada.',
      decisionFlow: 'Eu valido aderência com o time e levo uma recomendação objetiva ao diretor de receita.',
      realObjection: 'Meu medo é perder tempo em uma call genérica que não entende nosso contexto e termina em pitch.',
    },
  },
  {
    id: 'decisor',
    title: 'Preciso falar com meu sócio',
    stage: 'Closer / decisão',
    persona: 'André · Diretor de Marketing',
    company: 'Educação privada · operação regional',
    objective: 'Mapear governança sem diminuir o interlocutor e estruturar avanço bilateral.',
    opening: 'Eu gostei do projeto, mas não consigo decidir sozinho. Preciso conversar com meu sócio antes de qualquer coisa.',
    facts: [
      'André lidera marketing e controla o orçamento operacional da área.',
      'O sócio acompanha decisões com impacto em receita e contratos anuais.',
      'A empresa quer crescer matrículas sem elevar o CAC.',
    ],
    qualification: 'Eu recomendo e conduzo a implementação, mas meu sócio assina contratos anuais acima desse valor.',
    objection: 'Não quero levar uma proposta para ele sem conseguir explicar impacto, risco e o que precisamos validar.',
    success: 'Se você estruturar comigo o caso e a pauta, eu coloco meu sócio na próxima conversa.',
    resistance: 'Perguntar se eu decido ou não não ajuda. O ponto é como construímos uma decisão segura internamente.',
    initialState: state(48, 44, 32, 42, 40, 35, 24),
    disclosures: {
      realProblem: 'A empresa quer crescer matrículas, mas marketing e comercial medem eficiência por indicadores diferentes.',
      concreteImpact: 'O CAC subiu 28% no semestre e o sócio começou a questionar a previsibilidade do investimento em mídia.',
      actualAuthority: 'André é o champion e dono da implementação; o sócio é o decisor econômico e assina o contrato.',
      realBudget: 'O orçamento existe, mas parte dele está comprometida com mídia e precisa ser justificada como eficiência.',
      criticalEvent: 'A campanha de captação do próximo semestre começa em 45 dias.',
      decisionFlow: 'André valida operação, o sócio valida retorno e risco, e o financeiro revisa condições contratuais.',
      realObjection: 'A objeção real é levar uma recomendação que pareça marketing querendo mais ferramenta sem prova de eficiência.',
    },
  },
  {
    id: 'executivo',
    title: 'Tenho 15 minutos',
    stage: 'Closer / executivo',
    persona: 'Roberto · CFO',
    company: 'Grupo industrial · operação nacional',
    objective: 'Respeitar tempo executivo, diagnosticar com precisão e evitar apresentação genérica.',
    opening: 'Tenho quinze minutos. Me diga objetivamente o que vocês fazem e por que eu deveria continuar nessa conversa.',
    facts: [
      'A empresa revisa custos e produtividade de todas as áreas.',
      'Há pressão do conselho por previsibilidade e redução de desperdício.',
      'O CFO rejeita apresentações longas e perguntas cadastrais básicas.',
    ],
    qualification: 'Eu aprovo investimentos com business case claro; compras e jurídico entram depois da validação financeira.',
    objection: 'Não tenho problema em investir. Tenho problema em gastar tempo com proposta sem impacto quantificado.',
    success: 'Você foi objetivo e conectou o diagnóstico a um impacto concreto. Podemos envolver a área responsável em uma sessão técnica curta.',
    resistance: 'Estamos ficando genéricos. Se você não conseguir ligar isso a impacto e decisão, prefiro encerrar por aqui.',
    initialState: state(28, 22, 58, 52, 25, 18, 6),
    disclosures: {
      realProblem: 'O conselho percebe divergência entre crescimento de despesas comerciais e produtividade por vendedor.',
      concreteImpact: 'A produtividade por vendedor caiu 17% no ano, enquanto o custo comercial subiu quase 25%.',
      actualAuthority: 'Eu sou o decisor econômico, mas a área comercial precisa patrocinar a mudança e assumir os resultados.',
      realBudget: 'Não existe teto fixo; investimentos com payback demonstrável podem ser aprovados fora do ciclo anual.',
      criticalEvent: 'A revisão orçamentária do conselho acontece em 30 dias.',
      decisionFlow: 'Eu valido o caso financeiro, a diretoria comercial valida execução e compras/jurídico formalizam.',
      realObjection: 'Minha resistência é a projetos que vendem transformação e depois não conseguem provar impacto financeiro.',
    },
  },
] as const;

const normalize = (value: string) => value
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const hasAny = (value: string, patterns: readonly string[]) => patterns.some(pattern => value.includes(pattern));
const countAny = (value: string, patterns: readonly string[]) => patterns.reduce((count, pattern) => count + (value.includes(pattern) ? 1 : 0), 0);
const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

const categoryPatterns: Record<QuestionCategory, readonly string[]> = {
  context: ['como funciona', 'como voces fazem', 'processo atual', 'estrutura atual', 'hoje voces', 'atualmente', 'cenario atual', 'como esta estruturado'],
  problem: ['problema', 'dificuldade', 'desafio', 'gargalo', 'onde quebra', 'onde trava', 'atrapalha', 'falha', 'nao funciona', 'maior dor'],
  impact: ['impacto', 'consequencia', 'quanto isso', 'perda', 'prejuizo', 'custo de', 'afeta', 'receita', 'resultado', 'deixa na mesa', 'custo da inacao'],
  urgency: ['urgencia', 'por que agora', 'porque agora', 'se continuar', 'nao resolver', 'agora', 'pressiona', 'exige resolver'],
  priority: ['prioridade', 'outras iniciativas', 'se encaixa', 'disputa por', 'mais importante', 'fila'],
  authority: ['quem decide', 'quem participa', 'quem aprova', 'decisor', 'diretor', 'cfo', 'ceo', 'socio', 'sócio', 'assina'],
  decision_process: ['processo de decisao', 'processo decisorio', 'etapas para aprovar', 'compras', 'juridico', 'comite', 'homologacao', 'validacao interna', 'tramites'],
  budget: ['orcamento', 'budget', 'verba', 'faixa de investimento', 'linha orcamentaria', 'financiado', 'remanejamento'],
  timing: ['prazo', 'quando precisa', 'quando pretendem', 'data limite', 'trimestre', 'implementar', 'cronograma', 'deadline', 'ate quando'],
  risk: ['risco', 'receio', 'medo', 'preocupacao', 'dar errado', 'adocao', 'transicao', 'seguranca'],
  objection_handling: ['caro', 'preco', 'valor alto', 'concorrente', 'fornecedor', 'nao e prioridade', 'não é prioridade', 'ja temos', 'já temos', 'desconto', 'hesitacao'],
  value_proposition: ['retorno', 'ganho', 'beneficio', 'reduzir', 'aumentar', 'melhorar', 'previsibilidade', 'eficiencia', 'economia', 'valor para'],
  next_step: ['proximo passo', 'reuniao', 'agendar', 'agenda', 'demo', 'demonstracao', 'piloto', 'poc', 'proposta', 'quinta-feira', 'sexta-feira', '30 minutos', '20 minutos'],
};

const categoryPriority: readonly QuestionCategory[] = [
  'next_step',
  'objection_handling',
  'impact',
  'authority',
  'decision_process',
  'budget',
  'timing',
  'risk',
  'urgency',
  'priority',
  'problem',
  'value_proposition',
  'context',
];

export function emptyProspectState(scenario?: SalesScenario): ProspectState {
  return { ...(scenario?.initialState ?? state(35, 30, 45, 30, 25, 20, 10)) };
}

export function applySalesDeltas(scores: SalesScores, deltas: SalesScores): SalesScores {
  return Object.fromEntries(
    (Object.keys(scores) as SalesDimension[]).map(key => [key, clamp(scores[key] + deltas[key])]),
  ) as SalesScores;
}

export function overallSalesScore(scores: SalesScores) {
  const weights: Record<SalesDimension, number> = {
    discovery: 0.2,
    listening: 0.15,
    qualification: 0.15,
    value: 0.2,
    objection: 0.15,
    nextStep: 0.15,
  };
  return Math.round((Object.keys(scores) as SalesDimension[]).reduce((sum, key) => sum + scores[key] * weights[key], 0));
}

function qualityTier(score: number): QualityTier {
  if (score >= 82) return 'excelente';
  if (score >= 62) return 'bom';
  if (score >= 38) return 'mediano';
  return 'ruim';
}

export function classifySalesMessage(
  text: string,
  turn = 0,
  prospectState: ProspectState = emptyProspectState(),
  previousCategories: readonly QuestionCategory[] = [],
  difficulty: SalesDifficulty = 'normal',
): MessageClassification {
  const raw = text.trim();
  const value = normalize(raw);
  const questionCount = (raw.match(/\?/g) || []).length;
  const wordCount = raw.split(/\s+/).filter(Boolean).length;
  const openQuestion = questionCount > 0 && hasAny(value, ['como ', 'o que ', 'qual ', 'quais ', 'por que ', 'porque ', 'me conta', 'me conte', 'onde ', 'de que forma', 'quando ']);
  const listening = hasAny(value, ['entendo', 'faz sentido', 'se entendi', 'pelo que voce', 'pelo que você', 'compreendo', 'entendi', 'imagino', 'justo', 'voce mencionou', 'você mencionou', 'quando voce diz', 'quando você diz']);
  const contextual = hasAny(value, ['voce mencionou', 'você mencionou', 'pelo que entendi', 'se entendi', 'considerando', 'dado que', 'como voce disse', 'como você disse', 'quando voce diz', 'quando você diz']);
  const leading = hasAny(value, ['voce concorda', 'você concorda', 'nao acha', 'não acha', 'certo?', 'correto?', 'obviamente', 'com certeza voce', 'com certeza você']);
  const pitch = hasAny(value, ['nossa solucao', 'nossa solução', 'nosso servico', 'nosso serviço', 'nossa empresa', 'plataforma', 'oferecemos', 'a cout', 'podemos implementar', 'temos uma solucao', 'temos uma solução', 'nossa ferramenta']);
  const pressure = hasAny(value, ['fechar hoje', 'decidir agora', 'ultima chance', 'última chance', 'imperdivel', 'imperdível', 'garanto', 'sem risco', 'desconto agora', 'so hoje', 'só hoje']);
  const tooLong = raw.length > (difficulty === 'executivo' ? 300 : 520);

  const intentScores = Object.fromEntries(
    (Object.keys(categoryPatterns) as QuestionCategory[]).map(category => [category, countAny(value, categoryPatterns[category])]),
  ) as Record<QuestionCategory, number>;

  let category: QuestionCategory = 'context';
  let best = 0;
  for (const candidate of categoryPriority) {
    const candidateScore = intentScores[candidate];
    if (candidateScore > best) {
      best = candidateScore;
      category = candidate;
    }
  }
  if (best === 0 && openQuestion) category = turn === 0 ? 'context' : 'problem';
  if (pitch && best === 0) category = 'value_proposition';

  let qualityScore = 34;
  if (questionCount > 0) qualityScore += 7;
  if (openQuestion) qualityScore += 18;
  if (contextual) qualityScore += 15;
  if (listening && turn > 0) qualityScore += 12;
  if (questionCount === 1) qualityScore += 6;
  if (best > 0 && category !== 'context') qualityScore += 5;
  if (previousCategories.at(-1) === category) qualityScore -= previousCategories.slice(-2).every(item => item === category) ? 12 : 4;
  if (leading) qualityScore -= 18;
  if (questionCount > 2) qualityScore -= 17;
  if (tooLong) qualityScore -= 12;
  if (pressure) qualityScore -= 38;
  if (pitch && prospectState.painClarity < 40) qualityScore -= 30;
  if (questionCount === 0 && category !== 'value_proposition' && category !== 'next_step') qualityScore -= 10;
  if (difficulty === 'executivo' && wordCount > 55) qualityScore -= 10;
  qualityScore = clamp(qualityScore);

  const tier = qualityTier(qualityScore);
  const signals = [questionCategoryLabels[category], `qualidade ${tier}`];
  if (openQuestion) signals.push('pergunta aberta');
  if (listening) signals.push('validação de escuta');
  if (contextual) signals.push('contexto reaproveitado');
  if (leading) signals.push('pergunta sugestiva');
  if (pitch && prospectState.painClarity < 40) signals.push('pitch prematuro');
  if (questionCount > 2) signals.push('perguntas empilhadas');
  if (pressure) signals.push('pressão comercial');

  return {
    category,
    qualityTier: tier,
    qualityScore,
    questionCount,
    wordCount,
    openQuestion,
    listening,
    contextual,
    leading,
    pitch,
    pressure,
    tooLong,
    signals,
  };
}

function applyProspectDelta(current: ProspectState, delta: Partial<ProspectState>): ProspectState {
  const effective = { ...delta };
  if (current.resistance >= 60) {
    const attenuation = 1 - 0.5 * (current.resistance / 100);
    if ((effective.trust ?? 0) > 0) effective.trust = (effective.trust ?? 0) * attenuation;
    if ((effective.openness ?? 0) > 0) effective.openness = (effective.openness ?? 0) * attenuation;
  }

  const next = Object.fromEntries(
    (Object.keys(current) as ProspectStateKey[]).map(key => [key, clamp(current[key] + (effective[key] ?? 0))]),
  ) as ProspectState;

  const derivedReadiness = clamp(
    0.25 * next.trust
    + 0.20 * next.painClarity
    + 0.25 * next.valuePerception
    + 0.20 * next.urgency
    - 0.40 * next.resistance
    + (delta.nextStepReadiness ?? 0),
  );
  next.nextStepReadiness = Math.max(next.nextStepReadiness, derivedReadiness);
  return next;
}

function stateDeltaFor(category: QuestionCategory, tier: QualityTier, listening: boolean): Partial<ProspectState> {
  const base: Record<QuestionCategory, Partial<ProspectState>> = {
    context: { trust: 6, openness: 8, resistance: -4, painClarity: 2 },
    problem: { trust: 6, openness: 9, resistance: -6, urgency: 4, painClarity: 18 },
    impact: { trust: 5, openness: 10, resistance: -5, urgency: 18, painClarity: 14, valuePerception: 8 },
    urgency: { trust: 3, openness: 6, resistance: -3, urgency: 16, painClarity: 5 },
    priority: { trust: 4, openness: 7, resistance: -3, urgency: 10, painClarity: 4 },
    authority: { trust: 5, openness: 11, resistance: -4, valuePerception: 3 },
    decision_process: { trust: 6, openness: 12, resistance: -5, valuePerception: 5 },
    budget: { trust: 3, openness: 10, resistance: -3, valuePerception: 6 },
    timing: { trust: 3, openness: 7, resistance: -3, urgency: 12 },
    risk: { trust: 10, openness: 12, resistance: -14, valuePerception: 5 },
    objection_handling: { trust: 12, openness: 9, resistance: -18, valuePerception: 10 },
    value_proposition: { trust: 5, openness: 5, resistance: -3, valuePerception: 18 },
    next_step: { trust: 5, openness: 4, resistance: -5, urgency: 4, valuePerception: 5, nextStepReadiness: 18 },
  };
  const multiplier: Record<QualityTier, number> = { ruim: -0.55, mediano: 0.35, bom: 0.72, excelente: 1 };
  const factor = multiplier[tier];
  const result = Object.fromEntries(
    Object.entries(base[category]).map(([key, value]) => [key, Math.round((value ?? 0) * factor)]),
  ) as Partial<ProspectState>;
  if (listening && factor > 0) {
    result.trust = (result.trust ?? 0) + Math.round(8 * factor);
    result.openness = (result.openness ?? 0) + Math.round(7 * factor);
    result.resistance = (result.resistance ?? 0) - Math.round(7 * factor);
  }
  return result;
}

function disclosureFor(category: QuestionCategory): DisclosureKey | null {
  if (category === 'problem') return 'realProblem';
  if (category === 'impact') return 'concreteImpact';
  if (category === 'authority') return 'actualAuthority';
  if (category === 'budget') return 'realBudget';
  if (category === 'urgency' || category === 'priority' || category === 'timing') return 'criticalEvent';
  if (category === 'decision_process') return 'decisionFlow';
  if (category === 'risk' || category === 'objection_handling') return 'realObjection';
  return null;
}

function canUnlock(
  key: DisclosureKey,
  current: ProspectState,
  qualityScore: number,
  difficulty: SalesDifficulty,
) {
  const hard = difficulty === 'executivo' ? 8 : difficulty === 'desafiador' ? 4 : 0;
  const gates: Record<DisclosureKey, { trust: number; openness: number; maxResistance: number; pain: number; value: number; urgency: number; quality: number }> = {
    realProblem: { trust: 25, openness: 0, maxResistance: 65, pain: 0, value: 0, urgency: 0, quality: 50 },
    concreteImpact: { trust: 35, openness: 0, maxResistance: 52, pain: 32, value: 0, urgency: 0, quality: 62 },
    actualAuthority: { trust: 42, openness: 32, maxResistance: 48, pain: 0, value: 0, urgency: 0, quality: 58 },
    realBudget: { trust: 52, openness: 42, maxResistance: 38, pain: 0, value: 25, urgency: 0, quality: 68 },
    criticalEvent: { trust: 34, openness: 0, maxResistance: 48, pain: 0, value: 0, urgency: 22, quality: 58 },
    decisionFlow: { trust: 52, openness: 42, maxResistance: 38, pain: 0, value: 28, urgency: 0, quality: 68 },
    realObjection: { trust: 34, openness: 28, maxResistance: 58, pain: 0, value: 0, urgency: 0, quality: 54 },
  };
  const gate = gates[key];
  return current.trust >= gate.trust + hard
    && current.openness >= gate.openness + Math.floor(hard / 2)
    && current.resistance <= gate.maxResistance - Math.floor(hard / 2)
    && current.painClarity >= gate.pain
    && current.valuePerception >= gate.value
    && current.urgency >= gate.urgency
    && qualityScore >= gate.quality + Math.floor(hard / 2);
}

function scoreDeltas(classification: MessageClassification, turn: number, stateBefore: ProspectState): SalesScores {
  const deltas = emptySalesScores();
  const factor: Record<QualityTier, number> = { ruim: -0.35, mediano: 0.35, bom: 0.72, excelente: 1 };
  const amount = Math.round(24 * factor[classification.qualityTier]);
  const category = classification.category;

  if (['context', 'problem', 'impact', 'urgency', 'priority'].includes(category)) deltas.discovery += amount;
  if (['authority', 'decision_process', 'budget', 'timing'].includes(category)) deltas.qualification += amount;
  if (['risk', 'objection_handling'].includes(category)) deltas.objection += amount;
  if (category === 'value_proposition') deltas.value += amount;
  if (category === 'next_step') deltas.nextStep += amount;
  if (category === 'impact' && amount > 0) deltas.value += Math.round(amount * 0.45);
  if (classification.listening) deltas.listening += classification.qualityTier === 'ruim' ? 3 : 18;
  if (classification.openQuestion && amount > 0) deltas.discovery += 4;
  if (classification.leading) deltas.listening -= 8;
  if (classification.questionCount > 2) deltas.discovery -= 7;
  if (classification.pressure) {
    deltas.objection -= 14;
    deltas.listening -= 10;
    if (category === 'next_step') deltas.nextStep -= 12;
  }
  if (classification.pitch && stateBefore.painClarity < 40) deltas.value -= 14;
  if (classification.tooLong) deltas.listening -= 6;
  if (category === 'next_step' && turn < 2) deltas.nextStep -= 10;
  return deltas;
}

function blockedReply(scenario: SalesScenario, key: DisclosureKey) {
  return scenario.evasive?.[key] ?? {
    realProblem: 'Ainda é cedo para eu abrir esse nível de detalhe. Talvez eu consiga explicar melhor se você me disser o que exatamente está tentando diagnosticar.',
    concreteImpact: 'É um incômodo, mas prefiro não colocar números nisso sem termos clareza do contexto.',
    actualAuthority: 'Eu participo da decisão. Antes de falar sobre outras pessoas, preciso entender se essa conversa realmente vale avançar.',
    realBudget: 'Ainda não temos nada que eu chamaria de orçamento disponível. Primeiro eu precisaria enxergar valor suficiente para discutir verba.',
    criticalEvent: 'Estamos avaliando sem um prazo fechado por enquanto.',
    decisionFlow: 'Normalmente analisamos internamente. Se fizer sentido avançar, eu explico as etapas depois.',
    realObjection: 'Ainda não consigo resumir em uma única preocupação. Preciso entender melhor a proposta antes de entrar nisso.',
  }[key];
}

export function analyzeSalesMessage({
  text,
  turn,
  scenario,
  difficulty,
  scores,
  prospectState = emptyProspectState(scenario),
  previousCategories = [],
  unlockedInfoKeys = [],
}: {
  text: string;
  turn: number;
  scenario: SalesScenario;
  difficulty: SalesDifficulty;
  scores: SalesScores;
  prospectState?: ProspectState;
  previousCategories?: readonly QuestionCategory[];
  unlockedInfoKeys?: readonly string[];
}): SalesTurnAnalysis {
  const classification = classifySalesMessage(text, turn, prospectState, previousCategories, difficulty);
  const deltas = scoreDeltas(classification, turn, prospectState);
  let stateDelta = stateDeltaFor(classification.category, classification.qualityTier, classification.listening);
  let critical: string | null = null;

  if (classification.pressure) critical = 'Pressão comercial aumentou antes de a incerteza do prospect ser reduzida.';
  else if (classification.pitch && prospectState.painClarity < 40) critical = 'Você apresentou solução antes de validar dor e impacto suficientes.';
  else if (classification.questionCount > 2) critical = 'Muitas perguntas na mesma fala transformaram discovery em interrogatório.';
  else if (classification.leading) critical = 'A pergunta induz uma conclusão. Descubra a resposta em vez de sugeri-la.';
  else if (classification.tooLong) critical = 'Sua fala ficou longa para o contexto. Reduza a explicação e devolva espaço ao prospect.';

  const infoKey = disclosureFor(classification.category);
  const alreadyUnlocked = infoKey ? unlockedInfoKeys.includes(infoKey) : false;
  const blocked = Boolean(infoKey && !alreadyUnlocked && !canUnlock(infoKey, prospectState, classification.qualityScore, difficulty));

  if (blocked) {
    stateDelta = {
      ...stateDelta,
      trust: Math.min(0, stateDelta.trust ?? 0) - 4,
      openness: Math.min(0, stateDelta.openness ?? 0) - 8,
      resistance: Math.max(0, stateDelta.resistance ?? 0) + (difficulty === 'executivo' ? 18 : 12),
    };
    critical = critical ?? 'Você tentou acessar uma informação sensível antes de construir confiança e contexto suficientes.';
  }

  if (classification.category === 'next_step' && prospectState.painClarity < 38) {
    stateDelta = { ...stateDelta, resistance: (stateDelta.resistance ?? 0) + 14, nextStepReadiness: -12 };
    deltas.nextStep -= 10;
    critical = critical ?? 'O pedido de avanço veio antes de o problema estar suficientemente claro.';
  }

  const nextState = applyProspectDelta(prospectState, stateDelta);
  const readinessThreshold = difficulty === 'executivo' ? 62 : difficulty === 'desafiador' ? 54 : 46;
  const enoughScoreContext = scores.discovery >= 55 && scores.qualification >= 40;
  const advanced = classification.category === 'next_step'
    && turn >= 2
    && nextState.resistance < 52
    && (nextState.nextStepReadiness >= readinessThreshold || enoughScoreContext);

  let unlockedInfoKey: DisclosureKey | null = null;
  let prospectReply: string;
  if (classification.pressure) {
    prospectReply = scenario.resistance;
  } else if (classification.pitch && prospectState.painClarity < 40) {
    prospectReply = 'Você foi rápido para a solução. Antes disso, o que você entendeu do meu cenário e do que realmente precisa ser resolvido?';
  } else if (advanced) {
    prospectReply = scenario.success;
  } else if (blocked && infoKey) {
    prospectReply = blockedReply(scenario, infoKey);
  } else if (infoKey && !alreadyUnlocked) {
    unlockedInfoKey = infoKey;
    prospectReply = scenario.disclosures[infoKey];
  } else if (classification.category === 'authority' || classification.category === 'decision_process' || classification.category === 'budget' || classification.category === 'timing') {
    prospectReply = scenario.qualification;
  } else if (classification.category === 'risk' || classification.category === 'objection_handling') {
    prospectReply = scenario.objection;
  } else if (classification.openQuestion) {
    prospectReply = scenario.facts[Math.min(turn, scenario.facts.length - 1)];
  } else {
    prospectReply = difficulty === 'normal'
      ? 'Entendi. Para eu abrir mais contexto, faça uma pergunta mais específica sobre o que você quer entender.'
      : scenario.resistance;
  }

  let feedback = 'Torne sua intervenção mais específica: use o contexto já revelado e formule uma pergunta que faça o prospect avançar uma camada.';
  if (critical) feedback = critical;
  else if (advanced) feedback = 'Boa condução: você conectou diagnóstico, contexto e prontidão a um próximo passo claro e bilateral.';
  else if (blocked) feedback = 'A intenção da pergunta é válida, mas o timing ainda não. Construa confiança ou aprofunde a dor antes de pedir essa informação.';
  else if (classification.qualityTier === 'excelente') feedback = `Excelente ${questionCategoryLabels[classification.category].toLowerCase()}: a intervenção usa contexto, evita pressão e aprofunda a conversa.`;
  else if (classification.qualityTier === 'bom') feedback = `Boa intervenção de ${questionCategoryLabels[classification.category].toLowerCase()}. Aprofunde a resposta seguinte em vez de mudar de assunto.`;
  else if (classification.qualityTier === 'mediano') feedback = 'A pergunta funciona, mas ainda está genérica. Reaproveite uma informação do prospect para aumentar profundidade e especificidade.';

  return {
    ...classification,
    deltas,
    stateDelta,
    nextState,
    feedback,
    prospectReply,
    critical,
    advanced,
    unlockedInfoKey,
    blocked,
  };
}

function conversionScore(stateValue: ProspectState) {
  return clamp(0.5 * stateValue.nextStepReadiness + 0.3 * stateValue.trust + 0.2 * (100 - stateValue.resistance));
}

export function buildSalesDebrief(scores: SalesScores, finalState?: ProspectState, analyses: readonly SalesTurnAnalysis[] = []) {
  const dimensions = (Object.keys(scores) as SalesDimension[]).sort((a, b) => scores[b] - scores[a]);
  const strongest = dimensions[0];
  const weakest = dimensions[dimensions.length - 1];
  const nextQuestions: Record<SalesDimension, string> = {
    discovery: 'O que hoje mais atrapalha esse processo e como isso aparece na rotina do time?',
    listening: 'Se entendi corretamente, o ponto principal é ___. O que eu deixei de considerar?',
    qualification: 'Como essa decisão costuma acontecer e quem precisa estar seguro para ela avançar?',
    value: 'Se esse problema fosse reduzido, qual resultado teria mais valor para a operação?',
    objection: 'Quando você coloca essa preocupação, o que pesa mais: retorno, risco ou esforço de execução?',
    nextStep: 'Com o que já validamos, qual seria o próximo passo útil e quem precisa participar dele?',
  };
  const skillScore = overallSalesScore(scores);
  const outcomeScore = finalState ? conversionScore(finalState) : skillScore;
  const overall = Math.round(skillScore * 0.75 + outcomeScore * 0.25);
  const blockedTurns = analyses.filter(item => item.blocked).length;
  const excellentTurns = analyses.filter(item => item.qualityTier === 'excelente').length;
  const categoriesCovered = new Set(analyses.map(item => item.category)).size;
  const diagnostic = !finalState
    ? 'Repita o cenário focando na competência com menor score.'
    : finalState.resistance >= 60
      ? 'A resistência terminou alta. Na próxima tentativa, reduza pressão e use mais escuta antes de avançar.'
      : finalState.painClarity < 45
        ? 'A dor terminou superficial. Aprofunde causa e impacto antes de entrar em solução, orçamento ou agenda.'
        : finalState.nextStepReadiness >= 55
          ? 'O prospect terminou com boa prontidão. Estruture um próximo passo bilateral, com objetivo, participantes e critério de avanço.'
          : 'O diagnóstico evoluiu, mas ainda falta converter entendimento em valor e prontidão para avançar.';

  return {
    overall,
    skillScore,
    outcomeScore,
    strongest,
    weakest,
    strongestLabel: salesDimensionLabels[strongest],
    weakestLabel: salesDimensionLabels[weakest],
    nextQuestion: nextQuestions[weakest],
    blockedTurns,
    excellentTurns,
    categoriesCovered,
    diagnostic,
  };
}
