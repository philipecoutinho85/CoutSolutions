import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { SALES_AVATAR_DATA_URI } from '../data/salesAvatar';
import { isGenericLeadEmail } from '../data/salesValidation';

type SalesIntentId =
  | 'site_landing_page'
  | 'automacao_atendimento'
  | 'sistema_empresa'
  | 'ia_negocios'
  | 'social_media'
  | 'artes_criativos'
  | 'copy_textos'
  | 'falar_com_time'
  | 'desconhecido';

type Stage = 'start' | 'service_detail' | 'name' | 'phone' | 'email' | 'when' | 'time' | 'anything_else' | 'done';
type AfterHoursStep = 'name' | 'whatsapp' | 'email' | 'interest' | 'bestTime' | 'review' | 'success';
type ConversationStatus = 'bot_active' | 'human_requested' | 'human_active' | 'finished';
type Msg = { role: 'user' | 'assistant'; text: string; createdAt?: string };

type Lead = {
  name?: string;
  whatsapp?: string;
  email?: string;
  service?: string;
  serviceDetail?: string;
  when?: string;
  bestTime?: string;
  emailNote?: string;
  statusNote?: string;
};

type IntentConfig = {
  label: string;
  keywords: string[];
  response: string;
  options: string[];
};

const STORAGE_KEY = 'cout-sales-leads';
const ALERTS_KEY = 'cout-sales-alerts';
const CONTROL_KEY = 'cout-sales-human-control';
const FORCE_OPEN_KEY = 'cout-sales-force-open';

const mainOptions = [
  'Site ou landing page',
  'Automação de atendimento',
  'Sistema para empresa',
  'IA para negócios',
  'Social Media',
  'Artes e criativos',
  'Copy / textos',
  'Falar com o time',
];

const afterHoursInterestOptions = [...mainOptions.filter((item) => item !== 'Falar com o time'), 'Outro assunto'];
const closingOptions = [...mainOptions, 'Finalizar atendimento'];
const starts = ['O quanto antes', 'Ainda este mês', 'Nos próximos meses', 'Ainda não sei'];
const times = ['Manhã', 'Tarde', 'Noite', 'Qualquer horário'];

const intentConfig: Record<Exclude<SalesIntentId, 'desconhecido'>, IntentConfig> = {
  site_landing_page: {
    label: 'Site ou landing page',
    keywords: ['site', 'criar site', 'pagina', 'landing page', 'lp', 'pagina de vendas', 'pagina institucional', 'site profissional', 'site para empresa', 'site para clinica', 'site para advogado', 'site para negocio'],
    response: 'Entendi. Pelo que voce descreveu, parece que voce precisa de um site ou landing page. Posso te ajudar a organizar isso para o time comercial entender melhor.',
    options: ['Quero um site institucional', 'Quero uma landing page', 'Ainda nao sei o melhor formato', 'Falar com o time comercial'],
  },
  automacao_atendimento: {
    label: 'Automação de atendimento',
    keywords: ['automacao', 'automatizar', 'whatsapp', 'atendimento automatico', 'bot', 'chatbot', 'responder cliente', 'atendimento', 'mensagens', 'fluxo de atendimento', 'captar leads'],
    response: 'Entendi. Parece que voce busca automatizar parte do atendimento ou da captacao. Isso pode ajudar bastante a ganhar tempo e organizar melhor os contatos.',
    options: ['Automatizar WhatsApp', 'Automatizar atendimento no site', 'Captar leads', 'Falar com o time comercial'],
  },
  sistema_empresa: {
    label: 'Sistema para empresa',
    keywords: ['sistema', 'plataforma', 'app', 'aplicativo', 'dashboard', 'painel', 'crm', 'controle interno', 'sistema de gestao', 'portal', 'area do cliente'],
    response: 'Entendi. Pelo que voce descreveu, parece ser uma demanda de sistema ou plataforma sob medida. Vou organizar esse contexto para o time comercial avaliar melhor.',
    options: ['Sistema interno', 'CRM ou painel', 'Area do cliente', 'Aplicativo', 'Falar com o time comercial'],
  },
  ia_negocios: {
    label: 'IA para negócios',
    keywords: ['ia', 'inteligencia artificial', 'agente', 'assistente', 'automacao com ia', 'atendimento com ia', 'chat inteligente', 'bot inteligente'],
    response: 'Entendi. Parece uma demanda envolvendo IA aplicada ao negocio. O ideal e entender o objetivo antes de pensar na ferramenta.',
    options: ['IA para atendimento', 'IA para vendas', 'IA para processos internos', 'Ainda nao sei', 'Falar com o time comercial'],
  },
  social_media: {
    label: 'Social Media',
    keywords: ['social media', 'redes sociais', 'instagram', 'posts', 'postagens', 'conteudo', 'calendario de conteudo', 'gestao de redes', 'feed', 'stories', 'linkedin', 'tiktok', 'carrossel', 'criativo para instagram'],
    response: 'Entendi. Parece que voce precisa de apoio com Social Media ou conteudo para redes sociais. Posso direcionar melhor com algumas opcoes.',
    options: ['Gestao de redes sociais', 'Criacao de posts', 'Calendario de conteudo', 'Criativos para campanha', 'Falar com o time comercial'],
  },
  artes_criativos: {
    label: 'Artes e criativos',
    keywords: ['arte', 'artes', 'criativo', 'banner', 'design', 'peca', 'imagem', 'anuncio', 'post', 'card', 'identidade visual', 'material', 'flyer', 'folder'],
    response: 'Entendi. Quando voce fala em arte, seria para redes sociais ou para algum projeto especifico?',
    options: ['Redes sociais', 'Anuncio / campanha', 'Material institucional', 'Landing page ou site', 'Outro projeto'],
  },
  copy_textos: {
    label: 'Copy / textos',
    keywords: ['copy', 'copywriter', 'texto', 'textos', 'roteiro', 'legenda', 'anuncio', 'headline', 'pagina de vendas', 'texto para site', 'texto persuasivo', 'conteudo comercial', 'criativo com texto', 'redacao'],
    response: 'Entendi. Parece que voce precisa de apoio com textos comerciais, copy ou estrutura de comunicacao. Posso direcionar isso para o time entender o melhor formato.',
    options: ['Texto para site', 'Texto para anuncio', 'Legendas para redes sociais', 'Roteiro de video', 'Falar com o time comercial'],
  },
  falar_com_time: {
    label: 'Falar com o time',
    keywords: ['falar com o time', 'falar com a equipe', 'comercial', 'atendente', 'humano', 'pessoa', 'consultor'],
    response: 'Claro. Vou encaminhar para o time comercial analisar sua demanda com mais cuidado.',
    options: [],
  },
};

function isOpenNow() {
  if (import.meta.env.DEV && localStorage.getItem(FORCE_OPEN_KEY) === 'true') return true;

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  return day >= 1 && day <= 6 && hour >= 8 && hour < 18;
}

function humanControlActive() {
  return localStorage.getItem(CONTROL_KEY) === 'on';
}

function normalizeInput(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function detectIntent(value: string): SalesIntentId {
  const normalized = normalizeInput(value);
  const directOption = mainOptions.find((option) => normalizeInput(option) === normalized);
  if (directOption) {
    if (directOption === 'Site ou landing page') return 'site_landing_page';
    if (directOption === 'Automação de atendimento') return 'automacao_atendimento';
    if (directOption === 'Sistema para empresa') return 'sistema_empresa';
    if (directOption === 'IA para negócios') return 'ia_negocios';
    if (directOption === 'Social Media') return 'social_media';
    if (directOption === 'Artes e criativos') return 'artes_criativos';
    if (directOption === 'Copy / textos') return 'copy_textos';
    if (directOption === 'Falar com o time') return 'falar_com_time';
  }

  if (['redes sociais'].includes(normalized)) return 'social_media';
  if (['landing page ou site'].includes(normalized)) return 'site_landing_page';
  if (['anuncio / campanha', 'material institucional', 'outro projeto'].includes(normalized)) return 'artes_criativos';

  const entries = Object.entries(intentConfig) as Array<[Exclude<SalesIntentId, 'desconhecido'>, IntentConfig]>;
  const match = entries.find(([, config]) => config.keywords.some((keyword) => normalized.includes(keyword)));
  return match?.[0] || 'desconhecido';
}

function isUncertainTimeline(value: string) {
  const normalized = normalizeInput(value);
  return ['nao sei', 'ainda nao sei', 'talvez', 'depende', 'estou avaliando', 'quero entender', 'sem prazo', 'nao tenho certeza', 'ainda nao tenho certeza'].some((term) => normalized.includes(term));
}

function validEmail(value: string) {
  return /\S+@\S+\.\S+/.test(value.trim()) && !isGenericLeadEmail(value);
}

function saveAlert(firstMessage: string, status: ConversationStatus = 'bot_active') {
  const current = JSON.parse(localStorage.getItem(ALERTS_KEY) || '[]');
  localStorage.setItem(ALERTS_KEY, JSON.stringify([{ id: String(Date.now()), createdAt: new Date().toISOString(), status, title: 'Novo atendimento iniciado', firstMessage }, ...current].slice(0, 50)));
}

function buildSummary(lead: Lead, status: ConversationStatus = 'finished') {
  return [
    lead.name ? `Lead: ${lead.name}` : 'Lead sem nome',
    lead.whatsapp ? `Telefone: ${lead.whatsapp}` : undefined,
    lead.email ? `E-mail: ${lead.email}` : lead.emailNote || 'E-mail precisa ser confirmado',
    lead.service ? `Interesse: ${lead.service}` : undefined,
    lead.serviceDetail ? `Detalhe: ${lead.serviceDetail}` : undefined,
    lead.when ? `Pretende iniciar: ${lead.when}` : undefined,
    lead.bestTime ? `Melhor horario: ${lead.bestTime}` : undefined,
    lead.statusNote ? `Status comercial: ${lead.statusNote}` : undefined,
    `Status: ${status}`,
    status === 'human_requested' || status === 'human_active' ? 'Temperatura: Quente' : 'Temperatura: Morno',
  ].filter(Boolean).join(' | ');
}

function saveLead(lead: Lead, messages: Msg[], status: ConversationStatus = 'finished') {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const summary = buildSummary(lead, status);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([{
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    status,
    lead: {
      ...lead,
      intent: lead.service,
      mainPain: lead.serviceDetail || lead.service,
      startTimeline: lead.when,
      bestTime: lead.bestTime,
      score: status === 'human_requested' || status === 'human_active' ? 70 : 55,
      temperature: status === 'human_requested' || status === 'human_active' ? 'Quente' : 'Morno',
      summary,
    },
    messages,
  }, ...current].slice(0, 100)));
}

export default function SalesChat() {
  const online = isOpenNow();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<Stage>('start');
  const [lead, setLead] = useState<Lead>({});
  const [messages, setMessages] = useState<Msg[]>([]);
  const [emailAttempt, setEmailAttempt] = useState(0);
  const [unknownAttempt, setUnknownAttempt] = useState(0);
  const [currentIntent, setCurrentIntent] = useState<SalesIntentId>('desconhecido');
  const [manualMode, setManualMode] = useState(() => humanControlActive());
  const [afterHoursStep, setAfterHoursStep] = useState<AfterHoursStep>('name');
  const [afterHoursLead, setAfterHoursLead] = useState<Lead>({});
  const [afterHoursText, setAfterHoursText] = useState('');
  const [afterHoursEmailAttempt, setAfterHoursEmailAttempt] = useState(0);

  function bot(value: string) {
    setMessages((current) => [...current, { role: 'assistant', text: value, createdAt: new Date().toISOString() }]);
  }

  function addUserMessage(value: string) {
    const next = [...messages, { role: 'user' as const, text: value, createdAt: new Date().toISOString() }];
    setMessages(next);
    return next;
  }

  function askForContact(intent: SalesIntentId, detail: string) {
    const config = intent !== 'desconhecido' ? intentConfig[intent] : undefined;
    setLead((current) => ({ ...current, service: config?.label || detail, serviceDetail: detail }));
    setStage('name');
    bot('Perfeito. Para encaminhar corretamente ao time comercial, pode me informar seu nome?');
  }

  function presentIntent(intent: SalesIntentId, sourceMessages: Msg[]) {
    if (intent === 'desconhecido') {
      presentFallback(sourceMessages);
      return;
    }
    if (intent === 'falar_com_time') {
      setLead((current) => ({ ...current, service: intentConfig.falar_com_time.label, statusNote: 'Encaminhar para comercial' }));
      setStage('name');
      bot(`${intentConfig.falar_com_time.response} Pode me informar seu nome?`);
      return;
    }
    setUnknownAttempt(0);
    setCurrentIntent(intent);
    setLead((current) => ({ ...current, service: intentConfig[intent].label }));
    setStage('service_detail');
    bot(intentConfig[intent].response);
  }

  function presentFallback(sourceMessages: Msg[]) {
    setUnknownAttempt((current) => {
      const next = current + 1;
      if (next === 1) {
        bot('Para eu te direcionar melhor, escolha a opcao que mais se aproxima do que voce precisa.');
        setStage('start');
        return next;
      }
      if (next === 2) {
        bot('Sem problema. Para evitar que eu te direcione errado, selecione uma das opcoes abaixo.');
        setStage('start');
        return next;
      }
      const handoffLead = { ...lead, service: 'Falar com o time', statusNote: 'Encaminhar para comercial' };
      setLead(handoffLead);
      setStage('anything_else');
      saveLead(handoffLead, sourceMessages, 'human_requested');
      saveAlert('Demanda nao classificada', 'human_requested');
      bot('Vou encaminhar para o time comercial analisar sua demanda com mais cuidado. Antes de finalizar, você gostaria de selecionar alguma dessas opções?');
      return next;
    });
  }

  function finish(extra: Partial<Lead>, sourceMessages = messages, status: ConversationStatus = 'finished') {
    const finalLead = { ...lead, ...extra };
    setLead(finalLead);
    setStage('anything_else');
    saveLead(finalLead, sourceMessages, status);
    if (status === 'human_requested') saveAlert(finalLead.service || 'Encaminhar para comercial', 'human_requested');
    bot('Perfeito. Vou encaminhar essas informações para o time comercial da Cout Solutions analisar e retornar com mais objetividade.');
    bot('Antes de finalizar, posso te ajudar com mais alguma coisa?');
  }

  function finishWithUncertainTimeline(sourceMessages: Msg[]) {
    const finalLead = { ...lead, when: 'Ainda não sabe', statusNote: 'Encaminhar para comercial' };
    setLead(finalLead);
    setStage('anything_else');
    saveLead(finalLead, sourceMessages, 'human_requested');
    saveAlert(finalLead.service || 'Encaminhar para comercial', 'human_requested');
    bot('Entendo perfeitamente. Nem sempre a pessoa já chega sabendo prazo, formato ou escopo. Vou encaminhar seu contato para o time comercial com esse contexto para te orientar melhor.');
    bot('Antes de finalizar, posso te ajudar com mais alguma coisa?');
  }

  function requestHumanTakeover(sourceMessages: Msg[], firstMessage: string, activateManual = false) {
    const takeoverLead = { ...lead, service: 'Falar com o time', serviceDetail: firstMessage, statusNote: 'Encaminhar para comercial' };
    setManualMode(activateManual);
    setStage('anything_else');
    setLead(takeoverLead);
    saveAlert(firstMessage, 'human_requested');
    saveLead(takeoverLead, sourceMessages, activateManual ? 'human_active' : 'human_requested');
    bot('Vou encaminhar para o time comercial analisar sua demanda com mais cuidado. Antes de finalizar, você gostaria de selecionar alguma dessas opções?');
  }

  function send(raw?: string) {
    const value = (raw || text).trim();
    if (!value) return;
    setText('');
    const nextMessages = addUserMessage(value);

    if (stage === 'done') return;

    if (value === 'Finalizar atendimento') {
      setStage('done');
      bot('Obrigado pelas informações. Nosso time vai retornar assim que possível.');
      return;
    }

    if (manualMode) {
      saveLead({ ...lead, service: lead.service || 'Intervencao humana ativa' }, nextMessages, 'human_active');
      bot('Mensagem registrada para nossa equipe.');
      return;
    }

    if (stage === 'start' || stage === 'anything_else') {
      const controlOn = humanControlActive();
      setManualMode(controlOn);
      if (controlOn) {
        requestHumanTakeover(nextMessages, value, true);
        return;
      }
      saveAlert(value);
      const intent = detectIntent(value);
      presentIntent(intent, nextMessages);
      return;
    }

    if (stage === 'service_detail') {
      if (value === 'Falar com o time comercial' || value === 'Falar com o time') {
        requestHumanTakeover(nextMessages, value);
        return;
      }
      const selectedIntent = detectIntent(value);
      if (currentIntent === 'artes_criativos' && selectedIntent !== 'desconhecido') {
        askForContact(selectedIntent, value);
        return;
      }
      askForContact(currentIntent, value);
      return;
    }

    if (stage === 'name') {
      setLead((current) => ({ ...current, name: value }));
      setStage('phone');
      bot('Qual telefone com DDD podemos usar para contato?');
      return;
    }

    if (stage === 'phone') {
      setLead((current) => ({ ...current, whatsapp: value }));
      setStage('email');
      bot('E qual e-mail podemos usar para retorno?');
      return;
    }

    if (stage === 'email') {
      if (validEmail(value)) {
        setLead((current) => ({ ...current, email: value }));
        setStage('when');
        bot('Voce pretende iniciar quando?');
        return;
      }
      if (emailAttempt === 0) {
        setEmailAttempt(1);
        bot('Esse e-mail parece ser apenas um exemplo. Pode me enviar um e-mail de contato valido?');
        return;
      }
      setLead((current) => ({ ...current, emailNote: 'E-mail precisa ser confirmado' }));
      setStage('when');
      bot('Sem problema. Vou seguir pelo telefone e deixar anotado que o e-mail precisa ser confirmado. Voce pretende iniciar quando?');
      return;
    }

    if (stage === 'when') {
      if (isUncertainTimeline(value)) {
        finishWithUncertainTimeline(nextMessages);
        return;
      }
      setLead((current) => ({ ...current, when: value }));
      setStage('time');
      bot('Qual horario costuma ser melhor para contato?');
      return;
    }

    if (stage === 'time') {
      finish({ bestTime: value }, nextMessages);
      return;
    }
  }

  function submitAfterHoursValue(raw?: string) {
    const value = (raw || afterHoursText).trim();
    if (!value) return;

    if (afterHoursStep === 'name') {
      setAfterHoursLead((current) => ({ ...current, name: value }));
      setAfterHoursStep('whatsapp');
    }
    if (afterHoursStep === 'whatsapp') {
      setAfterHoursLead((current) => ({ ...current, whatsapp: value }));
      setAfterHoursStep('email');
    }
    if (afterHoursStep === 'email') {
      if (validEmail(value)) {
        setAfterHoursLead((current) => ({ ...current, email: value }));
        setAfterHoursStep('interest');
      } else if (afterHoursEmailAttempt === 0) {
        setAfterHoursEmailAttempt(1);
      } else {
        setAfterHoursLead((current) => ({ ...current, emailNote: 'E-mail precisa ser confirmado' }));
        setAfterHoursStep('interest');
      }
    }
    if (afterHoursStep === 'interest') {
      setAfterHoursLead((current) => ({ ...current, service: value }));
      setAfterHoursStep('bestTime');
    }
    if (afterHoursStep === 'bestTime') {
      setAfterHoursLead((current) => ({ ...current, bestTime: value, when: 'Retorno no próximo horário comercial' }));
      setAfterHoursStep('review');
    }

    setAfterHoursText('');
  }

  function submitAfterHoursLead() {
    const finalLead = { ...afterHoursLead, when: 'Retorno no próximo horário comercial' };
    const formMessages: Msg[] = [
      { role: 'assistant', text: 'Formulario fora do horario de atendimento', createdAt: new Date().toISOString() },
      { role: 'user', text: buildSummary(finalLead, 'human_requested'), createdAt: new Date().toISOString() },
    ];
    saveAlert(finalLead.service || 'Contato fora do horario', 'human_requested');
    saveLead(finalLead, formMessages, 'human_requested');
    setAfterHoursStep('success');
  }

  function resetAfterHoursForm() {
    setAfterHoursLead({});
    setAfterHoursText('');
    setAfterHoursEmailAttempt(0);
    setAfterHoursStep('name');
  }

  const options = useMemo(() => {
    if (manualMode) return [];
    if (stage === 'service_detail' && currentIntent !== 'desconhecido' && currentIntent !== 'falar_com_time') return intentConfig[currentIntent].options;
    if (stage === 'start') return mainOptions;
    if (stage === 'when') return starts;
    if (stage === 'time') return times;
    if (stage === 'anything_else') return closingOptions;
    return [];
  }, [currentIntent, manualMode, stage]);

  const afterHoursQuestion = {
    name: 'Qual e o seu nome?',
    whatsapp: 'Qual e o seu WhatsApp com DDD?',
    email: afterHoursEmailAttempt > 0 ? 'Esse e-mail parece ser apenas um exemplo. Pode me enviar um e-mail de contato valido?' : 'Qual e-mail podemos usar para retorno?',
    interest: 'O que voce precisa?',
    bestTime: 'Qual o melhor horario para retorno?',
  }[afterHoursStep];

  const afterHoursOptions = afterHoursStep === 'interest' ? afterHoursInterestOptions : afterHoursStep === 'bestTime' ? times : [];

  return <>
    {open && <section className="fixed bottom-24 right-4 z-[70] flex h-[560px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:bottom-6 sm:right-6" aria-label="Atendimento Cout Solutions">
      <header className="bg-[#fd3661] px-5 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {online ? <img src={SALES_AVATAR_DATA_URI} alt="Atendimento Cout Solutions" className="h-12 w-12 rounded-2xl object-cover" /> : <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><MessageCircle className="h-6 w-6" /></span>}
            <div>
              <p className="text-sm font-black">Equipe de atendimento</p>
              <p className="text-xs text-white/80">{manualMode ? 'Equipe assumindo atendimento' : online ? 'Atendimento Cout Solutions' : 'Retorno no proximo horario'}</p>
            </div>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Fechar atendimento"><X className="h-4 w-4" /></button>
        </div>
      </header>

      {!online ? <div className="flex-1 overflow-y-auto p-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {afterHoursStep !== 'success' ? <>
            <p className="text-sm font-black text-slate-900 dark:text-white">Deixe seu contato</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">No momento, nossa equipe esta fora do horario de atendimento. Preencha seus dados e retornaremos no proximo horario comercial.</p>
            <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Etapa {['name', 'whatsapp', 'email', 'interest', 'bestTime', 'review'].indexOf(afterHoursStep) + 1} de 6</p>
              {afterHoursStep === 'review' ? <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <p><strong>Nome:</strong> {afterHoursLead.name || '-'}</p>
                <p><strong>WhatsApp:</strong> {afterHoursLead.whatsapp || '-'}</p>
                <p><strong>E-mail:</strong> {afterHoursLead.email || afterHoursLead.emailNote || '-'}</p>
                <p><strong>Interesse:</strong> {afterHoursLead.service || '-'}</p>
                <p><strong>Melhor horario:</strong> {afterHoursLead.bestTime || '-'}</p>
                <button type="button" onClick={submitAfterHoursLead} className="mt-4 w-full rounded-xl bg-[#fd3661] px-4 py-3 text-sm font-black text-white transition hover:bg-red-600">Enviar contato</button>
              </div> : <>
                <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{afterHoursQuestion}</p>
                {afterHoursOptions.length > 0 ? <div className="mt-4 flex flex-wrap gap-2">{afterHoursOptions.map((option) => <button key={option} type="button" onClick={() => submitAfterHoursValue(option)} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#fd3661]/40 hover:bg-[#fd3661]/10 hover:text-[#fd3661] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">{option}</button>)}</div> : <form onSubmit={(event) => { event.preventDefault(); submitAfterHoursValue(); }} className="mt-4 flex gap-2"><input value={afterHoursText} onChange={(event) => setAfterHoursText(event.target.value)} className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#fd3661] dark:border-slate-800 dark:bg-slate-900 dark:text-white" autoFocus /><button type="submit" className="h-11 rounded-xl bg-[#fd3661] px-4 text-sm font-black text-white">OK</button></form>}
              </>}
            </div>
          </> : <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <p className="mt-4 text-base font-black text-slate-900 dark:text-white">Contato enviado com sucesso.</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">Obrigado pelas informações. Nossa equipe vai retornar no próximo horário de atendimento.</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={resetAfterHoursForm} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 dark:border-slate-800 dark:text-slate-200">Enviar novas informacoes</button>
              <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-xl bg-[#fd3661] px-4 py-3 text-sm font-black text-white">Fechar</button>
            </div>
          </div>}
        </div>
      </div> : <>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.length === 0 && <div className="mx-auto mt-8 max-w-[280px] text-center"><img src={SALES_AVATAR_DATA_URI} alt="Atendimento Cout Solutions" className="mx-auto mb-4 h-20 w-20 rounded-3xl object-cover shadow-lg" /><p className="text-sm font-black text-slate-900 dark:text-white">Equipe de atendimento</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Atendimento Cout Solutions</p></div>}
          {messages.map((message, index) => <div key={`${message.createdAt || index}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'bg-[#fd3661] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-800'}`}>{message.text}</div></div>)}
        </div>
        {options.length > 0 && <div className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap gap-2">{options.map((option) => <button key={option} type="button" onClick={() => send(option)} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#fd3661]/40 hover:text-[#fd3661] dark:border-slate-700 dark:text-white">{option}</button>)}</div></div>}
        <form onSubmit={(event) => { event.preventDefault(); send(); }} className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="flex gap-2"><textarea value={text} onChange={(event) => setText(event.target.value)} rows={1} className="min-h-10 flex-1 resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#fd3661] dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Digite aqui..." /><button type="submit" className="h-10 w-10 rounded-xl bg-[#fd3661] text-white" aria-label="Enviar mensagem"><Send className="mx-auto h-4 w-4" /></button></div></form>
      </>}
    </section>}
    <button type="button" onClick={() => { setManualMode(humanControlActive()); setOpen(true); }} className="fixed bottom-24 right-4 z-[69] flex items-center gap-3 rounded-2xl bg-[#fd3661] px-4 py-3 text-white shadow-2xl shadow-[#fd3661]/25 transition hover:-translate-y-0.5 hover:bg-red-600 active:scale-95 sm:bottom-6 sm:right-6" aria-label="Equipe de atendimento">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><MessageCircle className="h-5 w-5" /></span>
      <span className="block text-left"><span className="block text-sm font-black leading-tight">Equipe de atendimento</span></span>
    </button>
  </>;
}
