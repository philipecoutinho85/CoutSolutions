import React, { useEffect, useMemo, useState } from 'react';
import { Download, Eye, RefreshCw, Search, Thermometer, Trash2 } from 'lucide-react';

type PageVisit = {
  path: string;
  title: string;
  startedAt: string;
  durationMs: number;
  category: string;
};

type VisitorContext = {
  currentPath: string;
  currentTitle: string;
  currentCategory: string;
  startedAt: string;
  lastSeenAt: string;
  pageHistory: PageVisit[];
  interestSignals: string[];
};

type StoredLead = {
  id: string;
  createdAt: string;
  lead: {
    name?: string;
    whatsapp?: string;
    intent?: string;
    mainPain?: string;
    urgency?: string;
    bestTime?: string;
    score: number;
    temperature: 'Frio' | 'Morno' | 'Quente';
    summary: string;
  };
  messages: Array<{ role: 'assistant' | 'user'; text: string; createdAt: string }>;
  visitorContext?: VisitorContext;
};

const STORAGE_KEY = 'cout-mariana-leads';

function loadLeads(): StoredLead[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function formatDuration(durationMs: number) {
  const seconds = Math.round(durationMs / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}min ${remainingSeconds}s`;
}

function exportCsv(leads: StoredLead[]) {
  const headers = ['Data', 'Nome', 'WhatsApp', 'Interesse declarado', 'Interesse por navegação', 'Página atual', 'Dor', 'Urgência', 'Melhor horário', 'Score', 'Temperatura', 'Resumo'];
  const rows = leads.map((item) => [
    new Date(item.createdAt).toLocaleString('pt-BR'),
    item.lead.name || '',
    item.lead.whatsapp || '',
    item.lead.intent || '',
    item.visitorContext?.interestSignals?.join(' | ') || '',
    item.visitorContext?.currentTitle || '',
    item.lead.mainPain || '',
    item.lead.urgency || '',
    item.lead.bestTime || '',
    String(item.lead.score || 0),
    item.lead.temperature || '',
    item.lead.summary || '',
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `leads-mariana-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function MarianaCRM() {
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setLeads(loadLeads());
  }, []);

  const filteredLeads = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return leads;
    return leads.filter((item) => JSON.stringify(item).toLowerCase().includes(normalized));
  }, [leads, query]);

  const totals = useMemo(() => ({
    total: leads.length,
    hot: leads.filter((item) => item.lead.temperature === 'Quente').length,
    warm: leads.filter((item) => item.lead.temperature === 'Morno').length,
    cold: leads.filter((item) => item.lead.temperature === 'Frio').length,
    withJourney: leads.filter((item) => item.visitorContext?.pageHistory?.length).length,
  }), [leads]);

  function refresh() {
    setLeads(loadLeads());
  }

  function clearLeads() {
    localStorage.removeItem(STORAGE_KEY);
    setLeads([]);
  }

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 dark:bg-slate-950 dark:text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.28em] text-[#fd3661]">Cout Smart Sales</p>
            <h1 className="text-3xl font-black tracking-tight md:text-5xl">CRM da Mariana</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Visualização local de leads, conversas e jornada de páginas acessadas. Na próxima etapa, esses dados devem ir para uma API e banco próprio da Cout Solutions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={refresh} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#fd3661]/40 hover:text-[#fd3661] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
              <RefreshCw className="h-4 w-4" /> Atualizar
            </button>
            <button onClick={() => exportCsv(filteredLeads)} className="inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#fd3661]/20 transition hover:bg-red-600">
              <Download className="h-4 w-4" /> Exportar CSV
            </button>
            <button onClick={clearLeads} className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950 dark:text-red-300">
              <Trash2 className="h-4 w-4" /> Limpar
            </button>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-5">
          {[['Total', totals.total], ['Quentes', totals.hot], ['Mornos', totals.warm], ['Frios', totals.cold], ['Com jornada', totals.withJourney]].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-950">
            <Search className="h-5 w-5 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por nome, interesse, página, dor ou telefone..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {filteredLeads.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">Nenhum lead encontrado ainda.</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLeads.map((item) => (
                <article key={item.id} className="p-5 transition hover:bg-slate-50 dark:hover:bg-slate-950/60">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-black">{item.lead.name || 'Lead sem nome'}</h2>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          <Thermometer className="h-3.5 w-3.5" /> {item.lead.temperature} • {item.lead.score || 0}
                        </span>
                        {item.visitorContext?.interestSignals?.length ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#fd3661]/10 px-3 py-1 text-xs font-bold text-[#fd3661]">
                            <Eye className="h-3.5 w-3.5" /> {item.visitorContext.interestSignals.slice(0, 2).join(' • ')}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(item.createdAt).toLocaleString('pt-BR')}</p>
                      <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.lead.summary}</p>
                    </div>
                    {item.lead.whatsapp && (
                      <a href={`https://wa.me/55${item.lead.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-500 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-600">
                        Chamar no WhatsApp
                      </a>
                    )}
                  </div>

                  {item.visitorContext?.pageHistory?.length ? (
                    <details className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                      <summary className="cursor-pointer text-sm font-bold text-slate-700 dark:text-slate-300">Ver páginas acessadas</summary>
                      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                        {item.visitorContext.pageHistory.map((page, index) => (
                          <div key={`${item.id}-page-${index}`} className="grid gap-2 border-b border-slate-100 p-3 text-sm last:border-b-0 dark:border-slate-800 md:grid-cols-[1.5fr_1fr_0.5fr]">
                            <div>
                              <strong className="block text-slate-800 dark:text-slate-200">{page.title}</strong>
                              <span className="text-xs text-slate-500">{page.path}</span>
                            </div>
                            <div className="text-slate-600 dark:text-slate-400">{page.category}</div>
                            <div className="font-bold text-slate-700 dark:text-slate-300">{formatDuration(page.durationMs)}</div>
                          </div>
                        ))}
                      </div>
                    </details>
                  ) : null}

                  <details className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                    <summary className="cursor-pointer text-sm font-bold text-slate-700 dark:text-slate-300">Ver conversa</summary>
                    <div className="mt-4 space-y-2">
                      {item.messages.map((message, index) => (
                        <div key={`${item.id}-${index}`} className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          <strong>{message.role === 'user' ? 'Lead' : 'Mariana'}:</strong> {message.text}
                        </div>
                      ))}
                    </div>
                  </details>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
