export type SalesScenarioId = 'concorrente' | 'preco' | 'prioridade' | 'inbound';
export type SalesDifficulty = 'normal' | 'desafiador';
export type SalesCoachMode = 'guiado' | 'cego';
export type SalesDimension = 'discovery' | 'listening' | 'qualification' | 'value' | 'objection' | 'nextStep';

export type SalesScores = Record<SalesDimension, number>;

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
};

export type SalesTurnAnalysis = {
  signals: string[];
  deltas: SalesScores;
  feedback: string;
  prospectReply: string;
  critical: string | null;
  advanced: boolean;
};

export const salesDimensionLabels: Record<SalesDimension, string> = {
  discovery: 'Discovery',
  listening: 'Escuta',
  qualification: 'Qualificação',
  value: 'Valor',
  objection: 'Objeções',
  nextStep: 'Próximo passo',
};

export const emptySalesScores = (): SalesScores => ({
  discovery: 0,
  listening: 0,
  qualification: 0,
  value: 0,
  objection: 0,
  nextStep: 0,
});

export const insideSalesScenarios: readonly SalesScenario[] = [
  {
    id: 'concorrente',
    title: 'Já temos fornecedor',
    stage: 'SDR / discovery',
    persona: 'Marina · Diretora Comercial',
    company: 'Serviços B2B · 12 vendedores',
    objective: 'Conquistar abertura para uma reunião de diagnóstico sem atacar o fornecedor atual.',
    opening: 'Vou ser bem direta: já trabalhamos com outra empresa e não estamos pensando em trocar agora.',
    facts: [
      'A previsão comercial varia bastante de um mês para o outro, mesmo com volume parecido de leads.',
      'O time recebe leads, mas os closers reclamam que muitos chegam sem contexto e prioridade claros.',
      'A diretoria quer previsibilidade, mas não quer trocar fornecedor apenas por promessa.',
    ],
    qualification: 'A decisão passa por mim e pelo CEO. Normalmente revemos fornecedores no fechamento de cada trimestre.',
    objection: 'Minha maior preocupação é o risco de mexer no que já funciona e criar uma transição pior do que o problema atual.',
    success: 'Se a conversa for para mapear perdas antes de falar em troca, faz sentido. Posso separar 30 minutos na próxima semana.',
    resistance: 'Ainda não vejo motivo suficiente para colocar mais uma conversa na agenda. O que exatamente você quer entender antes de sugerir qualquer mudança?',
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
      'O problema principal não é gerar leads; é transformar oportunidades em vendas com mais consistência.',
      'Nos últimos meses houve perda de propostas porque o acompanhamento comercial demorou.',
      'Ele compara preço, mas também teme contratar algo que exija muita gestão interna.',
    ],
    qualification: 'Eu consigo aprovar, mas acima da faixa que planejamos preciso justificar o retorno para meu sócio.',
    objection: 'Não é só o valor absoluto. Eu preciso enxergar por que pagar mais reduziria risco ou aumentaria resultado.',
    success: 'Se você estruturar a comparação por impacto e risco, eu topo revisar os números com meu sócio antes de decidir.',
    resistance: 'Se a resposta for só defender preço, eu provavelmente vou escolher a opção mais barata. O que muda na prática?',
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
    qualification: 'O orçamento do próximo trimestre ainda está aberto. Eu levo iniciativas novas para o diretor quando existe impacto claro e um responsável interno.',
    objection: 'Meu receio é abrir mais um projeto sem capacidade do time para executar. Prioridade, para mim, é também capacidade.',
    success: 'Se você me ajudar a dimensionar o impacto e o esforço antes do planejamento, eu consigo levar isso para a próxima rodada.',
    resistance: 'Eu ainda colocaria isso na fila. O que mudaria se deixássemos esse problema como está por mais um trimestre?',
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
    objection: 'Meu receio é contratar uma solução que pareça boa no desenho e depois o time não adote no dia a dia.',
    success: 'Faz sentido avançar para uma conversa com o diretor comercial e olhar o processo atual antes de discutir solução.',
    resistance: 'Ainda está genérico para mim. Antes de marcar outra reunião, eu preciso sentir que você entendeu onde nosso processo realmente quebra.',
  },
] as const;

const normalize = (value: string) => value
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const hasAny = (value: string, patterns: readonly string[]) => patterns.some(pattern => value.includes(pattern));

const clamp = (value: number) => Math.max(0, Math.min(100, value));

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

export function analyzeSalesMessage({
  text,
  turn,
  scenario,
  difficulty,
  scores,
}: {
  text: string;
  turn: number;
  scenario: SalesScenario;
  difficulty: SalesDifficulty;
  scores: SalesScores;
}): SalesTurnAnalysis {
  const raw = text.trim();
  const value = normalize(raw);
  const questionMarks = (raw.match(/\?/g) || []).length;
  const openQuestion = questionMarks > 0 && hasAny(value, ['como ', 'o que ', 'qual ', 'quais ', 'por que ', 'me conta', 'me conte', 'hoje', 'atualmente']);
  const discovery = hasAny(value, ['desafio', 'problema', 'dificuldade', 'processo', 'hoje', 'atual', 'meta', 'resultado', 'prioridade', 'impacto', 'perda', 'gargalo', 'objetivo', 'funciona', 'acontece']);
  const qualification = hasAny(value, ['orcamento', 'budget', 'investimento', 'decisor', 'decisao', 'aprova', 'quem decide', 'prazo', 'quando', 'timeline', 'processo de compra', 'prioridade']);
  const listening = hasAny(value, ['entendo', 'faz sentido', 'se entendi', 'pelo que voce', 'correto', 'compreendo', 'entendi', 'imagino', 'justo', 'obrigado por']);
  const valueSignal = hasAny(value, ['reduzir', 'aumentar', 'melhorar', 'ganho', 'resultado', 'receita', 'previsibilidade', 'eficiencia', 'economia', 'retorno', 'impacto']);
  const objectionSignal = hasAny(value, ['caro', 'preco', 'valor', 'concorrente', 'trocar', 'prioridade', 'orcamento', 'custo', 'risco', 'tempo']);
  const nextStep = hasAny(value, ['proximo passo', 'reuniao', 'agenda', 'agendar', 'horario', 'calendario', 'demo', 'demonstracao', 'proposta', '30 minutos', '15 minutos', 'quinze minutos']);
  const pitch = hasAny(value, ['nossa solucao', 'nosso servico', 'nossa empresa', 'plataforma', 'oferecemos', 'a cout', 'podemos implementar', 'temos uma solucao']);
  const pressure = hasAny(value, ['fechar hoje', 'decidir agora', 'ultima chance', 'imperdivel', 'garanto', 'sem risco', 'desconto agora']);
  const tooLong = raw.length > 420;
  const tooManyQuestions = questionMarks > 2;

  const deltas = emptySalesScores();
  const signals: string[] = [];
  let critical: string | null = null;

  if (openQuestion) {
    deltas.discovery += discovery ? 24 : 14;
    signals.push('pergunta aberta');
  } else if (discovery) {
    deltas.discovery += 8;
  }
  if (tooManyQuestions) {
    deltas.discovery -= 5;
    critical = 'Muitas perguntas na mesma fala podem transformar discovery em interrogatório.';
  }

  if (listening) {
    deltas.listening += 22;
    signals.push('validação de escuta');
  } else if (turn > 0 && openQuestion) {
    deltas.listening += 6;
  }

  if (qualification) {
    deltas.qualification += openQuestion ? 24 : 14;
    signals.push('qualificação');
  }

  if (valueSignal && turn > 0) {
    deltas.value += discovery || listening ? 22 : 12;
    signals.push('conexão com impacto');
  }
  if (pitch && turn <= 1 && scores.discovery < 20) {
    deltas.value -= 10;
    critical = 'Você apresentou solução antes de construir contexto suficiente.';
  }

  if (objectionSignal && openQuestion && listening) {
    deltas.objection += 28;
    signals.push('tratamento consultivo da objeção');
  } else if (objectionSignal && openQuestion) {
    deltas.objection += 18;
  } else if (listening && turn > 0) {
    deltas.objection += 8;
  }
  if (pressure) {
    deltas.objection -= 15;
    deltas.listening -= 8;
    critical = 'Pressão comercial aumentou antes de a incerteza do prospect ser reduzida.';
  }

  if (nextStep) {
    if (turn >= 2 || scores.discovery >= 30) {
      deltas.nextStep += openQuestion ? 28 : 22;
      signals.push('próximo passo');
    } else {
      deltas.nextStep -= 10;
      critical = 'O pedido de agenda veio antes de haver discovery suficiente.';
    }
  }

  if (tooLong) {
    deltas.listening -= 5;
    critical = critical ?? 'Sua fala ficou longa. Em Inside Sales, clareza e espaço para o prospect responder importam.';
  }

  const nextScores = applySalesDeltas(scores, deltas);
  const overall = overallSalesScore(nextScores);
  const advanced = nextStep && turn >= 2 && overall >= (difficulty === 'desafiador' ? 48 : 40);

  let prospectReply: string;
  if (pressure) {
    prospectReply = difficulty === 'desafiador'
      ? 'Essa pressão me deixa menos confortável para avançar. Prefiro entender o raciocínio antes de falar em decisão.'
      : scenario.resistance;
  } else if (advanced) {
    prospectReply = scenario.success;
  } else if (pitch && turn <= 1 && scores.discovery < 20) {
    prospectReply = 'Você foi rápido para a solução. Antes disso, o que você entendeu do meu cenário e do que eu realmente preciso resolver?';
  } else if (qualification && openQuestion) {
    prospectReply = scenario.qualification;
  } else if (listening && objectionSignal) {
    prospectReply = scenario.objection;
  } else if (openQuestion && discovery) {
    prospectReply = scenario.facts[Math.min(turn, scenario.facts.length - 1)];
  } else if (openQuestion) {
    prospectReply = scenario.facts[Math.min(turn, scenario.facts.length - 1)];
  } else {
    prospectReply = difficulty === 'desafiador'
      ? scenario.resistance
      : 'Entendi. Mas eu ainda precisaria de uma pergunta mais específica para explicar o que pesa na decisão.';
  }

  let feedback = 'Troque parte da afirmação por uma pergunta aberta que faça o prospect explicar contexto, impacto ou decisão.';
  if (critical) feedback = critical;
  else if (advanced) feedback = 'Boa condução: você conectou contexto suficiente a um próximo passo claro, sem tratar agenda como objetivo isolado.';
  else if (objectionSignal && openQuestion && listening) feedback = 'Boa: você reconheceu a objeção e investigou o que existe por trás dela antes de responder.';
  else if (qualification) feedback = 'Boa qualificação: você buscou informação de processo decisório, prazo ou investimento em vez de presumir.';
  else if (openQuestion && discovery) feedback = 'Boa abertura de discovery: a pergunta convida o prospect a explicar o problema com as próprias palavras.';
  else if (listening) feedback = 'A validação de escuta ajuda a reduzir defesa. Agora conecte o que ouviu a uma pergunta de impacto.';

  return { signals, deltas, feedback, prospectReply, critical, advanced };
}

export function buildSalesDebrief(scores: SalesScores) {
  const dimensions = (Object.keys(scores) as SalesDimension[]).sort((a, b) => scores[b] - scores[a]);
  const strongest = dimensions[0];
  const weakest = dimensions[dimensions.length - 1];
  const nextQuestions: Record<SalesDimension, string> = {
    discovery: 'O que hoje mais atrapalha esse processo e como isso aparece na rotina do time?',
    listening: 'Se entendi corretamente, o ponto principal é ___. O que eu deixei de considerar?',
    qualification: 'Como essa decisão costuma acontecer e quem precisa estar seguro para ela avançar?',
    value: 'Se esse problema fosse reduzido, qual resultado teria mais valor para a operação?',
    objection: 'Quando você diz que isso não é prioridade / está caro / já tem fornecedor, o que pesa mais nessa decisão?',
    nextStep: 'Faz sentido definirmos um próximo passo específico para validar isso com quem participa da decisão?',
  };
  return {
    overall: overallSalesScore(scores),
    strongest,
    weakest,
    strongestLabel: salesDimensionLabels[strongest],
    weakestLabel: salesDimensionLabels[weakest],
    nextQuestion: nextQuestions[weakest],
  };
}
