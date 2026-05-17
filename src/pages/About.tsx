import { ArrowRight, Brush, Code, Lightbulb, Bot, Target, Layers, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import GrowthScanModal from '../components/GrowthScanModal';
import { trackEvent } from '../lib/analytics';

export default function About() {
  const [isGrowthScanOpen, setIsGrowthScanOpen] = useState(false);

  const openGrowthScan = () => {
    setIsGrowthScanOpen(true);
    trackEvent('growthscan_open', {
      source: 'about_cta'
    });
  };

  const scrollToContact = () => {
    setIsGrowthScanOpen(false);

    window.setTimeout(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* Hero / About Section */}
      <section className="bg-white px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">
              Quem Somos
            </span>
            <h2 className="max-w-[800px] text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl md:leading-tight dark:text-white">
              Somos seu parceiro digital
            </h2>
            <div className="max-w-[720px] space-y-4 text-base font-normal leading-relaxed text-slate-500 md:text-lg dark:text-slate-400">
              <p>
                Hoje, somos um hub completo de solucoes digitais com IA, o que significa que enquanto voce se concentra no seu negocio, nos cuidamos de todo o ecossistema digital: da estrategia ao pixel, do SEO ao aplicativo.
              </p>
            </div>
          </div>

          <div className="pt-8">
            <h3 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white">O que nos diferencia:</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">IA aplicada em cada etapa</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Não como buzzword, mas como ferramenta real de análise e automação.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">Visão de negócio, não de fornecedor</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Entendemos seu mercado antes de recomendar qualquer solução.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Layers className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">Hub completo sob um mesmo teto</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Menos ruído, mais resultado, uma única equipe responsável.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">Transparência total</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Você sabe exatamente o que está sendo feito e por que.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] px-6 py-20">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-slate-900 p-8 text-center md:flex-row md:p-12 md:text-left dark:bg-slate-900/50 dark:border dark:border-slate-800">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">
              Pronto para inovar seu negocio?
            </h2>
            <p className="max-w-xl text-sm text-slate-400 md:text-base">
              Nossa equipe de especialistas esta pronta para ajudar sua empresa a inovar mais, crescer mais com tecnologia e inovação.
            </p>
          </div>
          <button
            type="button"
            onClick={openGrowthScan}
            className="group flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-8 text-base font-bold text-white shadow-xl shadow-[#fd3661]/20 transition-all hover:bg-red-600 hover:shadow-[#fd3661]/40 active:scale-95"
          >
            Quero Minha Analise Gratuita
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      <GrowthScanModal
        isOpen={isGrowthScanOpen}
        onClose={() => setIsGrowthScanOpen(false)}
        onRequestContact={scrollToContact}
      />
    </div>
  );
}
