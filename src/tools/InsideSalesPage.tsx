import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import LeadForm from './LeadForm';
import { insideSalesFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import {
  analyzeSalesMessage,
  applySalesDeltas,
  buildSalesDebrief,
  emptySalesScores,
  insideSalesScenarios,
  salesDimensionLabels,
  type SalesCoachMode,
  type SalesDifficulty,
  type SalesScenarioId,
  type SalesScores,
  type SalesTurnAnalysis,
} from './inside-sales';

type ChatMessage = { role: 'prospect' | 'seller'; text: string };

const MAX_TURNS = 6;

export default function InsideSalesPage() {
  const [scenarioId, setScenarioId] = useState<SalesScenarioId>('concorrente');
  const [difficulty, setDifficulty] = useState<SalesDifficulty>('normal');
  const [coachMode, setCoachMode] = useState<SalesCoachMode>('guiado');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [draft, setDraft] = useState('');
  const [turn, setTurn] = useState(0);
  const [scores, setScores] = useState<SalesScores>(() => emptySalesScores());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [analyses, setAnalyses] = useState<SalesTurnAnalysis[]>([]);
  const [leadOpen, setLeadOpen] = useState(false);
  const viewed = useRef(false);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const debriefRef = useRef<HTMLElement>(null);

  const scenario = useMemo(() => insideSalesScenarios.find(item => item.id === scenarioId)!, [scenarioId]);
  const debrief = useMemo(() => buildSalesDebrief(scores), [scores]);
  const criticalMoment = analyses.find(item => item.critical)?.critical ?? null;

  useEffect(() => {
    attribution();
    const view = () => { if (!viewed.current) viewed.current = trackTool('tool_view', 'inside-sales'); };
    view();
    window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);

  useEffect(() => {
    if (!finished) return;
    window.setTimeout(() => {
      debriefRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) debriefRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      trackTool('tool_result_view', 'inside-sales');
    }, 0);
  }, [finished]);

  const startSession = () => {
    setStarted(true);
    setFinished(false);
    setTurn(0);
    setScores(emptySalesScores());
    setAnalyses([]);
    setMessages([{ role: 'prospect', text: scenario.opening }]);
    setDraft('');
    setLeadOpen(false);
    trackTool('tool_start', 'inside-sales');
    window.setTimeout(() => composerRef.current?.focus(), 0);
  };

  const resetSession = () => {
    setStarted(false);
    setFinished(false);
    setTurn(0);
    setScores(emptySalesScores());
    setAnalyses([]);
    setMessages([]);
    setDraft('');
    setLeadOpen(false);
  };

  const finishSession = () => {
    if (turn < 2) return;
    setFinished(true);
    setLeadOpen(false);
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!started || finished) return;
    const text = draft.trim();
    if (text.length < 3) return;

    const analysis = analyzeSalesMessage({ text, turn, scenario, difficulty, scores });
    const nextScores = applySalesDeltas(scores, analysis.deltas);
    const nextTurn = turn + 1;

    setMessages(current => [...current, { role: 'seller', text }, { role: 'prospect', text: analysis.prospectReply }]);
    setAnalyses(current => [...current, analysis]);
    setScores(nextScores);
    setTurn(nextTurn);
    setDraft('');

    if (analysis.advanced || nextTurn >= MAX_TURNS) {
      setFinished(true);
    } else {
      window.setTimeout(() => composerRef.current?.focus(), 0);
    }
  };

  return <ToolShell toolId="inside-sales">
    <Breadcrumb toolId="inside-sales" />

    <header className="growth-intro inside-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB <span>05 / VENDAS</span></p>
      <h1>Simulador de Inside Sales<span>Treinamento de vendas para SDR, discovery, objeções e role play interativo.</span></h1>
      <p>Use este simulador de vendas para praticar conversas de Inside Sales com um prospect adaptativo, treinar SDRs e closers, receber um scorecard por competência e descobrir qual pergunta faria mais diferença na próxima call. O treino acontece no navegador e o texto digitado não é enviado para a Cout Solutions.</p>
    </header>

    {!started ? <section className="inside-setup growth-card" aria-labelledby="inside-setup-title">
      <div className="growth-section-label"><span>01</span><h2 id="inside-setup-title">Escolha o cenário</h2><span className="growth-chip">Role play gratuito</span></div>
      <p>O simulador reage ao tipo de pergunta, à escuta, à qualificação, à conexão com valor, ao tratamento de objeções e ao momento do próximo passo. Não existe frase mágica: o objetivo é treinar raciocínio comercial.</p>

      <div className="inside-scenario-grid" role="radiogroup" aria-label="Cenário de treinamento">
        {insideSalesScenarios.map(item => <button
          key={item.id}
          type="button"
          role="radio"
          aria-checked={scenarioId === item.id}
          className={scenarioId === item.id ? 'inside-scenario is-selected' : 'inside-scenario'}
          onClick={() => setScenarioId(item.id)}
        >
          <span>{item.stage}</span>
          <strong>{item.title}</strong>
          <small>{item.persona}</small>
        </button>)}
      </div>

      <div className="inside-config-grid">
        <label>Dificuldade
          <select value={difficulty} onChange={event => setDifficulty(event.target.value as SalesDifficulty)}>
            <option value="normal">Normal · prospect colaborativo</option>
            <option value="desafiador">Desafiador · mais resistência</option>
          </select>
        </label>
        <label>Modo de feedback
          <select value={coachMode} onChange={event => setCoachMode(event.target.value as SalesCoachMode)}>
            <option value="guiado">Treino guiado · feedback a cada fala</option>
            <option value="cego">Prova cega · feedback só no final</option>
          </select>
        </label>
      </div>

      <div className="inside-brief">
        <div><span>Prospect</span><strong>{scenario.persona}</strong><small>{scenario.company}</small></div>
        <div><span>Seu objetivo</span><strong>{scenario.objective}</strong></div>
      </div>

      <div className="inside-start"><button type="button" className="growth-button" onClick={startSession}>Iniciar role play <span aria-hidden="true">↗</span></button></div>
      <p className="growth-local">Sem cadastro para treinar. Suas respostas ficam somente nesta sessão do navegador.</p>
    </section> : <div className="inside-training-grid">
      <section className="growth-card inside-chat" aria-labelledby="inside-chat-title">
        <div className="growth-section-label"><span>01</span><h2 id="inside-chat-title">Conversa simulada</h2><span className="growth-chip">{turn}/{MAX_TURNS} falas</span></div>
        <div className="inside-session-meta"><strong>{scenario.persona}</strong><span>{scenario.title}</span><span>{difficulty === 'desafiador' ? 'Desafiador' : 'Normal'}</span></div>

        <div className="inside-thread" aria-live="polite">
          {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`inside-message ${message.role}`}>
            <span>{message.role === 'prospect' ? 'PROSPECT' : 'VOCÊ'}</span>
            <p>{message.text}</p>
          </div>)}
        </div>

        {!finished && <form className="inside-composer" onSubmit={send}>
          <label htmlFor="inside-response">Sua resposta</label>
          <textarea ref={composerRef} id="inside-response" value={draft} onChange={event => setDraft(event.target.value)} maxLength={1200} rows={4} placeholder="Responda como faria em uma call real. Prefira uma ideia ou pergunta por vez." />
          <div><span>{draft.length}/1200</span><button className="growth-button" type="submit" disabled={draft.trim().length < 3}>Enviar resposta <span aria-hidden="true">↗</span></button></div>
        </form>}

        <div className="inside-session-actions">
          {!finished && <button type="button" className="inside-link-button" onClick={finishSession} disabled={turn < 2}>Encerrar e ver diagnóstico</button>}
          <button type="button" className="inside-link-button" onClick={resetSession}>Trocar cenário</button>
        </div>
      </section>

      <aside className="growth-card inside-coach" aria-labelledby="inside-coach-title">
        <div className="growth-section-label"><span>02</span><h2 id="inside-coach-title">Coach de call</h2></div>
        {coachMode === 'cego' && !finished ? <div className="inside-blind"><span aria-hidden="true">◎</span><h3>Prova cega ativa</h3><p>O score e o feedback ficam ocultos até você encerrar o treino. Conduza a conversa sem procurar a resposta “certa”.</p></div> : <>
          <div className="inside-scoreboard">
            {(Object.keys(scores) as Array<keyof SalesScores>).map(key => <div key={key}>
              <span><strong>{salesDimensionLabels[key]}</strong><b>{scores[key]}</b></span>
              <div className="inside-score-track"><i style={{ width: `${scores[key]}%` }} /></div>
            </div>)}
          </div>
          {analyses.length > 0 ? <div className="inside-live-feedback"><span>Feedback da última fala</span><p>{analyses.at(-1)!.feedback}</p>{analyses.at(-1)!.signals.length > 0 && <small>Sinais detectados: {analyses.at(-1)!.signals.join(' · ')}</small>}</div> : <div className="inside-live-feedback"><span>Como o score funciona</span><p>Faça perguntas abertas, demonstre escuta, qualifique decisão, conecte impacto, investigue objeções e só então proponha um próximo passo.</p></div>}
        </>}
      </aside>
    </div>}

    {finished && <section ref={debriefRef} tabIndex={-1} className="growth-card inside-debrief" aria-labelledby="inside-debrief-title">
      <div className="growth-section-label"><span>03</span><h2 id="inside-debrief-title">Debrief da conversa</h2><span className="growth-chip">{turn} falas analisadas</span></div>
      <div className="inside-debrief-hero"><div><span>Score geral</span><strong>{debrief.overall}<small>/100</small></strong></div><div><span>Maior força</span><strong>{debrief.strongestLabel}</strong><p>Foi a competência com mais evidências positivas nesta conversa.</p></div><div><span>Maior oportunidade</span><strong>{debrief.weakestLabel}</strong><p>É onde uma próxima repetição pode ser mais deliberada.</p></div></div>

      <div className="inside-debrief-grid">
        <div><h3>Próxima pergunta recomendada</h3><blockquote>“{debrief.nextQuestion}”</blockquote><p>Use como referência de raciocínio, não como script obrigatório. Adapte ao contexto real do prospect.</p></div>
        <div><h3>Momento crítico</h3><p>{criticalMoment ?? 'Nenhum alerta crítico foi detectado. Revise principalmente a competência com menor score para tornar a próxima tentativa mais consistente.'}</p><p className="growth-muted">O diagnóstico é heurístico: ele identifica sinais do texto, não intenção humana, tom de voz ou contexto completo de uma call real.</p></div>
      </div>

      <div className="inside-retry"><button type="button" className="growth-button" onClick={startSession}>Refazer este cenário <span aria-hidden="true">↗</span></button><button type="button" className="inside-link-button" onClick={resetSession}>Escolher outro cenário</button></div>
    </section>}

    {finished && <section className="growth-lead growth-card inside-lead" aria-labelledby="inside-lead-title">
      <p className="growth-eyebrow">04 / PRÓXIMO PASSO</p>
      <h2 id="inside-lead-title">Treinar ajuda. Estruturar o processo inteiro muda a operação.</h2>
      <p>A Cout Solutions pode revisar qualificação, CRM, cadência, passagem SDR → closer e critérios de avanço para transformar boas conversas em um processo comercial mensurável.</p>
      {leadOpen ? <LeadForm tool="inside-sales" /> : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open', 'inside-sales'); }}>Quero revisar meu processo comercial <span aria-hidden="true">↗</span></button>}
    </section>}

    <section className="growth-guide inside-guide">
      <div className="growth-guide-title">
        <p className="growth-eyebrow">GUIA DE INSIDE SALES</p>
        <h2>Treinamento de vendas para Inside Sales: pratique, receba feedback e repita.</h2>
        <nav aria-label="Conteúdo do guia de Inside Sales"><a href="#o-que-e-inside-sales">O que é Inside Sales</a><a href="#simulador-vendas">Simulador de vendas</a><a href="#role-play-vendas">Role play de vendas</a><a href="#treinamento-sdr">Treinamento de SDR</a><a href="#discovery-vendas">Perguntas de discovery</a><a href="#objecoes-vendas">Objeções de vendas</a><a href="#inside-field">Inside Sales x Field Sales</a><a href="#faq-inside-sales">Perguntas frequentes</a></nav>
      </div>
      <div className="growth-guide-content">
        <article id="o-que-e-inside-sales"><h2>O que é Inside Sales?</h2><p>Inside Sales é um modelo comercial conduzido remotamente por telefone, videoconferência, e-mail, WhatsApp e outros canais digitais. Em vez de depender de visitas presenciais, o processo organiza prospecção, qualificação, discovery, proposta, follow-up e fechamento com apoio de CRM e dados.</p><p>Inside Sales não é sinônimo de telemarketing. Em operações consultivas, o vendedor precisa entender contexto, problema, impacto, processo decisório e próximo passo — não apenas executar grande volume de chamadas.</p></article>

        <article id="simulador-vendas"><h2>Simulador de vendas para Inside Sales: o que treinar?</h2><p>Um simulador de vendas permite praticar situações comerciais antes de uma call real. Em Inside Sales, ele pode ser usado por SDRs, BDRs, closers e vendedores consultivos para repetir discovery, qualificação, objeções, proposta de valor e definição do próximo passo.</p><p>O objetivo não é decorar respostas. É transformar o treinamento de vendas em repetição deliberada: escolher um cenário, conduzir a conversa, receber feedback, identificar a competência mais fraca e tentar novamente com uma decisão diferente.</p></article>

        <article id="role-play-vendas"><h2>Como funciona um role play de vendas?</h2><p>Role play de vendas é um treino em que uma pessoa ou simulador assume o papel do prospect e o vendedor pratica situações que encontrará em conversas reais. O valor está na repetição: testar uma abordagem, receber feedback, refazer a conversa e comparar a qualidade da decisão comercial.</p><p>Este simulador de vendas não procura uma frase perfeita. Ele observa sinais do texto e pontua seis dimensões: discovery, escuta, qualificação, valor, objeções e próximo passo. O objetivo é tornar o raciocínio visível para que o vendedor saiba o que treinar.</p></article>

        <article id="treinamento-sdr"><h2>Treinamento de vendas para SDR: como praticar Inside Sales?</h2><p>Um treinamento de SDR deve separar atividade de habilidade. Quantidade de contatos, taxa de resposta e reuniões agendadas são métricas operacionais; já a capacidade de formular boas perguntas, reconhecer contexto, qualificar e transferir uma oportunidade com informação útil exige treino deliberado.</p><p>Uma rotina prática pode alternar cenários: lead inbound, prospect com concorrente, objeção de preço, falta de prioridade e ausência do decisor. Depois de cada role play, escolha uma ou duas competências para repetir — não tente corrigir tudo ao mesmo tempo.</p></article>

        <article id="discovery-vendas"><h2>Perguntas de discovery em vendas: o que investigar?</h2><p>Boas perguntas de discovery ajudam o prospect a explicar a situação atual e permitem que o vendedor entenda antes de prescrever. Explore processo, dificuldade, impacto, prioridade, resultado esperado e quem participa da decisão.</p><div className="growth-method"><h3>Exemplos para adaptar</h3><p>“Como esse processo funciona hoje?” · “Onde ele costuma quebrar?” · “O que acontece quando esse problema continua?” · “Quem mais é impactado?” · “Como essa decisão costuma acontecer?”</p></div><p>Evite empilhar perguntas. Uma pergunta clara, seguida de escuta e aprofundamento, normalmente produz mais contexto do que um questionário inteiro em uma única fala.</p></article>

        <article id="objecoes-vendas"><h2>Como treinar objeções de vendas?</h2><p>Objeções como “está caro”, “já temos fornecedor” e “não é prioridade” podem representar preocupações diferentes. Responder imediatamente com defesa, desconto ou pressão pode atacar a frase e não a causa. Uma abordagem consultiva costuma reconhecer a preocupação e investigar o que realmente pesa na decisão.</p><p>Treine especialmente a passagem entre ouvir e perguntar. Depois de entender a objeção, conecte a resposta ao impacto que o próprio prospect reconheceu. Esse encadeamento é mais útil do que memorizar dezenas de respostas prontas.</p></article>

        <article id="inside-field"><h2>Inside Sales x Field Sales x telemarketing</h2><div className="growth-table-wrap"><table><thead><tr><th>Modelo</th><th>Como opera</th><th>Foco do treinamento</th></tr></thead><tbody><tr><td>Inside Sales</td><td>Processo comercial remoto, frequentemente consultivo e apoiado por CRM.</td><td>Discovery, qualificação, objeções, condução e próximos passos.</td></tr><tr><td>Field Sales</td><td>Venda com etapas presenciais e maior dependência de deslocamento.</td><td>Reuniões presenciais, negociação, relacionamento e contexto de campo.</td></tr><tr><td>Telemarketing</td><td>Operação normalmente orientada a grande volume de contatos e scripts.</td><td>Execução, clareza, produtividade e aderência ao fluxo definido.</td></tr></tbody></table></div><p>Na prática, empresas podem combinar modelos. O desenho adequado depende de ticket, complexidade, ciclo de venda, ICP e custo de atendimento.</p></article>

        <article><h2>Como medir se o treino está melhorando a venda?</h2><p>O score do simulador serve para treino, não para substituir métricas reais. No CRM, acompanhe conversões entre etapas, tempo de ciclo, qualidade das oportunidades e motivos de perda. A <a href="/ferramentas/calculadora-funil-de-vendas">Calculadora de Funil de Vendas</a> ajuda a transformar essas taxas em volume necessário; a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a> conecta aquisição ao custo por cliente.</p></article>

        <section id="faq-inside-sales" className="growth-faq"><h2>Perguntas frequentes sobre Inside Sales e role play</h2>{insideSalesFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      </div>
    </section>
  </ToolShell>;
}
