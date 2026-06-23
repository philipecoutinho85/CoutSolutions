import React, { useEffect, useState } from 'react';

const CONTROL_KEY = 'cout-mariana-human-control';

export default function MarianaControl() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(localStorage.getItem(CONTROL_KEY) === 'on');
  }, []);

  function toggle() {
    const next = !active;
    setActive(next);
    localStorage.setItem(CONTROL_KEY, next ? 'on' : 'off');
  }

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-4xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.28em] text-[#fd3661]">Cout Smart Sales</p>
        <h1 className="text-3xl font-black tracking-tight md:text-5xl">Controle da Mariana</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Ative este modo para pausar a condução automática em novos atendimentos.</p>
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-black">Modo intervenção</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Status atual: {active ? 'ativo' : 'inativo'}</p>
          <button onClick={toggle} className={`mt-5 rounded-xl px-5 py-3 text-sm font-black text-white ${active ? 'bg-[#fd3661]' : 'bg-slate-950'}`}>{active ? 'Desativar intervenção' : 'Ativar intervenção'}</button>
        </div>
      </div>
    </section>
  );
}
