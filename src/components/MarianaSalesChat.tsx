import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Clock3, Minimize2, Send, Sparkles, X } from 'lucide-react';
import { MARIANA_AVATAR_DATA_URI } from '../data/marianaAvatar';

type Role = 'assistant' | 'user';
type LeadTemperature = 'Frio' | 'Morno' | 'Quente';
type ConversationStage = 'opening' | 'collect_name' | 'collect_phone' | 'collect_email' | 'diagnosis' | 'timeline' | 'urgency' | 'contact' | 'finished';

type PageVisit = { path: string; title: string; startedAt: string; durationMs: number; category: string };
type VisitorContext = { currentPath: string; currentTitle: string; currentCategory: string; startedAt: string; lastSeenAt: string; pageHistory: PageVisit[]; interestSignals: string[] };
type ContactForm = { name: string; whatsapp: string; email: string; need: string; bestTime: string };

type LeadProfile = {
  name?: string;
  whatsapp?: string;
  email?: string;
  segment?: string;
  mainPain?: string;
  intent?: string;
  urgency?: string;
  startTimeline?: string;
  bestTime?: string;
  score: number;
  temperature: LeadTemperature;
  summary: string;
};

type ChatMessage = { id: string; role: Role; text: string; createdAt: string };
type IntentDefinition = { id: string; label: string; keywords: string[]; score: number; firstQuestion: string; followUpOptions: string[] };

const STORAGE_KEY = 'cout-mariana-leads';
const VISITOR_CONTEXT_KEY = 'cout-mariana-visitor-context';

const intents: IntentDefinition[] = [
  { id: 'automacao_whatsapp', label: 'Automação de WhatsApp', keywords: ['whatsapp', 'zap', 'mensagem', 'responder', 'resposta', 'atendimento pelo whats'], score: 24, firstQuestion: 'Entendi. Hoje você usa o WhatsApp mais para vender, atender clientes ou as duas coisas?', followUpOptions: ['Vender', 'Atender clientes', 'As duas coisas', 'Ainda não sei ao certo'] },
  { id: 'automacao_atendimento', label: 'Automação de atendimento', keywords: ['atendimento', 'automatizar atendimento', 'cliente', 'fora do horário', 'equipe não dá conta'], score: 22, firstQuestion: 'Certo. Hoje o atendimento está mais pesado por volume, demora nas respostas ou falta de organização?', followUpOptions: ['Volume alto', 'Demora para responder', 'Falta de organização', 'Faço tudo sozinho'] },
  { id: 'site_profissional', label: 'Site profissional', keywords: ['site', 'landing page', 'página', 'google', 'presença digital', 'criação de sites', 'website'], score: 18, firstQuestion: 'Certo. Você já tem algum site hoje ou está começando do zero?', followUpOptions: ['Não tenho site', 'Tenho, mas está desatualizado', 'Tenho, mas não gera contatos', 'Quero melhorar presença no Google'] },
  { id: 'sistema_empresa', label: 'Sistema para empresa', keywords: ['sistema', 'software', 'plataforma', 'gestão', 'controle', 'dashboard', 'processo', 'contrato', 'clientes'], score: 24, firstQuestion: 'Entendi. Que tipo de processo você quer organizar com esse sistema?', followUpOptions: ['Clientes e contratos', 'Agendamentos', 'Financeiro', 'Equipe', 'Processo interno específico'] },
  { id: 'ia_negocios', label: 'IA para negócios', keywords: ['ia', 'inteligência artificial', 'chat inteligente', 'agente', 'assistente', 'automação com ia'], score: 20, firstQuestion: 'Faz sentido. Você pensa em usar IA para atendimento, vendas, organização interna ou análise de informações?', followUpOptions: ['Atendimento', 'Vendas', 'Organização interna', 'Análise de documentos ou dados'] },
  { id: 'preco_orcamento', label: 'Preço ou orçamento', keywords: ['preço', 'valor', 'custa', 'orçamento', 'quanto fica', 'quanto custa', 'investimento'], score: 14, firstQuestion: 'Faz sentido pensar no investimento. Antes de olhar só para preço, o ideal é entender o que precisa gerar retorno ou reduzir trabalho manual. Hoje você busca algo mais simples para começar ou uma solução mais completa?', followUpOptions: ['Algo simples para começar', 'Uma solução mais completa', 'Quero entender o melhor caminho', 'Depende do valor'] },
];

const quickSuggestions = ['Quero automatizar meu WhatsApp', 'Preciso de um site profissional', 'Quero um sistema para minha empresa', 'Quero entender o que vocês fazem', 'Quanto custa um projeto?'];
const urgencyOptions = ['Começar com algo enxuto', 'Entender o retorno esperado', 'Ver o escopo recomendado', 'Preciso de orientação'];
const contactTimeOptions = ['Agora pode', 'Depois do almoço', 'No final do dia', 'Amanhã de manhã'];
const uncertainAnswers = ['nao sei', 'não sei', 'n sei', 'ainda nao sei', 'ainda não sei', 'nao tenho certeza', 'não tenho certeza', 'talvez'];
const priceConcernTerms = ['depende do valor', 'depende do preço', 'depende do preco', 'se for caro', 'valor', 'preço', 'preco', 'orçamento', 'orcamento', 'investimento', 'custo', 'quanto custa'];

function createId() { return `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function getGreeting() { const hour = new Date().getHours(); if (hour >= 5 && hour < 12) return 'Bom dia'; if (hour >= 12 && hour < 18) return 'Boa tarde'; if (hour >= 18 && hour <= 23) return 'Boa noite'; return 'Olá'; }
function isCommercialHours() { const now = new Date(); const day = now.getDay(); const hour = now.getHours(); return day >= 1 && day <= 6 && hour >= 8 && hour < 18; }
function normalizeText(value: string) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
function isUncertainAnswer(value: string) { const normalized = normalizeText(value); return uncertainAnswers.some((answer) => normalized.includes(normalizeText(answer))); }
function isPriceConcern(value: string) { const normalized = normalizeText(value); return priceConcernTerms.some((term) => normalized.includes(normalizeText(term))); }
function mentionsMari(value: string) { return /\bmari\b/.test(normalizeText(value)); }
function isLikelyEmail(value: string) { return /\S+@\S+\.\S+/.test(value.trim()); }

function getPageTitle(path: string) {
  const map: Record<string, string> = { '/': 'Página inicial', '/servicos/criacao-de-sites': 'Criação de Sites', '/servicos/automacao-com-ia': 'Automação com IA', '/servicos/trafego-pago': 'Tráfego Pago', '/servicos/seo': 'SEO Local', '/servicos/aplicativos-mobile': 'Aplicativos Mobile', '/servicos/solucoes-em-nuvem': 'Soluções em Nuvem', '/criacao-de-sites-em-niteroi': 'Criação de Sites em Niterói', '/seo-em-niteroi': 'SEO em Niterói', '/trafego-pago-em-niteroi': 'Tráfego Pago em Niterói', '/nichos/marketing-para-clinicas': 'Marketing para Clínicas', '/insights': 'Insights' };
  return map[path] || path.replace(/\//g, ' ').replace(/-/g, ' ').trim() || 'Página do site';
}

function getPageCategory(path: string) {
  if (path.includes('criacao-de-sites') || path.includes('sites')) return 'Sites profissionais';
  if (path.includes('automacao') || path.includes('ia')) return 'Automação e IA';
  if (path.includes('trafego-pago')) return 'Tráfego pago';
  if (path.includes('seo')) return 'SEO';
  if (path.includes('aplicativos')) return 'Aplicativos';
  if (path.includes('nuvem')) return 'Soluções em nuvem';
  if (path.includes('clinicas')) return 'Clínicas';
  if (path.includes('insights')) return 'Conteúdo e pesquisa';
  return 'Institucional';
}

function getContextScore(context: VisitorContext | null) { if (!context) return 0; const uniquePages = new Set(context.pageHistory.map((page) => page.path)).size; const longPageViews = context.pageHistory.filter((page) => page.durationMs >= 20000).length; return Math.min(18, uniquePages * 4 + longPageViews * 3); }
function getInterestSignals(context: VisitorContext) { const categories = context.pageHistory.map((page) => page.category); const counts = categories.reduce<Record<string, number>>((acc, category) => { acc[category] = (acc[category] || 0) + 1; return acc; }, {}); return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([category]) => category).slice(0, 4); }
function getStoredContext(): VisitorContext | null { if (typeof window === 'undefined') return null; try { return JSON.parse(localStorage.getItem(VISITOR_CONTEXT_KEY) || 'null'); } catch { return null; } }
function saveVisitorContext(context: VisitorContext) { if (typeof window === 'undefined') return; localStorage.setItem(VISITOR_CONTEXT_KEY, JSON.stringify(context)); }

function detectIntent(message: string, context?: VisitorContext | null) {
  const normalized = normalizeText(message);
  const ranked = intents.map((intent) => { const keywordHits = intent.keywords.filter((keyword) => normalized.includes(normalizeText(keyword))).length; const contextHits = context?.interestSignals?.some((signal) => normalizeText(signal).includes(normalizeText(intent.label.split(' ')[0]))) ? 1 : 0; return { intent, hits: keywordHits + contextHits }; }).filter((item) => item.hits > 0).sort((a, b) => b.hits - a.hits || b.intent.score - a.intent.score);
  return ranked[0]?.intent;
}

function getTemperature(score: number): LeadTemperature { if (score >= 70) return 'Quente'; if (score >= 40) return 'Morno'; return 'Frio'; }
function getTimelineScore(timeline: string) { const value = normalizeText(timeline); if (['agora', 'urgente', 'hoje', 'amanha', 'amanhã', 'quanto antes', 'essa semana'].some((item) => value.includes(normalizeText(item)))) return 24; if (['mes', 'mês', '30 dias', 'proximos dias', 'próximos dias'].some((item) => value.includes(normalizeText(item)))) return 16; if (['nao sei', 'não sei', 'sem pressa', 'futuro', 'proximos meses', 'próximos meses'].some((item) => value.includes(normalizeText(item)))) return 8; return 12; }
function buildLeadSummary(lead: LeadProfile, context?: VisitorContext | null) { const navigation = context?.interestSignals?.length ? `Interesse por navegação: ${context.interestSignals.join(', ')}` : undefined; const currentPage = context?.currentTitle ? `Página atual: ${context.currentTitle}` : undefined; return [lead.name ? `Lead: ${lead.name}` : 'Lead ainda sem nome', lead.whatsapp ? `Telefone: ${lead.whatsapp}` : undefined, lead.email ? `E-mail: ${lead.email}` : undefined, lead.intent ? `Interesse declarado: ${lead.intent}` : undefined, navigation, currentPage, lead.mainPain ? `Dor principal: ${lead.mainPain}` : undefined, lead.startTimeline ? `Pretende iniciar: ${lead.startTimeline}` : undefined, lead.urgency ? `Fator de decisão: ${lead.urgency}` : undefined, lead.bestTime ? `Melhor horário: ${lead.bestTime}` : undefined, `Temperatura: ${lead.temperature}`].filter(Boolean).join(' | '); }
function saveLead(lead: LeadProfile, messages: ChatMessage[], visitorContext: VisitorContext | null) { if (typeof window === 'undefined') return; const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: createId(), createdAt: new Date().toISOString(), lead, messages, visitorContext }, ...current].slice(0, 100))); }
function TypingDots() { return <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" /></div>; }

export default function MarianaSalesChat() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [stage, setStage] = useState<ConversationStage>('opening');
  const [isTyping, setIsTyping] = useState(false);
  const [activeIntent, setActiveIntent] = useState<IntentDefinition | null>(null);
  const [pendingIntent, setPendingIntent] = useState<IntentDefinition | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [visitorContext, setVisitorContext] = useState<VisitorContext | null>(null);
  const [lead, setLead] = useState<LeadProfile>({ score: 0, temperature: 'Frio', summary: '' });
  const [isAfterHoursFormOpen, setIsAfterHoursFormOpen] = useState(false);
  const [contactForm, setContactForm] = useState<ContactForm>({ name: '', whatsapp: '', email: '', need: '', bestTime: '' });
  const bottomRef = useRef<HTMLDivElement>(null);
  const routeStartedAt = useRef(Date.now());
  const lastPath = useRef(location.pathname);
  const withinCommercialHours = isCommercialHours();

  const filteredSuggestions = useMemo(() => { const query = normalizeText(input); if (!query) return quickSuggestions; return quickSuggestions.filter((item) => normalizeText(item).includes(query)).slice(0, 5); }, [input]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping, isOpen, isAfterHoursFormOpen]);

  useEffect(() => {
    const now = new Date().toISOString(); const previous = getStoredContext(); const path = location.pathname; const title = getPageTitle(path); const category = getPageCategory(path);
    if (!previous) { const freshContext: VisitorContext = { currentPath: path, currentTitle: title, currentCategory: category, startedAt: now, lastSeenAt: now, pageHistory: [{ path, title, category, startedAt: now, durationMs: 0 }], interestSignals: [category] }; setVisitorContext(freshContext); saveVisitorContext(freshContext); routeStartedAt.current = Date.now(); lastPath.current = path; return; }
    const updatedHistory = previous.pageHistory.map((page, index) => { const isLastVisit = index === previous.pageHistory.length - 1 && page.path === lastPath.current; if (!isLastVisit) return page; return { ...page, durationMs: page.durationMs + Math.max(0, Date.now() - routeStartedAt.current) }; });
    const shouldAddNewVisit = previous.currentPath !== path; const nextHistory = shouldAddNewVisit ? [...updatedHistory, { path, title, category, startedAt: now, durationMs: 0 }] : updatedHistory;
    const nextContext: VisitorContext = { ...previous, currentPath: path, currentTitle: title, currentCategory: category, lastSeenAt: now, pageHistory: nextHistory.slice(-20), interestSignals: getInterestSignals({ ...previous, pageHistory: nextHistory }) };
    setVisitorContext(nextContext); saveVisitorContext(nextContext); routeStartedAt.current = Date.now(); lastPath.current = path;
  }, [location.pathname]);

  useEffect(() => {
    const syncDuration = () => { const current = getStoredContext(); if (!current) return; const elapsed = Math.max(0, Date.now() - routeStartedAt.current); const nextHistory = current.pageHistory.map((page, index) => index === current.pageHistory.length - 1 ? { ...page, durationMs: page.durationMs + elapsed } : page); const nextContext = { ...current, lastSeenAt: new Date().toISOString(), pageHistory: nextHistory, interestSignals: getInterestSignals({ ...current, pageHistory: nextHistory }) }; setVisitorContext(nextContext); saveVisitorContext(nextContext); routeStartedAt.current = Date.now(); };
    const interval = window.setInterval(syncDuration, 15000); window.addEventListener('beforeunload', syncDuration); return () => { window.clearInterval(interval); window.removeEventListener('beforeunload', syncDuration); syncDuration(); };
  }, []);

  function addMessage(role: Role, text: string) { setMessages((current) => [...current, { id: createId(), role, text, createdAt: new Date().toISOString() }]); }
  async function pushAssistantSequence(sequence: string[], baseDelay = 900) { for (const text of sequence) { setIsTyping(true); await new Promise((resolve) => setTimeout(resolve, baseDelay + Math.min(text.length * 18, 1300))); setIsTyping(false); addMessage('assistant', text); await new Promise((resolve) => setTimeout(resolve, 300)); } }

  function updateLead(partial: Partial<LeadProfile>, bonus = 0) { setLead((current) => { const contextBonus = current.score === 0 ? getContextScore(visitorContext || getStoredContext()) : 0; const score = Math.min(100, Math.max(0, current.score + bonus + contextBonus)); const next = { ...current, ...partial, score, temperature: getTemperature(score) }; return { ...next, summary: buildLeadSummary(next, visitorContext) }; }); }

  function getIntroMessages(firstMessage = '') {
    const greeting = getGreeting(); const current = visitorContext || getStoredContext(); const contextLine = current?.currentCategory && current.currentCategory !== 'Institucional' ? `Vi que você está olhando informações sobre ${current.currentCategory.toLowerCase()}. Posso te ajudar por esse caminho também.` : undefined;
    const intro = mentionsMari(firstMessage) ? [`${greeting}!`, 'Claro, pode me falar. Vou te ajudar a organizar isso da melhor forma.'] : [`${greeting}!`, 'Meu nome é Mariana, faço parte do atendimento da Cout Solutions.'];
    if (!withinCommercialHours) return [...intro, 'Nosso time está fora do horário comercial agora, mas consigo registrar o que você precisa.', contextLine].filter(Boolean) as string[];
    return [...intro, contextLine].filter(Boolean) as string[];
  }

  async function startQualification(detected?: IntentDefinition, firstMessage = '') {
    const intro = getIntroMessages(firstMessage);
    setPendingIntent(detected || null);
    if (detected) updateLead({ intent: detected.label }, detected.score);
    setStage('collect_name');
    await pushAssistantSequence([...intro, 'Antes de seguir, me fala seu nome?']);
  }

  async function continueAfterContactData() {
    const intentToUse = pendingIntent;
    if (intentToUse?.id === 'preco_orcamento') { setActiveIntent(intentToUse); setStage('diagnosis'); await pushAssistantSequence([intentToUse.firstQuestion]); return; }
    if (intentToUse) { setActiveIntent(intentToUse); setStage('diagnosis'); await pushAssistantSequence([intentToUse.firstQuestion]); return; }
    setStage('diagnosis');
    await pushAssistantSequence(['Perfeito. Agora me conta: o que você gostaria de melhorar ou construir na empresa?']);
  }

  async function handlePriceConcern() {
    updateLead({ urgency: 'Depende do valor/investimento' }, 10);
    setStage('urgency');
    await pushAssistantSequence([
      'Entendo totalmente. O investimento importa, mas o ideal é olhar junto com o que a solução precisa resolver. Às vezes faz sentido começar com algo mais enxuto; em outros casos, vale estruturar melhor para evitar retrabalho.',
      'O que mais pesaria na sua decisão: começar com algo enxuto, entender o retorno esperado ou ver primeiro o escopo recomendado?',
    ]);
  }

  async function finishWithTimeline(text: string, context: VisitorContext | null) {
    if (isUncertainAnswer(text)) {
      updateLead({ startTimeline: 'Ainda não sabe quando iniciar' }, 6);
      setStage('urgency');
      await pushAssistantSequence([
        'Sem problema. Mesmo sem uma data definida, dá para organizar o cenário e entender o que faria sentido para a sua empresa.',
        'O que ajudaria você a decidir: entender o investimento, começar por algo menor ou receber uma análise do melhor caminho?',
      ]);
      return;
    }
    const scoreBonus = getTimelineScore(text);
    const score = Math.min(100, lead.score + scoreBonus);
    const finalLead = { ...lead, startTimeline: text, urgency: text, score, temperature: getTemperature(score) };
    finalLead.summary = buildLeadSummary(finalLead, context);
    setLead(finalLead); setStage('finished'); saveLead(finalLead, messages, context);
    await pushAssistantSequence(['Perfeito. Obrigado pelas informações. O time da Cout Solutions vai usar esse contexto para entrar em contato de forma mais objetiva. Fico à disposição por aqui se quiser complementar algo.']);
  }

  async function handleUserMessage(rawMessage?: string) {
    const text = (rawMessage || input).trim(); if (!text) return;
    const isFirstMessage = messages.length === 0; setInput(''); addMessage('user', text); const context = visitorContext || getStoredContext(); const detected = detectIntent(text, context);
    if (isFirstMessage) { await startQualification(detected, text); return; }
    if (stage !== 'collect_name' && stage !== 'collect_phone' && stage !== 'collect_email' && isPriceConcern(text)) { await handlePriceConcern(); return; }
    if (stage === 'collect_name') { if (!isUncertainAnswer(text) && !mentionsMari(text)) updateLead({ name: text }, 8); setStage('collect_phone'); await pushAssistantSequence([isUncertainAnswer(text) || mentionsMari(text) ? 'Sem problema.' : `Prazer, ${text}.`, 'Qual telefone com DDD podemos usar para contato?']); return; }
    if (stage === 'collect_phone') { const phoneLike = text.replace(/\D/g, ''); if (phoneLike.length >= 10) updateLead({ whatsapp: text }, 12); setStage('collect_email'); await pushAssistantSequence([phoneLike.length >= 10 ? 'Obrigado.' : 'Certo, sigo por aqui.', 'E qual e-mail podemos usar para retorno?']); return; }
    if (stage === 'collect_email') { if (isLikelyEmail(text)) updateLead({ email: text }, 8); await continueAfterContactData(); return; }
    if (stage === 'timeline') { await finishWithTimeline(text, context); return; }
    if (stage === 'contact') { const phoneLike = text.replace(/\D/g, ''); if (phoneLike.length >= 10) { updateLead({ whatsapp: text }, 14); setStage('timeline'); await pushAssistantSequence(['Registrei seu contato.', 'Você pretende iniciar quando?']); return; } await pushAssistantSequence(['Certo. Vou seguir com as informações que já tenho.', 'Você pretende iniciar quando?']); setStage('timeline'); return; }
    if (stage === 'urgency') { updateLead({ urgency: text }, 12); setStage('timeline'); await pushAssistantSequence(['Perfeito, isso ajuda bastante.', 'Com esse ponto em mente, você imagina iniciar agora, ainda este mês, nos próximos meses ou ainda está avaliando?']); return; }
    if (stage === 'diagnosis' || activeIntent) { if (!isUncertainAnswer(text)) updateLead({ mainPain: text }, 18); if (isUncertainAnswer(text)) { setStage('urgency'); await pushAssistantSequence(['Perfeito, não tem problema. Muita gente chega sem saber exatamente o que precisa, e o nosso time consegue ajudar a organizar o melhor caminho.', 'Pensando em resultado, o que seria mais importante para você: gerar mais contatos, ganhar tempo, organizar processos ou melhorar o atendimento?']); return; } setStage('timeline'); await pushAssistantSequence(['Entendi melhor o cenário.', 'Você pretende iniciar quando?']); return; }
    if (detected) { setActiveIntent(detected); updateLead({ intent: detected.label }, detected.score); setStage('diagnosis'); await pushAssistantSequence([detected.firstQuestion]); return; }
    await pushAssistantSequence(['Entendi. Para não ficar te fazendo perguntas repetidas, vou por outro caminho: qual resultado você gostaria de melhorar com essa solução?']); setStage('urgency');
  }

  async function handleOption(option: string) {
    const isFirstMessage = messages.length === 0; addMessage('user', option); const context = visitorContext || getStoredContext(); const detectedByOption = detectIntent(option, context) || intents.find((intent) => option.includes(intent.label));
    if (isFirstMessage) { await startQualification(detectedByOption, option); return; }
    if (isPriceConcern(option)) { await handlePriceConcern(); return; }
    if (stage === 'diagnosis' || activeIntent) { if (!isUncertainAnswer(option)) updateLead({ mainPain: option }, 18); if (isUncertainAnswer(option)) { setStage('urgency'); await pushAssistantSequence(['Perfeito, não tem problema. Nosso time pode te ajudar a organizar isso melhor.', 'O que seria mais importante para você: gerar mais contatos, ganhar tempo, organizar processos ou melhorar o atendimento?']); return; } setStage('timeline'); await pushAssistantSequence(['Entendi.', 'Você pretende iniciar quando?']); return; }
    if (stage === 'timeline') { await finishWithTimeline(option, context); return; }
    if (stage === 'urgency') { updateLead({ urgency: option }, 12); setStage('timeline'); await pushAssistantSequence(['Perfeito.', 'Você pretende iniciar quando?']); return; }
    if (contactTimeOptions.includes(option)) { await finishWithTimeline(option, context); return; }
    if (detectedByOption) { setPendingIntent(detectedByOption); setActiveIntent(detectedByOption); updateLead({ intent: detectedByOption.label }, detectedByOption.score); setStage('diagnosis'); await pushAssistantSequence([detectedByOption.firstQuestion]); }
  }

  function updateContactForm(field: keyof ContactForm, value: string) { setContactForm((current) => ({ ...current, [field]: value })); }

  async function submitAfterHoursForm(event: React.FormEvent) {
    event.preventDefault(); const context = visitorContext || getStoredContext(); const score = Math.min(100, 52 + getContextScore(context));
    const formLead: LeadProfile = { name: contactForm.name.trim() || undefined, whatsapp: contactForm.whatsapp.trim() || undefined, email: contactForm.email.trim() || undefined, mainPain: contactForm.need.trim() || 'Formulário enviado fora do horário', intent: context?.interestSignals?.[0] || context?.currentCategory || 'Contato fora do horário', urgency: 'Contato fora do horário comercial', bestTime: contactForm.bestTime.trim() || undefined, score, temperature: getTemperature(score), summary: '' };
    formLead.summary = buildLeadSummary(formLead, context);
    const formMessage: ChatMessage = { id: createId(), role: 'user', text: `Formulário de contato: ${contactForm.name} | ${contactForm.whatsapp} | ${contactForm.email} | ${contactForm.need} | Melhor horário: ${contactForm.bestTime}`, createdAt: new Date().toISOString() };
    const updatedMessages = [...messages, formMessage]; setMessages(updatedMessages); setLead(formLead); setStage('finished'); saveLead(formLead, updatedMessages, context); setIsAfterHoursFormOpen(false); setContactForm({ name: '', whatsapp: '', email: '', need: '', bestTime: '' }); await pushAssistantSequence(['Recebi suas informações. Obrigado pelo contato. O time da Cout Solutions vai usar esse contexto para retornar no próximo horário comercial. Fico à disposição por aqui se quiser complementar algo.']);
  }

  const currentOptions = useMemo(() => { if (!withinCommercialHours && messages.length === 0) return []; if (activeIntent && stage === 'diagnosis') return activeIntent.followUpOptions; if (stage === 'timeline') return ['O quanto antes', 'Ainda este mês', 'Nos próximos meses', 'Ainda não sei']; if (stage === 'urgency') return urgencyOptions; if (messages.length === 0) return quickSuggestions; return []; }, [withinCommercialHours, activeIntent, stage, messages.length]);

  return (
    <>
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.section initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} transition={{ duration: 0.22 }} className="fixed bottom-24 right-4 z-[70] flex h-[620px] w-[calc(100vw-2rem)] max-w-[410px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-2xl shadow-slate-950/20 dark:border-slate-800 dark:bg-slate-950 sm:bottom-6 sm:right-6" aria-label="Atendimento Cout Solutions">
            <header className={`${withinCommercialHours ? 'bg-slate-950' : 'bg-[#fd3661]'} relative overflow-hidden px-5 py-4 text-white`}><div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.18),transparent_30%)]" /><div className="relative flex items-center justify-between gap-4"><div className="flex items-center gap-3"><div className="h-12 w-12 overflow-hidden rounded-2xl bg-slate-800 ring-2 ring-white/20"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana, atendimento da Cout Solutions" className="h-full w-full object-cover" /></div><div><div className="flex items-center gap-2"><h2 className="text-sm font-black leading-tight">Mariana</h2><span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${withinCommercialHours ? 'bg-emerald-400/15 text-emerald-200' : 'bg-white/20 text-white'}`}><span className={`h-1.5 w-1.5 rounded-full ${withinCommercialHours ? 'bg-emerald-300' : 'bg-white'}`} />{withinCommercialHours ? 'Online' : 'Fora do horário'}</span></div><p className="text-xs text-white/80">Atendimento Cout Solutions</p></div></div><div className="flex items-center gap-2"><button type="button" onClick={() => setIsMinimized(true)} className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Minimizar atendimento"><Minimize2 className="h-4 w-4" /></button><button type="button" onClick={() => setIsOpen(false)} className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Fechar atendimento"><X className="h-4 w-4" /></button></div></div></header>
            <div className="border-b border-slate-200 bg-white px-5 py-2 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"><div className="flex items-center gap-2"><Clock3 className="h-3.5 w-3.5" />{withinCommercialHours ? 'Segunda a sábado, 8h às 18h' : 'Fora do horário: deixe seu contato para retorno'}</div></div>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 && <div className="mx-auto mt-6 max-w-[300px] text-center"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana" className="mx-auto mb-4 h-20 w-20 rounded-3xl object-cover shadow-lg" /><p className="text-sm font-black text-slate-900 dark:text-white">Mariana</p><p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{withinCommercialHours ? 'Digite sua dúvida ou escolha uma sugestão abaixo para iniciar o atendimento.' : 'No momento estamos fora do horário de atendimento. Você pode deixar seu contato para retorno.'}</p>{visitorContext?.interestSignals?.length ? <p className="mt-3 rounded-2xl bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-500 dark:bg-slate-900 dark:text-slate-400">Interesse provável: {visitorContext.interestSignals.slice(0, 2).join(' e ')}</p> : null}{!withinCommercialHours && !isAfterHoursFormOpen ? <button type="button" onClick={() => setIsAfterHoursFormOpen(true)} className="mt-4 w-full rounded-2xl bg-[#fd3661] px-4 py-3 text-sm font-black text-white shadow-lg shadow-[#fd3661]/20 transition hover:bg-red-600">Enviar formulário para contato</button> : null}</div>}
              {isAfterHoursFormOpen && messages.length === 0 && <form onSubmit={(event) => void submitAfterHoursForm(event)} className="rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900"><p className="mb-3 text-sm font-black text-slate-900 dark:text-white">Deixe seus dados para retorno</p><div className="space-y-3"><input required value={contactForm.name} onChange={(event) => updateContactForm('name', event.target.value)} placeholder="Seu nome" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-white" /><input required value={contactForm.whatsapp} onChange={(event) => updateContactForm('whatsapp', event.target.value)} placeholder="WhatsApp com DDD" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-white" /><input required value={contactForm.email} onChange={(event) => updateContactForm('email', event.target.value)} placeholder="E-mail" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-white" /><textarea required value={contactForm.need} onChange={(event) => updateContactForm('need', event.target.value)} placeholder="O que você precisa?" rows={3} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-white" /><input value={contactForm.bestTime} onChange={(event) => updateContactForm('bestTime', event.target.value)} placeholder="Melhor horário para retorno" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-white" /><button type="submit" className="w-full rounded-xl bg-[#fd3661] px-4 py-3 text-sm font-black text-white transition hover:bg-red-600">Enviar contato</button></div></form>}
              {messages.map((message) => <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${message.role === 'user' ? 'rounded-br-md bg-[#fd3661] text-white' : 'rounded-bl-md bg-white text-slate-800 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800'}`}>{message.text}</div></div>)}
              {isTyping && <div className="flex justify-start"><TypingDots /></div>}<div ref={bottomRef} />
            </div>
            {currentOptions.length > 0 && <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"><div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-400"><Sparkles className="h-3.5 w-3.5" />Sugestões rápidas</div><div className="flex flex-wrap gap-2">{currentOptions.map((option) => <button key={option} type="button" onClick={() => void handleOption(option)} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-[#fd3661]/40 hover:bg-[#fd3661]/10 hover:text-[#fd3661] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">{option}</button>)}</div></div>}
            <form onSubmit={(event) => { event.preventDefault(); void handleUserMessage(); }} className="relative border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">{input && filteredSuggestions.length > 0 && <div className="absolute bottom-[76px] left-4 right-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">{filteredSuggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void handleUserMessage(suggestion)} className="block w-full px-4 py-3 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#fd3661] dark:text-slate-300 dark:hover:bg-slate-900">{suggestion}</button>)}</div>}<div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-[#fd3661]/60 focus-within:ring-4 focus-within:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-950"><textarea value={input} onChange={(event) => setInput(event.target.value)} rows={1} placeholder={withinCommercialHours ? 'Digite sua dúvida...' : 'Ou escreva uma mensagem rápida...'} className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void handleUserMessage(); } }} /><button type="submit" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/20 transition hover:scale-105 active:scale-95" aria-label="Enviar mensagem"><Send className="h-4 w-4" /></button></div></form>
          </motion.section>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => { setIsOpen(true); setIsMinimized(false); }} className={`fixed bottom-24 right-4 z-[69] flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-2xl transition hover:-translate-y-0.5 active:scale-95 sm:bottom-6 sm:right-6 ${withinCommercialHours ? 'bg-slate-950 shadow-slate-950/25 hover:bg-slate-900 dark:bg-white dark:text-slate-950' : 'bg-[#fd3661] shadow-[#fd3661]/25 hover:bg-red-600'}`} aria-label="Fale com o nosso time"><span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-slate-800 dark:bg-slate-100"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana" className="h-full w-full object-cover" /></span><span className="hidden text-left sm:block"><span className="block text-sm font-black leading-tight">Fale com o nosso time</span><span className={`flex items-center gap-1 text-xs ${withinCommercialHours ? 'text-slate-300 dark:text-slate-600' : 'text-white/85'}`}><span className={`h-1.5 w-1.5 rounded-full ${withinCommercialHours ? 'bg-emerald-400' : 'bg-white'}`} />{withinCommercialHours ? 'Online agora' : 'Fora do horário'}</span></span></button>
    </>
  );
}
