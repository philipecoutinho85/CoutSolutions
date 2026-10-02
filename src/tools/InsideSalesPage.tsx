import { useEffect, useMemo, useRef, useState } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import LeadForm from './LeadForm';
import { insideSalesFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import {
  applyGuidedDelta,
  guidedResult,
  guidedSalesScenarios,
  initialGuidedPulse,
  type GuidedChoice,
  type GuidedPulse,
} from './inside-sales-guided';
import type { SalesScenarioId } from './inside-sales';

type ChoiceHistory = {
  round: string;
  choice: GuidedChoice;
};

const pulseLabels: Record<keyof GuidedPulse, string> = {
  trust: 'Confiança',
  clarity: 'Clareza',
  readiness: 'Prontidão',
  resistance: 'Resistência',
};

const choiceOrders = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
  [1, 0, 2],
  [2, 1, 0],
] as const;

export default function InsideSalesPage() {
  const [scenarioId, setScenarioId] = useState<SalesScenarioId>('concorrente');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<GuidedChoice | null>(null);
  const [pulse, setPulse] = useState<GuidedPulse>(() => initialGuidedPulse());
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<ChoiceHistory[]>([]);
  const [prospectMessage, setProspectMessage] = useState('');
  const [leadOpen, setLeadOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [accessGranted, setAccessGranted] = useState(false);
  const viewed = useRef(false);
  const resultRef = useRef<HTMLElement>(null);

  const scenario = useMemo(() => guidedSalesScenarios.find(item => item.id === scenarioId)!, [scenarioId]);
  const round = scenario.rounds[roundIndex];
  const result = useMemo(() => guidedResult(score * 5, pulse), [score, pulse]);
  const orderedChoices = useMemo(() => {
    const scenarioOffset = guidedSalesScenarios.findIndex(item => item.id === scenarioId);
    const order = choiceOrders[(roundIndex + Math.max(0, scenarioOffset)) % choiceOrders.length];
    return order.map(index => round.choices[index]);
  }, [round, roundIndex, scenarioId]);

  useEffect(() => {
    attribution();
    const view = () => { if (!viewed.current) viewed.current = trackTool('tool_view', 'inside-sales'); };
    view();
    window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);

  useEffect(() => {
    if (!accessOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccessOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [accessOpen]);

  useEffect(() => {
    if (!finished) return;
    window.setTimeout(() => {
      resultRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) resultRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      trackTool('tool_result_view', 'inside-sales');
    }, 0);
  }, [finished]);

  const start = () => {
    setStarted(true);
    setFinished(false);
    setRoundIndex(0);
    setSelectedChoice(null);
    setPulse(initialGuidedPulse());
    setScore(0);
    setHistory([]);
    setProspectMessage(scenario.opening);
    setLeadOpen(false);
    setAccessOpen(false);
    trackTool('tool_start', 'inside-sales');
  };

  const requestStart = () => {
    if (accessGranted) {
      start();
      return;
    }
    setAccessOpen(true);
    trackTool('tool_lead_open', 'inside-sales');
  };

  const reset = () => {
    setStarted(false);
    setFinished(false);
    setRoundIndex(0);
    setSelectedChoice(null);
    setPulse(initialGuidedPulse());
    setScore(0);
    setHistory([]);
    setProspectMessage('');
    setLeadOpen(false);
    setAccessOpen(false);
  };

  const choose = (choice: GuidedChoice) => {
    if (selectedChoice || finished) return;
    setSelectedChoice(choice);
    setPulse(current => applyGuidedDelta(current, choice.delta));
    setScore(current => current + choice.score);
    setHistory(current => [...current, { round: round.title, choice }]);
    setProspectMessage(choice.reply);
  };

  const next = () => {
    if (!selectedChoice) return;
    if (roundIndex >= scenario.rounds.length - 1) {
      setFinished(true);
      setSelectedChoice(null);
      return;
    }
    setRoundIndex(current => current + 1);
    setSelectedChoice(null);
  };

  const deltaText = (choice: GuidedChoice) => (Object.keys(choice.delta) as Array<keyof GuidedPulse>)
    .filter(key => choice.delta[key])
    .map(key => `${pulseLabels[key]} ${(choice.delta[key] ?? 0) > 0 ? '+' : ''}${choice.delta[key]}`)
    .join(' · ');

  return <ToolShell toolId="inside-sales">
    <Breadcrumb toolId="inside-sales" />

    <header className="growth-intro inside-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB <span>05 / VENDAS</span></p>
      <h1>Simulador de Inside Sales<span>Treinamento guiado de vendas, discovery, objeções e tomada de decisão comercial.</span></h1>
      <p>Treine Inside Sales sem escrever respostas. Escolha como você conduziria cada momento da conversa, veja a reação do prospect e acompanhe o impacto da sua decisão em confiança, clareza, resistência e prontidão para avançar.</p>
    </header>

    {!started ? <section className="inside-setup growth-card" aria-labelledby="inside-setup-title">
      <div className="growth-section-label"><span>01</span><h2 id="inside-setup-title">Escolha um desafio comercial</h2><span className="growth-chip">Decision Sprint</span></div>
      <p>São cinco decisões rápidas. Em cada etapa, você escolhe entre três abordagens plausíveis. A resposta certa não é revelada antes da escolha: você aprende vendo a consequência no comportamento do prospect.</p>

      <div className="inside-scenario-grid" role="radiogroup" aria-label="Cenário de treinamento">
        {guidedSalesScenarios.map(item => <button
          key={item.id}
          type="button"
          role="radio"
          aria-checked={scenarioId === item.id}
          className={scenarioId === item.id ? 'inside-scenario is-selected' : 'inside-scenario'}
          onClick={() => setScenarioId(item.id)}
        >
          <span>DESAFIO</span>
          <strong>{item.title}</strong>
          <small>{item.persona}</small>
        </button>)}
      </div>

      <div className="inside-brief">
        <div><span>Prospect</span><strong>{scenario.persona}</strong><small>{scenario.company}</small></div>
        <div><span>Sua missão</span><strong>{scenario.objective}</strong></div>
      </div>

      <div className="inside-sprint-explainer">
        <div><b>01</b><span>Leia a situação</span></div>
        <div><b>02</b><span>Escolha uma decisão</span></div>
        <div><b>03</b><span>Veja a consequência</span></div>
        <div><b>04</b><span>Complete o mapa da conversa</span></div>
      </div>

      <div className="inside-start"><button type="button" className="growth-button" onClick={requestStart}>Começar desafio · ~3 min <span aria-hidden="true">↗</span></button></div>
      <p className="growth-local">O acesso é liberado após nome, e-mail, WhatsApp e consentimento. Não pedimos empresa.</p>
    </section> : !finished ? <div className="inside-guided-layout">
      <section className="growth-card inside-guided-stage" aria-labelledby="inside-round-title">
        <div className="inside-progress-head">
          <div><span>DECISÃO {roundIndex + 1} DE {scenario.rounds.length}</span><h2 id="inside-round-title">{round.title}</h2><p>{round.objective}</p></div>
          <strong>{Math.round(((roundIndex + (selectedChoice ? 1 : 0)) / scenario.rounds.length) * 100)}%</strong>
        </div>
        <div className="inside-progress-track"><i style={{ width: `${((roundIndex + (selectedChoice ? 1 : 0)) / scenario.rounds.length) * 100}%` }} /></div>

        <div className="inside-prospect-card">
          <span>PROSPECT · {scenario.persona}</span>
          <p>“{prospectMessage}”</p>
        </div>

        {!selectedChoice ? <>
          <div className="inside-choice-title"><span>O que você faria agora?</span><small>Escolha uma opção. Não há edição nem resposta aberta.</small></div>
          <div className="inside-decision-grid">
            {orderedChoices.map((choice, index) => <button key={choice.id} type="button" onClick={() => choose(choice)}>
              <b>{String.fromCharCode(65 + index)}</b>
              <span>{choice.text}</span>
            </button>)}
          </div>
        </> : <div className="inside-consequence" aria-live="polite">
          <div className={`inside-consequence-badge is-${selectedChoice.label.toLowerCase()}`}>{selectedChoice.label}</div>
          <h3>O que essa escolha provocou</h3>
          <p className="inside-consequence-delta">{deltaText(selectedChoice)}</p>
          <p>{selectedChoice.why}</p>
          <div className="inside-coach-note"><span>COACH</span><strong>{selectedChoice.coach}</strong></div>
          <div className="inside-reaction"><span>REAÇÃO DO PROSPECT</span><p>“{selectedChoice.reply}”</p></div>
          <button type="button" className="growth-button" onClick={next}>{roundIndex === scenario.rounds.length - 1 ? 'Ver diagnóstico final' : 'Próxima decisão'} <span aria-hidden="true">↗</span></button>
        </div>}
      </section>

      <aside className="growth-card inside-pulse" aria-labelledby="inside-pulse-title">
        <div className="growth-section-label"><span>02</span><h2 id="inside-pulse-title">Pulso da conversa</h2></div>
        <p>O prospect muda conforme suas decisões. O objetivo não é “zerar resistência”, mas construir contexto suficiente para avançar.</p>
        <div className="inside-pulse-grid">
          {(Object.keys(pulse) as Array<keyof GuidedPulse>).map(key => <div key={key} className={key === 'resistance' ? 'is-resistance' : ''}>
            <span><strong>{pulseLabels[key]}</strong><b>{pulse[key]}</b></span>
            <div><i style={{ width: `${pulse[key]}%` }} /></div>
          </div>)}
        </div>
        <div className="inside-mini-map">
          {scenario.rounds.map((item, index) => <span key={item.title} className={index < roundIndex || (index === roundIndex && selectedChoice) ? 'is-done' : index === roundIndex ? 'is-current' : ''}>{index + 1}</span>)}
        </div>
      </aside>
    </div> : <section ref={resultRef} tabIndex={-1} className="growth-card inside-debrief inside-guided-result" aria-labelledby="inside-result-title">
      <div className="growth-section-label"><span>03</span><h2 id="inside-result-title">Diagnóstico da conversa</h2><span className="growth-chip">5 decisões</span></div>
      <div className="inside-result-hero">
        <div><span>Score</span><strong>{result.normalized}<small>/100</small></strong></div>
        <div><span>Seu perfil nesta rodada</span><strong>{result.profile}</strong><p>{result.recommendation}</p></div>
      </div>

      <div className="inside-result-pulse">
        {(Object.keys(pulse) as Array<keyof GuidedPulse>).map(key => <div key={key}><span>{pulseLabels[key]}</span><strong>{pulse[key]}</strong></div>)}
      </div>

      <div className="inside-decision-history">
        <h3>Mapa das suas decisões</h3>
        {history.map((item, index) => <div key={`${item.round}-${index}`}>
          <b>{index + 1}</b>
          <div><span>{item.round}</span><strong>{item.choice.label}</strong><p>{item.choice.coach}</p></div>
          <em>+{item.choice.score}</em>
        </div>)}
      </div>

      <div className="inside-retry"><button type="button" className="growth-button" onClick={start}>Refazer este desafio <span aria-hidden="true">↗</span></button><button type="button" className="inside-link-button" onClick={reset}>Escolher outro cenário</button></div>
    </section>}

    {accessOpen && !accessGranted && <div className="inside-access-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setAccessOpen(false); }}>
      <section className="inside-access-modal" role="dialog" aria-modal="true" aria-labelledby="inside-access-title" aria-describedby="inside-access-description">
        <button type="button" className="inside-access-close" aria-label="Fechar" onClick={() => setAccessOpen(false)}>×</button>
        <div className="inside-access-glow" aria-hidden="true" />
        <div className="inside-access-copy">
          <span className="inside-access-chip">ACESSO GRATUITO · ~3 MIN</span>
          <h2 id="inside-access-title">Seu desafio está pronto.</h2>
          <p id="inside-access-description">Preencha três dados para liberar o Decision Sprint. Você recebe acesso imediato e suas decisões no simulador continuam privadas.</p>
          <div className="inside-access-benefits" aria-label="Benefícios do treinamento">
            <span><b>01</b> 5 decisões guiadas</span>
            <span><b>02</b> Reação do prospect</span>
            <span><b>03</b> Diagnóstico instantâneo</span>
          </div>
        </div>
        <div className="inside-access-form-shell">
          <LeadForm tool="inside-sales" accessMode onSuccess={() => { setAccessGranted(true); start(); }} />
        </div>
        <p className="inside-access-privacy">Sem empresa, sem senha e sem respostas abertas. Você pode fechar com Esc.</p>
      </section>
    </div>}

    {finished && <section className="growth-lead growth-card inside-lead" aria-labelledby="inside-lead-title">
      <p className="growth-eyebrow">04 / PRÓXIMO PASSO</p>
      <h2 id="inside-lead-title">Treinar decisões ajuda. Estruturar o processo inteiro muda a operação.</h2>
      <p>A Cout Solutions pode revisar qualificação, CRM, cadência, passagem SDR → closer e critérios de avanço para transformar boas conversas em um processo comercial mensurável.</p>
      {leadOpen ? <LeadForm tool="inside-sales" /> : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open', 'inside-sales'); }}>Quero revisar meu processo comercial <span aria-hidden="true">↗</span></button>}
    </section>}

    <section className="growth-guide inside-guide">
      <div className="growth-guide-title">
        <p className="growth-eyebrow">GUIA DE INSIDE SALES</p>
        <h2>Treinamento de vendas para Inside Sales: pratique decisões, veja consequências e repita.</h2>
        <nav aria-label="Conteúdo do guia de Inside Sales"><a href="#o-que-e-inside-sales">O que é Inside Sales</a><a href="#simulador-vendas">Simulador de vendas</a><a href="#role-play-vendas">Role play de vendas</a><a href="#treinamento-sdr">Treinamento de SDR</a><a href="#discovery-vendas">Discovery</a><a href="#objecoes-vendas">Objeções</a><a href="#faq-inside-sales">Perguntas frequentes</a><a href="#inside-content">Aprofunde</a></nav>
      </div>
      <div className="growth-guide-content">
        <article id="o-que-e-inside-sales"><h2>O que é Inside Sales?</h2><p>Inside Sales é um modelo comercial conduzido remotamente por telefone, videoconferência, e-mail, WhatsApp e outros canais digitais. Em operações consultivas, o vendedor precisa entender contexto, problema, impacto, processo decisório e próximo passo — não apenas executar grande volume de chamadas.</p></article>
        <article id="simulador-vendas"><h2>Simulador de vendas para Inside Sales: o que treinar?</h2><p>Um simulador de vendas permite praticar situações comerciais antes de uma call real. Aqui, o treino é guiado por decisões: você escolhe a abordagem mais adequada, observa a reação do prospect e entende como confiança, clareza, resistência e prontidão mudam ao longo da conversa.</p></article>
        <article id="role-play-vendas"><h2>Como funciona um role play de vendas guiado?</h2><p>Em vez de exigir uma resposta aberta, o role play guiado apresenta alternativas plausíveis de condução. O aprendizado acontece pela comparação entre consequência e intenção: uma opção pode parecer comercialmente correta, mas produzir mais resistência por estar adiantada no processo.</p></article>
        <article id="treinamento-sdr"><h2>Treinamento de SDR: como praticar Inside Sales?</h2><p>Uma rotina de treinamento pode alternar cenários como lead inbound, prospect com fornecedor, objeção de preço, falta de prioridade, ausência do decisor e restrição de orçamento. O foco deve estar na qualidade da decisão comercial, não em decorar frases prontas.</p></article>
        <article id="discovery-vendas"><h2>Perguntas de discovery em vendas: o que investigar?</h2><p>Boas perguntas de discovery ajudam o prospect a explicar situação atual, problema, impacto, prioridade e processo decisório. A sequência importa: pedir orçamento ou proposta cedo demais costuma produzir menos contexto e mais resistência.</p></article>
        <article id="objecoes-vendas"><h2>Como treinar objeções de vendas?</h2><p>Objeções como “está caro”, “já temos fornecedor” e “não é prioridade” podem esconder preocupações diferentes. O treino deve desenvolver a capacidade de reconhecer a objeção, investigar sua causa e só então responder com valor, evidência ou próximo passo.</p></article>
        <article><h2>Como medir se o treino está melhorando a venda?</h2><p>O score do simulador serve para aprendizado, não para substituir métricas reais. No CRM, acompanhe conversões entre etapas, tempo de ciclo, qualidade das oportunidades e motivos de perda. A <a href="/ferramentas/calculadora-funil-de-vendas">Calculadora de Funil de Vendas</a> ajuda a transformar taxas em volume necessário; a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a> conecta aquisição ao custo por cliente.</p></article>
        <section id="faq-inside-sales" className="growth-faq"><h2>Perguntas frequentes sobre Inside Sales e role play</h2>{insideSalesFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <section id="inside-content" className="growth-faq" aria-labelledby="inside-content-title"><h2 id="inside-content-title">Conteúdos para aprofundar Inside Sales</h2><p>Continue o treino com guias práticos sobre operação comercial, SDR e discovery.</p><ul><li><a href="/insights/inside-sales-o-que-e-como-funciona">Inside Sales: o que é, como funciona e como estruturar uma operação</a></li><li><a href="/insights/como-treinar-sdr-com-role-play">Como treinar SDR com role play de vendas</a></li><li><a href="/insights/perguntas-de-discovery-em-vendas">Perguntas de discovery em vendas: roteiro para qualificar oportunidades</a></li></ul></section>
      </div>
    </section>
  </ToolShell>;
}
