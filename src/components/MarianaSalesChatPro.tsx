import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import { MARIANA_AVATAR_DATA_URI } from '../data/marianaAvatar';
import { isGenericLeadEmail } from '../data/marianaValidation';

type Stage = 'start' | 'name' | 'phone' | 'email' | 'service' | 'when' | 'time' | 'done';
type Msg = { role: 'user' | 'assistant'; text: string };

type Lead = {
  name?: string;
  whatsapp?: string;
  email?: string;
  service?: string;
  when?: string;
  bestTime?: string;
};

const STORAGE_KEY = 'cout-mariana-leads';
const ALERTS_KEY = 'cout-mariana-alerts';
const CONTROL_KEY = 'cout-mariana-human-control';
const services = ['Automação de atendimento', 'Site profissional', 'Sistema para empresa', 'IA para negócios', 'Falar com o time'];
const starts = ['O quanto antes', 'Ainda este mês', 'Nos próximos meses', 'Ainda não sei'];
const times = ['Agora pode', 'Depois do almoço', 'No final do dia', 'Amanhã de manhã'];

function isOpenNow() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  return day >= 1 && day <= 6 && hour >= 8 && hour < 18;
}

function humanControlActive() {
  return localStorage.getItem(CONTROL_KEY) === 'on';
}

function validEmail(value: string) {
  return /\S+@\S+\.\S+/.test(value.trim()) && !isGenericLeadEmail(value);
}

function saveAlert(firstMessage: string) {
  const current = JSON.parse(localStorage.getItem(ALERTS_KEY) || '[]');
  localStorage.setItem(ALERTS_KEY, JSON.stringify([{ id: String(Date.now()), createdAt: new Date().toISOString(), status: 'new', title: 'Novo atendimento iniciado', firstMessage }, ...current].slice(0, 50)));
}

function saveLead(lead: Lead, messages: Msg[]) {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const summary = [
    lead.name ? `Lead: ${lead.name}` : 'Lead sem nome',
    lead.whatsapp ? `Telefone: ${lead.whatsapp}` : undefined,
    lead.email ? `E-mail: ${lead.email}` : 'E-mail precisa ser confirmado',
    lead.service ? `Interesse: ${lead.service}` : undefined,
    lead.when ? `Pretende iniciar: ${lead.when}` : undefined,
    lead.bestTime ? `Melhor horário: ${lead.bestTime}` : undefined,
    'Temperatura: Morno',
  ].filter(Boolean).join(' | ');

  localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: String(Date.now()), createdAt: new Date().toISOString(), lead: { ...lead, whatsapp: lead.whatsapp, intent: lead.service, startTimeline: lead.when, bestTime: lead.bestTime, score: 50, temperature: 'Morno', summary }, messages }, ...current].slice(0, 100)));
}

export default function MarianaSalesChatPro() {
  const online = isOpenNow();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<Stage>('start');
  const [lead, setLead] = useState<Lead>({});
  const [messages, setMessages] = useState<Msg[]>([]);
  const [emailAttempt, setEmailAttempt] = useState(0);
  const [manualMode, setManualMode] = useState(() => humanControlActive());

  function bot(text: string) {
    setMessages((current) => [...current, { role: 'assistant', text }]);
  }

  function user(value: string) {
    setMessages((current) => [...current, { role: 'user', text: value }]);
  }

  function finish(extra: Partial<Lead>) {
    const finalLead = { ...lead, ...extra };
    setLead(finalLead);
    setStage('done');
    saveLead(finalLead, messages);
    bot('Obrigado pelas informações. O time da Cout Solutions vai usar esse contexto para retornar de forma mais objetiva. Fico à disposição por aqui se quiser complementar algo.');
  }

  function send(raw?: string) {
    const value = (raw || text).trim();
    if (!value) return;
    setText('');
    user(value);

    if (stage === 'start') {
      saveAlert(value);
      const controlOn = humanControlActive();
      setManualMode(controlOn);
      if (controlOn) {
        setStage('done');
        saveLead({ service: 'Intervenção humana solicitada' }, [{ role: 'user', text: value }]);
        bot('Recebi sua mensagem. Vou deixar o time assumir este atendimento para te responder melhor. Se puder, envie nome e telefone com DDD por aqui.');
        return;
      }
      setStage('name');
      bot(online ? 'Olá. Para te direcionar melhor, me fala seu nome?' : 'Estamos fora do horário agora, mas posso registrar seu contato. Me fala seu nome?');
      return;
    }

    if (manualMode) {
      saveLead({ ...lead, service: 'Intervenção humana ativa' }, [...messages, { role: 'user', text: value }]);
      bot('Mensagem registrada para o time.');
      return;
    }

    if (stage === 'name') { setLead((l) => ({ ...l, name: value })); setStage('phone'); bot('Qual telefone com DDD podemos usar para contato?'); return; }
    if (stage === 'phone') { setLead((l) => ({ ...l, whatsapp: value })); setStage('email'); bot('E qual e-mail podemos usar para retorno?'); return; }
    if (stage === 'email') {
      if (validEmail(value)) { setLead((l) => ({ ...l, email: value })); setStage('service'); bot('Perfeito. Agora escolha a opção que mais se aproxima do que você precisa:'); return; }
      if (emailAttempt === 0) { setEmailAttempt(1); bot('Esse e-mail parece ser apenas um exemplo. Pode me enviar um e-mail válido?'); return; }
      setStage('service'); bot('Sem problema. Vou seguir pelo telefone e deixar anotado que o e-mail precisa ser confirmado. Escolha a opção que mais se aproxima do que você precisa:'); return;
    }
    if (stage === 'service') {
      if (value === 'Falar com o time') { finish({ service: value }); return; }
      setLead((l) => ({ ...l, service: value })); setStage('when'); bot('Você pretende iniciar quando?'); return;
    }
    if (stage === 'when') { setLead((l) => ({ ...l, when: value })); setStage('time'); bot('Qual horário costuma ser melhor para contato?'); return; }
    if (stage === 'time') { finish({ bestTime: value }); return; }
    bot('Pode me passar. Vou deixar essa informação junto do seu atendimento.');
  }

  const options = stage === 'service' ? services : stage === 'when' ? starts : stage === 'time' ? times : stage === 'start' ? ['Iniciar atendimento'] : [];

  return <>
    {open && <section className="fixed bottom-24 right-4 z-[70] flex h-[560px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:bottom-6 sm:right-6">
      <header className={`${online ? 'bg-slate-950' : 'bg-[#fd3661]'} px-5 py-4 text-white`}><div className="flex items-center justify-between"><div className="flex items-center gap-3"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana" className="h-12 w-12 rounded-2xl object-cover" /><div><p className="text-sm font-black">Mariana</p><p className="text-xs text-white/80">{manualMode ? 'Intervenção humana' : online ? 'Online agora' : 'Fora do horário'}</p></div></div><button onClick={() => setOpen(false)}><X className="h-4 w-4" /></button></div></header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && <div className="mx-auto mt-8 max-w-[280px] text-center"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana" className="mx-auto mb-4 h-20 w-20 rounded-3xl object-cover shadow-lg" /><p className="text-sm font-black text-slate-900 dark:text-white">Mariana</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Atendimento Cout Solutions</p></div>}
        {messages.map((m, i) => <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm ${m.role === 'user' ? 'bg-[#fd3661] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-800'}`}>{m.text}</div></div>)}
      </div>
      {options.length > 0 && !manualMode && <div className="border-t bg-white p-3 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap gap-2">{options.map((option) => <button key={option} onClick={() => send(option)} className="rounded-full border px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:text-white">{option}</button>)}</div></div>}
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="border-t bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="flex gap-2"><textarea value={text} onChange={(e) => setText(e.target.value)} rows={1} className="min-h-10 flex-1 resize-none rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Digite aqui..." /><button className="h-10 w-10 rounded-xl bg-[#fd3661] text-white"><Send className="mx-auto h-4 w-4" /></button></div></form>
    </section>}
    <button onClick={() => { setManualMode(humanControlActive()); setOpen(true); }} className={`fixed bottom-24 right-4 z-[69] flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-2xl sm:bottom-6 sm:right-6 ${online ? 'bg-slate-950 dark:bg-white dark:text-slate-950' : 'bg-[#fd3661]'}`}><span className="h-10 w-10 overflow-hidden rounded-xl"><img src={MARIANA_AVATAR_DATA_URI} alt="Mariana" className="h-full w-full object-cover" /></span><span className="hidden text-left sm:block"><span className="block text-sm font-black">Fale com o nosso time</span><span className="text-xs opacity-80">{humanControlActive() ? 'Intervenção ativa' : online ? 'Online agora' : 'Fora do horário'}</span></span></button>
  </>;
}
