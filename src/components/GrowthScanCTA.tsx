import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import GrowthScanModal from './GrowthScanModal';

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
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/10 md:p-10 dark:border-slate-800">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/15 text-[#fd3661]">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  Pronto para inovar seu negócio?
                </h2>
                <p className="text-base leading-relaxed text-slate-300 md:text-lg">
                  Nossa equipe de especialistas está pronta para ajudar sua empresa a inovar mais, crescer mais e usar tecnologia com estratégia.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openGrowthScan}
              className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-accessible px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#fd3661]/25 transition-all hover:bg-brand-accessible-hover active:scale-[0.98] sm:w-fit lg:flex-shrink-0"
            >
              Quero Minha Análise Gratuita
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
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
