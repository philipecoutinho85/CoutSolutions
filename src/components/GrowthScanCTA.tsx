import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import GrowthScanModal from './GrowthScanModal';

const analysisPoints = [
  'clareza da presença digital',
  'site e experiência mobile',
  'visibilidade no Google',
  'tráfego e acompanhamento de dados',
  'automação e próximo gargalo prioritário'
];

export default function GrowthScanCTA() {
  const [isOpen, setIsOpen] = useState(false);

  const openGrowthScan = () => {
    setIsOpen(true);
    trackEvent('growthscan_open');
  };

  const scrollToContact = () => {
    setIsOpen(false);

    window.setTimeout(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <>
      <section className="bg-white px-4 py-16 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-7 text-white shadow-xl shadow-slate-950/10 md:p-10 dark:border-slate-800">
          <div className="grid gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="flex max-w-3xl flex-col gap-4">
              <span className="section-badge section-badge-dark"><Sparkles className="h-4 w-4" /> Diagnóstico inicial</span>
              <div className="flex flex-col gap-3">
                <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  Descubra qual gargalo precisa ser tratado primeiro.
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  O GrowthScan faz uma leitura interativa da estrutura digital e indica uma prioridade inicial. Ele não promete crescimento automático nem substitui uma análise aprofundada do negócio.
                </p>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {analysisPoints.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fd3661]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fd3661]">O que você recebe</p>
              <p className="mt-4 text-lg font-semibold leading-snug">Uma leitura inicial, um nível de maturidade e a frente de trabalho mais coerente com suas respostas.</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">A ferramenta é gratuita, leva poucos minutos e não exige contratação.</p>
              <button
                type="button"
                onClick={openGrowthScan}
                className="group mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#fd3661]/25 transition-all hover:bg-red-600 active:scale-[0.98]"
              >
                Fazer diagnóstico inicial
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <GrowthScanModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onRequestContact={scrollToContact}
      />
    </>
  );
}
