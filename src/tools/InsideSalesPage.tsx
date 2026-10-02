import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import LeadForm from './LeadForm';
import { insideSalesFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import {
  analyzeSalesMessage,
  applySalesDeltas,
  buildSalesDebrief,
  emptyProspectState,
  emptySalesScores,
  insideSalesScenarios,
  prospectStateLabels,
  questionCategoryLabels,
  salesDimensionLabels,
  type ProspectState,
  type QuestionCategory,
  type SalesCoachMode,
  type SalesDifficulty,
  type SalesScenario,
  type SalesScenarioId,
  type SalesScores,
  type SalesTurnAnalysis,
} from './inside-sales';
import {
  evaluateGuidedConstruction,
  guidedStudyModules,
  type GuidedStudyModuleId,
} from './inside-sales-study';

type ChatMessage = { role: 'prospect' | 'seller'; text: string };
type ExperienceMode = 'roleplay' | 'study';

const MAX_TURNS = 7;
const visibleStateKeys: Array<keyof ProspectState> = ['trust', 'resistance', 'painClarity', 'nextStepReadiness'];

export default function InsideSalesPage() {
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>('roleplay');
  const [scenarioId, setScenarioId] = useState<SalesScenarioId>('concorrente');
  const [difficulty, setDifficulty] = useState<SalesDifficulty>('normal');
  const [coachMode, setCoachMode] = useState<SalesCoachMode>('guiado');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [draft, setDraft] = useState('');
  const [turn, setTurn] = useState(0);
  const [scores, setScores] = useState<SalesScores>(() => emptySalesScores());
  const [prospectState, setProspectState] = useState<ProspectState>(() => emptyProspectState(insideSalesScenarios[0]));
  const [stateHistory, setStateHistory] = useState<ProspectState[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [analyses, setAnalyses] = useState<SalesTurnAnalysis[]>([]);
  const [unlockedInfoKeys, setUnlockedInfoKeys] = useState<string[]>([]);
  const [categoryHistory, setCategoryHistory] = useState<QuestionCategory[]>([]);
  const [leadOpen, setLeadOpen] = useState(false);
  const [selectedStudyModuleId, setSelectedStudyModuleId] = useState<GuidedStudyModuleId>('discovery');
  const [activeStudyModuleId, setActiveStudyModuleId] = useState<GuidedStudyModuleId | null>(null);
  const [identifyChoice, setIdentifyChoice] = useState('');
  const [constructionDraft, setConstructionDraft] = useState('');
  const [constructionResult, setConstructionResult] = useState<ReturnType<typeof evaluateGuidedConstruction> | null>(null);
  const viewed = useRef(false);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const debriefRef = useRef<HTMLElement>(null);

  const scenario = useMemo(() => insideSalesScenarios.find(item => item.id === scenarioId)!, [scenarioId]);
  const studyModule = useMemo(() => guidedStudyModules.find(item => item.id === selectedStudyModuleId)!, [selectedStudyModuleId]);
  const activeStudyModule = useMemo(() => guidedStudyModules.find(item => item.id === activeStudyModuleId) ?? null, [activeStudyModuleId]);
  const debrief = useMemo(() => buildSalesDebrief(scores, prospectState, analyses), [scores, prospectState, analyses]);
  const criticalMoment = useMemo(() => [...analyses].reverse().find(item => item.critical)?.critical ?? null, [analyses]);
  const initialProspectState = stateHistory[0] ?? scenario.initialState;
  const selectedIdentifyOption = studyModule.identifyOptions.find(option => option.id === identifyChoice);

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

  const startSession = (targetScenario: SalesScenario = scenario, guidedModuleId: GuidedStudyModuleId | null = null) => {
    const initial = emptyProspectState(targetScenario);
    setScenarioId(targetScenario.id);
    setActiveStudyModuleId(guidedModuleId);
    setStarted(true);
    setFinished(false);
    setTurn(0);
    setScores(emptySalesScores());
    setProspectState(initial);
    setStateHistory([initial]);
    setAnalyses([]);
    setUnlockedInfoKeys([]);
    setCategoryHistory([]);
    setMessages([{ role: 'prospect', text: targetScenario.opening }]);
    setDraft('');
    setLeadOpen(false);
    trackTool('tool_start', 'inside-sales');
    window.setTimeout(() => composerRef.current?.focus(), 0);
  };

  const startGuidedPractice = () => {
    const target = insideSalesScenarios.find(item => item.id === studyModule.scenarioId)!;
    setCoachMode('guiado');
    startSession(target, studyModule.id);
  };

  const resetSession = () => {
    setStarted(false);
    setFinished(false);
    setTurn(0);
    setScores(emptySalesScores());
    setProspectState(emptyProspectState(scenario));
    setStateHistory([]);
    setAnalyses([]);
    setUnlockedInfoKeys([]);
    setCategoryHistory([]);
    setMessages([]);
    setDraft('');
    setLeadOpen(false);
    setActiveStudyModuleId(null);
  };

  const finishSession = () => {
    if (turn < 2) return;
    setFinished(true);
    setLeadOpen(false);
  };

  const selectStudyModule = (moduleId: GuidedStudyModuleId) => {
    setSelectedStudyModuleId(moduleId);
    setIdentifyChoice('');
    setConstructionDraft('');
    setConstructionResult(null);
    trackTool('tool_guide_open', 'inside-sales');
  };

  const evaluateConstruction = () => {
    const text = constructionDraft.trim();
    if (text.length < 10) return;
    setConstructionResult(evaluateGuidedConstruction(studyModule, text));
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!started || finished) return;
    const text = draft.trim();
    if (text.length < 3) return;

    const analysis = analyzeSalesMessage({
      text,
      turn,
      scenario,
      difficulty,
      scores,
      prospectState,
      previousCategories: categoryHistory,
      unlockedInfoKeys,
    });
    const nextScores = applySalesDeltas(scores, analysis.deltas);
    const nextTurn = turn + 1;

    setMessages(current => [...current, { role: 'seller', text }, { role: 'prospect', text: analysis.prospectReply }]);
    setAnalyses(current => [...current, analysis]);
    setScores(nextScores);
    setProspectState(analysis.nextState);
    setStateHistory(current => [...current, analysis.nextState]);
    setCategoryHistory(current => [...current, analysis.category]);
    if (analysis.unlockedInfoKey) setUnlockedInfoKeys(current => current.includes(analysis.unlockedInfoKey!) ? current : [...current, analysis.unlockedInfoKey!]);
    setTurn(nextTurn);
    setDraft('');

    if (analysis.advanced || nextTurn >= MAX_TURNS) {
      setFinished(true);
    } else {
      window.setTimeout(() => composerRef.current?.focus(), 0);
    }
  };

  const stateTrend = (key: keyof ProspectState) => prospectState[key] - initialProspectState[key];

  return <ToolShell toolId="inside-sales">
    <Breadcrumb toolId="inside-sales" />

    <header className="growth-intro inside-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB <span>05 / VENDAS</span></p>
      <h1>Simulador de Inside Sales<span>Treinamento de vendas para SDR, discovery, objeções e role play interativo.</span></h1>
      <p>Use este simulador de vendas para praticar conversas de Inside Sales com um prospect adaptativo, treinar SDRs e closers, receber um scorecard por competência e descobrir qual pergunta faria mais diferença na próxima call. O treino acontece no navegador e o texto digitado não é enviado para a Cout Solutions.</p>
    </header>

    {!started ? <section className="inside-setup growth-card" aria-labelledby="inside-setup-title">
      <div className="growth-section-label"><span>01</span><h2 id="inside-setup-title">Como você quer treinar?</h2><span className="growth-chip">Sales Trainer V2</span></div>
      <p>Escolha uma simulação livre para conduzir a call inteira ou use o estudo guiado para desenvolver uma competência específica antes de entrar no role play.</p>

      <div className="inside-mode-tabs" aria-label="Modo de treinamento">
        <button type="button" aria-pressed={experienceMode === 'roleplay'} className={experienceMode === 'roleplay' ? 'is-selected' : ''} onClick={() => setExperienceMode('roleplay')}><strong>Simulação livre</strong><span>Conduza uma conversa completa com prospect adaptativo.</span></button>
        <button type="button" aria-pressed={experienceMode === 'study'} className={experienceMode === 'study' ? 'is-selected' : ''} onClick={() => setExperienceMode('study')}><strong>Estudo guiado</strong><span>Aprenda → identifique → construa → aplique → debrief.</span></button>
      </div>

      {experienceMode === 'roleplay' ? <>
        <div className="inside-subheading"><span>CENÁRIO</span><h3>Escolha a situação comercial</h3></div>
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
              <option value="desafiador">Desafiador · informação mais protegida</option>
              <option value="executivo">Executivo · pouco tempo e alta resistência</option>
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

        <div className="inside-start"><button type="button" className="growth-button" onClick={() => startSession(scenario, null)}>Iniciar role play <span aria-hidden="true">↗</span></button></div>
      </> : <>
        <div className="inside-study-module-grid" role="radiogroup" aria-label="Competência para estudo guiado">
          {guidedStudyModules.map(module => <button key={module.id} type="button" role="radio" aria-checked={selectedStudyModuleId === module.id} className={selectedStudyModuleId === module.id ? 'is-selected' : ''} onClick={() => selectStudyModule(module.id)}><span>{module.shortTitle}</span><small>{module.principle}</small></button>)}
        </div>

        <div className="inside-study-panel">
          <div className="inside-study-head"><div><span>TRILHA GUIADA</span><h3>{studyModule.title}</h3><p>{studyModule.objective}</p></div><strong>5 etapas</strong></div>
          <div className="inside-study-steps"><span className="is-active">1 Aprender</span><span>2 Identificar</span><span>3 Construir</span><span>4 Aplicar</span><span>5 Debrief</span></div>

          <section className="inside-study-block">
            <span className="inside-study-kicker">01 · APRENDER</span>
            <h4>{studyModule.principle}</h4>
            <ul>{studyModule.learn.map(item => <li key={item}>{item}</li>)}</ul>
          </section>

          <section className="inside-study-block">
            <span className="inside-study-kicker">02 · IDENTIFICAR</span>
            <h4>{studyModule.identifyPrompt}</h4>
            <div className="inside-study-options">{studyModule.identifyOptions.map(option => <button key={option.id} type="button" className={identifyChoice === option.id ? 'is-selected' : ''} onClick={() => setIdentifyChoice(option.id)}><b>{option.id.toUpperCase()}</b><span>{option.text}</span></button>)}</div>
            {selectedIdentifyOption && <div className={selectedIdentifyOption.correct ? 'inside-study-feedback is-good' : 'inside-study-feedback is-warning'}><strong>{selectedIdentifyOption.correct ? 'Boa leitura.' : 'Revise a intenção.'}</strong><p>{selectedIdentifyOption.explanation}</p></div>}
          </section>

          <section className="inside-study-block">
            <span className="inside-study-kicker">03 · CONSTRUIR</span>
            <h4>{studyModule.constructPrompt}</h4>
            <textarea value={constructionDraft} onChange={event => { setConstructionDraft(event.target.value); setConstructionResult(null); }} rows={3} maxLength={700} placeholder="Escreva como você falaria em uma call real." />
            <div className="inside-study-build-actions"><span>{constructionDraft.length}/700</span><button type="button" className="inside-secondary-button" disabled={constructionDraft.trim().length < 10} onClick={evaluateConstruction}>Analisar formulação</button></div>
            {constructionResult && <div className={constructionResult.passed ? 'inside-study-feedback is-good' : 'inside-study-feedback is-warning'}><strong>{questionCategoryLabels[constructionResult.classification.category]} · {constructionResult.classification.qualityScore}/100</strong><p>{constructionResult.feedback}</p></div>}
          </section>

          <section className="inside-study-apply">
            <div><span>04 · APLICAR</span><h4>Leve a habilidade para uma conversa adaptativa.</h4><p>{studyModule.practiceGoal}</p></div>
            <button type="button" className="growth-button" disabled={!selectedIdentifyOption?.correct || !constructionResult?.passed} onClick={startGuidedPractice}>Aplicar no role play <span aria-hidden="true">↗</span></button>
          </section>
        </div>
      </>}
      <p className="growth-local">Sem cadastro para treinar. Suas respostas ficam somente nesta sessão do navegador.</p>
    </section> : <div className="inside-training-grid">
      <section className="growth-card inside-chat" aria-labelledby="inside-chat-title">
        <div className="growth-section-label"><span>01</span><h2 id="inside-chat-title">Conversa simulada</h2><span className="growth-chip">{turn}/{MAX_TURNS} falas</span></div>
        <div className="inside-session-meta"><strong>{scenario.persona}</strong><span>{scenario.title}</span><span>{difficulty === 'executivo' ? 'Executivo' : difficulty === 'desafiador' ? 'Desafiador' : 'Normal'}</span>{activeStudyModule && <span>Foco: {activeStudyModule.shortTitle}</span>}</div>
        {activeStudyModule && <div className="inside-focus-banner"><span>ESTUDO GUIADO · ETAPA 4</span><strong>{activeStudyModule.practiceGoal}</strong></div>}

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
        {coachMode === 'cego' && !finished ? <div className="inside-blind"><span aria-hidden="true">◎</span><h3>Prova cega ativa</h3><p>O score, o estado do prospect e o feedback ficam ocultos até você encerrar o treino.</p></div> : <>
          <div className="inside-scoreboard">
            {(Object.keys(scores) as Array<keyof SalesScores>).map(key => <div key={key}>
              <span><strong>{salesDimensionLabels[key]}</strong><b>{scores[key]}</b></span>
              <div className="inside-score-track"><i style={{ width: `${scores[key]}%` }} /></div>
            </div>)}
          </div>
          <div className="inside-state-panel">
            <span className="inside-state-title">Leitura do prospect</span>
            {visibleStateKeys.map(key => <div key={key} className={key === 'resistance' ? 'is-resistance' : ''}><span><strong>{prospectStateLabels[key]}</strong><b>{prospectState[key]}</b></span><div><i style={{ width: `${prospectState[key]}%` }} /></div></div>)}
          </div>
          {analyses.length > 0 ? <div className="inside-live-feedback"><span>Feedback da última fala</span><div className="inside-quality-row"><b>{questionCategoryLabels[analyses.at(-1)!.category]}</b><em className={`quality-${analyses.at(-1)!.qualityTier}`}>{analyses.at(-1)!.qualityTier} · {analyses.at(-1)!.qualityScore}/100</em></div><p>{analyses.at(-1)!.feedback}</p>{analyses.at(-1)!.signals.length > 0 && <small>Sinais: {analyses.at(-1)!.signals.join(' · ')}</small>}</div> : <div className="inside-live-feedback"><span>Como o motor funciona</span><p>O prospect reage à intenção, qualidade e timing da sua fala. Informações sensíveis só aparecem quando confiança, abertura e contexto são suficientes.</p></div>}
        </>}
      </aside>
    </div>}

    {finished && <section ref={debriefRef} tabIndex={-1} className="growth-card inside-debrief" aria-labelledby="inside-debrief-title">
      <div className="growth-section-label"><span>03</span><h2 id="inside-debrief-title">Debrief da conversa</h2><span className="growth-chip">{turn} falas analisadas</span></div>
      {activeStudyModule && <div className="inside-guided-complete"><span>ESTUDO GUIADO · ETAPA 5</span><strong>{activeStudyModule.shortTitle}</strong><p>Compare o diagnóstico com o objetivo da trilha: {activeStudyModule.practiceGoal}</p></div>}
      <div className="inside-debrief-hero"><div><span>Score geral</span><strong>{debrief.overall}<small>/100</small></strong></div><div><span>Maior força</span><strong>{debrief.strongestLabel}</strong><p>Foi a competência com mais evidências positivas nesta conversa.</p></div><div><span>Maior oportunidade</span><strong>{debrief.weakestLabel}</strong><p>É onde uma próxima repetição pode ser mais deliberada.</p></div></div>

      <div className="inside-state-summary">
        {visibleStateKeys.map(key => <div key={key}><span>{prospectStateLabels[key]}</span><strong>{initialProspectState[key]} <i aria-hidden="true">→</i> {prospectState[key]}</strong><small className={key === 'resistance' ? (stateTrend(key) <= 0 ? 'is-positive' : 'is-negative') : (stateTrend(key) >= 0 ? 'is-positive' : 'is-negative')}>{stateTrend(key) > 0 ? '+' : ''}{stateTrend(key)}</small></div>)}
      </div>

      <div className="inside-session-diagnostics"><div><span>Intervenções excelentes</span><strong>{debrief.excellentTurns}</strong></div><div><span>Informações pedidas cedo demais</span><strong>{debrief.blockedTurns}</strong></div><div><span>Intenções trabalhadas</span><strong>{debrief.categoriesCovered}</strong></div><div><span>Resultado do prospect</span><strong>{debrief.outcomeScore}</strong></div></div>

      <div className="inside-debrief-grid">
        <div><h3>Próxima pergunta recomendada</h3><blockquote>“{debrief.nextQuestion}”</blockquote><p>Use como referência de raciocínio, não como script obrigatório. Adapte ao contexto real do prospect.</p></div>
        <div><h3>Diagnóstico da sessão</h3><p>{debrief.diagnostic}</p>{criticalMoment && <p><strong>Momento crítico:</strong> {criticalMoment}</p>}<p className="growth-muted">O diagnóstico é determinístico e analisa estrutura textual, sequência e estado simulado. Ele não interpreta tom de voz, emoção real ou intenção humana completa.</p></div>
      </div>

      <div className="inside-retry"><button type="button" className="growth-button" onClick={() => startSession(scenario, activeStudyModuleId)}>Refazer este cenário <span aria-hidden="true">↗</span></button><button type="button" className="inside-link-button" onClick={resetSession}>{activeStudyModule ? 'Voltar ao estudo guiado' : 'Escolher outro cenário'}</button></div>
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

        <article id="role-play-vendas"><h2>Como funciona um role play de vendas?</h2><p>Role play de vendas é um treino em que uma pessoa ou simulador assume o papel do prospect e o vendedor pratica situações que encontrará em conversas reais. O valor está na repetição: testar uma abordagem, receber feedback, refazer a conversa e comparar a qualidade da decisão comercial.</p><p>Este simulador analisa intenção, especificidade, sequência e timing da intervenção. O prospect mantém estados de confiança, abertura, resistência, urgência, clareza da dor, percepção de valor e prontidão para avançar; informações mais sensíveis só são reveladas quando a condução cria contexto suficiente.</p></article>

        <article id="treinamento-sdr"><h2>Treinamento de vendas para SDR: como praticar Inside Sales?</h2><p>Um treinamento de SDR deve separar atividade de habilidade. Quantidade de contatos, taxa de resposta e reuniões agendadas são métricas operacionais; já a capacidade de formular boas perguntas, reconhecer contexto, qualificar e transferir uma oportunidade com informação útil exige treino deliberado.</p><p>Uma rotina prática pode alternar cenários: lead inbound, prospect com concorrente, objeção de preço, falta de prioridade e ausência do decisor. Depois de cada role play, escolha uma ou duas competências para repetir — não tente corrigir tudo ao mesmo tempo.</p></article>

        <article><h2>Como funciona o estudo guiado?</h2><p>A trilha usa cinco etapas: aprender o princípio, identificar uma boa intervenção, construir sua própria formulação, aplicar em uma conversa adaptativa e revisar o debrief. O objetivo é isolar uma competência por vez antes de exigir que o vendedor coordene discovery, escuta, qualificação, valor, objeções e avanço em uma call completa.</p></article>

        <article id="discovery-vendas"><h2>Perguntas de discovery em vendas: o que investigar?</h2><p>Boas perguntas de discovery ajudam o prospect a explicar a situação atual e permitem que o vendedor entenda antes de prescrever. Explore processo, dificuldade, impacto, prioridade, resultado esperado e quem participa da decisão.</p><div className="growth-method"><h3>Exemplos para adaptar</h3><p>“Como esse processo funciona hoje?” · “Onde ele costuma quebrar?” · “O que acontece quando esse problema continua?” · “Quem mais é impactado?” · “Como essa decisão costuma acontecer?”</p></div><p>Evite empilhar perguntas. Uma pergunta clara, seguida de escuta e aprofundamento, normalmente produz mais contexto do que um questionário inteiro em uma única fala.</p></article>

        <article id="objecoes-vendas"><h2>Como treinar objeções de vendas?</h2><p>Objeções como “está caro”, “já temos fornecedor” e “não é prioridade” podem representar preocupações diferentes. Responder imediatamente com defesa, desconto ou pressão pode atacar a frase e não a causa. Uma abordagem consultiva costuma reconhecer a preocupação e investigar o que realmente pesa na decisão.</p><p>Treine especialmente a passagem entre ouvir e perguntar. Depois de entender a objeção, conecte a resposta ao impacto que o próprio prospect reconheceu. Esse encadeamento é mais útil do que memorizar dezenas de respostas prontas.</p></article>

        <article id="inside-field"><h2>Inside Sales x Field Sales x telemarketing</h2><div className="growth-table-wrap"><table><thead><tr><th>Modelo</th><th>Como opera</th><th>Foco do treinamento</th></tr></thead><tbody><tr><td>Inside Sales</td><td>Processo comercial remoto, frequentemente consultivo e apoiado por CRM.</td><td>Discovery, qualificação, objeções, condução e próximos passos.</td></tr><tr><td>Field Sales</td><td>Venda com etapas presenciais e maior dependência de deslocamento.</td><td>Reuniões presenciais, negociação, relacionamento e contexto de campo.</td></tr><tr><td>Telemarketing</td><td>Operação normalmente orientada a grande volume de contatos e scripts.</td><td>Execução, clareza, produtividade e aderência ao fluxo definido.</td></tr></tbody></table></div><p>Na prática, empresas podem combinar modelos. O desenho adequado depende de ticket, complexidade, ciclo de venda, ICP e custo de atendimento.</p></article>

        <article><h2>Como medir se o treino está melhorando a venda?</h2><p>O score do simulador serve para treino, não para substituir métricas reais. No CRM, acompanhe conversões entre etapas, tempo de ciclo, qualidade das oportunidades e motivos de perda. A <a href="/ferramentas/calculadora-funil-de-vendas">Calculadora de Funil de Vendas</a> ajuda a transformar essas taxas em volume necessário; a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a> conecta aquisição ao custo por cliente.</p></article>

        <section id="faq-inside-sales" className="growth-faq"><h2>Perguntas frequentes sobre Inside Sales e role play</h2>{insideSalesFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      </div>
    </section>
  </ToolShell>;
}
