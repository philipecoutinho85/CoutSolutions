import { ArrowRight, Bot, Target, Layers, ShieldCheck, TrendingUp, MapPin } from 'lucide-react';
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
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="flex flex-col gap-4 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-accessible dark:text-brand-accessible">
                Sobre a Cout Solutions
              </span>
              <h2 className="max-w-[900px] text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl md:leading-tight dark:text-white">
                Desde 2015, ajudando pequenas e médias empresas a crescer com marketing digital, tecnologia e inteligência artificial
              </h2>
              <div className="max-w-[860px] space-y-5 text-base font-normal leading-relaxed text-slate-500 md:text-lg dark:text-slate-400">
                <p>
                  A Cout Solutions nasceu em 2015, em Niterói, com um propósito claro: ajudar pequenas e médias empresas a competirem melhor no digital. Naquele momento, muitas empresas ainda tratavam presença online como algo secundário. Ter um site, aparecer no Google, comunicar valor e transformar visitantes em contatos qualificados parecia distante para negócios que não tinham grandes estruturas de marketing.
                </p>
                <p>
                  Com o tempo, o mercado mudou. O marketing deixou de ser apenas divulgação e passou a exigir estratégia, dados, SEO, criação de sites profissionais, tráfego pago, automação e inteligência artificial aplicada aos processos comerciais. A Cout Solutions evoluiu junto com esse movimento para se tornar mais do que uma agência de marketing digital em Niterói: uma estrutura de crescimento digital para empresas que precisam sair do improviso e operar com mais clareza.
                </p>
                <p>
                  Hoje, unimos marketing, tecnologia e IA para diagnosticar gargalos, organizar a presença digital e construir caminhos mais inteligentes de aquisição. Antes de recomendar um site, uma campanha ou uma automação, buscamos entender o que realmente está impedindo a empresa de crescer. É dessa leitura estratégica que nasce o Cout Growth Scan, nosso diagnóstico proprietário para identificar onde sua presença digital está travando oportunidades.
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
              <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-[#fd3661]/20 blur-3xl" />
              <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-slate-900/10 blur-3xl dark:bg-white/10" />

              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-2xl shadow-slate-900/15 dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
                  alt="Cout Solutions em Niterói, empresa de marketing digital, tecnologia e inteligência artificial para pequenas e médias empresas"
                  className="h-[520px] w-full object-cover opacity-80 mix-blend-luminosity transition-transform duration-700 hover:scale-105 sm:h-[580px] lg:h-[620px]"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-950/50 to-[#fd3661]/35" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(253,54,97,0.35),transparent_35%)]" />

                <div className="absolute left-5 top-5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:left-6 sm:top-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                    <MapPin className="h-4 w-4 text-[#fd3661]" />
                    Niterói, RJ
                  </div>
                  <p className="mt-1 text-2xl font-black leading-none">Desde 2015</p>
                </div>

                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/15 bg-slate-950/75 p-5 text-white shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:p-6">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-accessible dark:text-brand-accessible">
                    <TrendingUp className="h-4 w-4" />
                    Estrutura de crescimento digital
                  </div>
                  <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                    Marketing, tecnologia e IA conectados ao crescimento da sua empresa.
                  </h3>
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs font-bold uppercase tracking-wider text-white/75">
                    <div className="rounded-xl border border-white/10 bg-white/10 px-3 py-3">SEO</div>
                    <div className="rounded-xl border border-white/10 bg-white/10 px-3 py-3">Sites</div>
                    <div className="rounded-xl border border-white/10 bg-white/10 px-3 py-3">IA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-16">
            <h3 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white">O que torna nossa atuação diferente:</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-white dark:group-hover:text-brand-accessible">IA aplicada com critério</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Usamos inteligência artificial como ferramenta de análise, produtividade e automação, não como promessa vazia.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-white dark:group-hover:text-brand-accessible">Diagnóstico antes da execução</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Entendemos o negócio, o mercado e os gargalos antes de indicar criação de site, SEO, tráfego pago ou automação.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <Layers className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-white dark:group-hover:text-brand-accessible">Marketing conectado à tecnologia</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Integramos posicionamento, páginas, conteúdo, Google, mídia paga, dados e fluxos digitais em uma mesma estrutura.</p>
                </div>
              </div>

              <div className="group relative flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-white dark:group-hover:text-brand-accessible">Clareza e transparência</h4>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Você entende o que está sendo feito, por que aquilo importa e como cada etapa contribui para o crescimento digital.</p>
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
              Antes de contratar site, SEO ou tráfego, descubra o que está travando seu crescimento digital
            </h2>
            <p className="max-w-xl text-sm text-slate-400 md:text-base">
              Inicie o Cout Growth Scan e entenda se o problema está na sua presença no Google, no site, na comunicação, no tráfego, nos dados ou na falta de automação.
            </p>
          </div>
          <button
            type="button"
            onClick={openGrowthScan}
            className="group flex h-14 min-w-[220px] items-center justify-center gap-2 rounded-xl bg-brand-accessible px-8 text-base font-bold text-white shadow-xl shadow-[#fd3661]/20 transition-all hover:bg-brand-accessible-hover hover:shadow-[#fd3661]/40 active:scale-95"
          >
            Iniciar Cout Growth Scan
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
