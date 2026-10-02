import { insideSalesScenarios, type SalesScenarioId } from './inside-sales';

export type GuidedPulse = {
  trust: number;
  clarity: number;
  readiness: number;
  resistance: number;
};

export type GuidedChoice = {
  id: 'A' | 'B' | 'C';
  text: string;
  label: 'Consultiva' | 'Superficial' | 'Arriscada';
  score: number;
  delta: Partial<GuidedPulse>;
  why: string;
  coach: string;
  reply: string;
};

export type GuidedRound = {
  title: string;
  objective: string;
  prospectPrompt: string;
  choices: readonly GuidedChoice[];
};

export type GuidedScenario = {
  id: SalesScenarioId;
  title: string;
  persona: string;
  company: string;
  objective: string;
  opening: string;
  rounds: readonly GuidedRound[];
};

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export const initialGuidedPulse = (): GuidedPulse => ({
  trust: 35,
  clarity: 20,
  readiness: 10,
  resistance: 45,
});

export function applyGuidedDelta(current: GuidedPulse, delta: Partial<GuidedPulse>): GuidedPulse {
  return {
    trust: clamp(current.trust + (delta.trust ?? 0)),
    clarity: clamp(current.clarity + (delta.clarity ?? 0)),
    readiness: clamp(current.readiness + (delta.readiness ?? 0)),
    resistance: clamp(current.resistance + (delta.resistance ?? 0)),
  };
}

const choice = (
  id: 'A' | 'B' | 'C',
  text: string,
  label: GuidedChoice['label'],
  score: number,
  delta: Partial<GuidedPulse>,
  why: string,
  coach: string,
  reply: string,
): GuidedChoice => ({ id, text, label, score, delta, why, coach, reply });

function buildRounds(id: SalesScenarioId): readonly GuidedRound[] {
  const scenario = insideSalesScenarios.find(item => item.id === id)!;
  const d = scenario.disclosures;

  return [
    {
      title: 'Abertura',
      objective: 'Ganhar contexto antes de apresentar solução.',
      prospectPrompt: scenario.opening,
      choices: [
        choice('A', 'Entendi. Antes de falar de solução, como esse processo funciona hoje e onde mais incomoda?', 'Consultiva', 20, { trust: 12, clarity: 14, resistance: -10 }, 'A escolha abre espaço para diagnóstico sem confrontar o prospect.', 'Primeiro entenda o cenário; solução vem depois.', d.realProblem),
        choice('B', 'Certo. Posso explicar rapidamente como trabalhamos e você me diz se faz sentido?', 'Superficial', 10, { trust: 2, clarity: 4, resistance: 2 }, 'Mantém a conversa viva, mas ainda gira em torno de você.', 'Troque apresentação por uma pergunta sobre o contexto do prospect.', scenario.facts[0]),
        choice('C', 'Qual orçamento vocês têm disponível para resolver isso?', 'Arriscada', 0, { trust: -10, clarity: 0, resistance: 18 }, 'Orçamento cedo demais aumenta defesa e não revela a causa do problema.', 'Construa confiança antes de pedir informação sensível.', scenario.resistance),
      ],
    },
    {
      title: 'Diagnóstico',
      objective: 'Transformar um problema genérico em uma dor concreta.',
      prospectPrompt: d.realProblem,
      choices: [
        choice('A', 'Quando isso acontece, qual consequência mais pesa para o time ou para o resultado?', 'Consultiva', 20, { trust: 8, clarity: 18, resistance: -8 }, 'Aprofunda impacto e ajuda o prospect a quantificar a dor.', 'Depois do problema, investigue consequência.', d.concreteImpact),
        choice('B', 'Isso acontece com frequência?', 'Superficial', 10, { trust: 2, clarity: 7, resistance: 0 }, 'É uma pergunta válida, mas produz pouca profundidade.', 'Pergunte o que muda no resultado quando o problema acontece.', scenario.facts[1] ?? scenario.facts[0]),
        choice('C', 'Então faz sentido trocar o processo atual por uma solução melhor, correto?', 'Arriscada', 0, { trust: -8, clarity: -2, resistance: 15 }, 'A pergunta induz conclusão e tenta avançar antes de compreender.', 'Descubra a conclusão em vez de sugeri-la.', scenario.resistance),
      ],
    },
    {
      title: 'Decisão',
      objective: 'Entender prioridade e governança sem transformar a call em interrogatório.',
      prospectPrompt: d.concreteImpact,
      choices: [
        choice('A', 'Com esse impacto, como vocês costumam decidir esse tipo de mudança e quem precisa participar?', 'Consultiva', 20, { trust: 8, clarity: 12, readiness: 10, resistance: -7 }, 'Mapeia processo decisório conectando a pergunta ao impacto já revelado.', 'Qualifique a decisão usando o contexto da própria conversa.', d.decisionFlow),
        choice('B', 'Quem é o decisor final?', 'Superficial', 10, { trust: 0, clarity: 6, readiness: 3, resistance: 3 }, 'Pode soar cadastral se vier isolada do contexto.', 'Explique por que precisa entender a decisão antes de perguntar nomes/cargos.', d.actualAuthority),
        choice('C', 'Se eu mandar uma proposta hoje, vocês conseguem aprovar ainda esta semana?', 'Arriscada', 0, { trust: -10, readiness: -6, resistance: 18 }, 'Pressiona prazo antes de haver consenso sobre valor e processo.', 'Não use agenda como atalho para decisão.', scenario.resistance),
      ],
    },
    {
      title: 'Objeção',
      objective: 'Entender o bloqueio real antes de rebater.',
      prospectPrompt: scenario.objection,
      choices: [
        choice('A', 'Quando você coloca essa preocupação, o que pesa mais: risco, esforço interno ou retorno?', 'Consultiva', 20, { trust: 12, clarity: 10, readiness: 8, resistance: -15 }, 'Reconhece a objeção e investiga sua causa real.', 'Objeção não é frase para rebater; é informação para diagnosticar.', d.realObjection),
        choice('B', 'Entendo. Posso te mostrar alguns diferenciais para reduzir essa preocupação?', 'Superficial', 10, { trust: 3, clarity: 4, readiness: 2, resistance: 1 }, 'Valida a preocupação, mas corre para defesa antes de entender a raiz.', 'Pergunte antes de responder.', scenario.objection),
        choice('C', 'Consigo melhorar o preço se fecharmos agora.', 'Arriscada', 0, { trust: -12, clarity: -4, readiness: -8, resistance: 20 }, 'Desconto e pressão mascaram a objeção e diminuem valor percebido.', 'Não negocie contra si mesmo antes de entender o motivo da resistência.', scenario.resistance),
      ],
    },
    {
      title: 'Próximo passo',
      objective: 'Converter entendimento em um avanço bilateral e específico.',
      prospectPrompt: d.realObjection,
      choices: [
        choice('A', 'Faz sentido marcarmos uma conversa curta com quem participa da decisão para validar impacto, risco e critérios antes de falar em proposta?', 'Consultiva', 20, { trust: 8, readiness: 22, resistance: -10 }, 'O próximo passo tem objetivo, participantes e critério de avanço.', 'Feche a conversa com um passo útil, não apenas com “agendar reunião”.', scenario.success),
        choice('B', 'Posso te procurar na próxima semana para ver se avançamos?', 'Superficial', 10, { trust: 1, readiness: 7, resistance: 0 }, 'Mantém contato, mas deixa o avanço sem propósito definido.', 'Defina o que será validado na próxima conversa.', 'Pode me procurar, mas eu ainda precisaria entender o que exatamente vamos validar.'),
        choice('C', 'Vou te mandar a proposta e já bloqueio um horário para fecharmos.', 'Arriscada', 0, { trust: -10, readiness: -10, resistance: 18 }, 'Presume avanço e ignora o processo decisório revelado.', 'Convite é bilateral; não trate o próximo passo como decisão já tomada.', scenario.resistance),
      ],
    },
  ] as const;
}

export const guidedSalesScenarios: readonly GuidedScenario[] = insideSalesScenarios.map(scenario => ({
  id: scenario.id,
  title: scenario.title,
  persona: scenario.persona,
  company: scenario.company,
  objective: scenario.objective,
  opening: scenario.opening,
  rounds: buildRounds(scenario.id),
}));

export function guidedResult(score: number, pulse: GuidedPulse) {
  const normalized = Math.round(score / 5);
  const profile = normalized >= 85 && pulse.readiness >= 60
    ? 'Consultivo e preciso'
    : normalized >= 65
      ? 'Bom diagnóstico, ainda pode aprofundar'
      : normalized >= 45
        ? 'Condução superficial'
        : 'Avanço prematuro';

  const recommendation = pulse.resistance >= 60
    ? 'Reduza pressão e volte a construir confiança antes de avançar.'
    : pulse.clarity < 55
      ? 'Aprofunde problema e impacto antes de falar de solução ou proposta.'
      : pulse.readiness < 55
        ? 'Transforme o diagnóstico em valor e em um próximo passo específico.'
        : 'A conversa terminou pronta para um próximo passo bilateral.';

  return { normalized, profile, recommendation };
}
