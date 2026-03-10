import { ArrowRight, Brush, Code, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="flex w-full flex-col items-center">
      {/* Hero / About Section */}
      <section className="flex w-full max-w-[960px] flex-col items-center px-6 py-16 text-center md:py-24">
        <span className="mb-4 text-sm font-bold uppercase tracking-widest text-[#fd3661]">
          Quem Somos
        </span>
        <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
          Sobre a Cout Solutions
        </h2>
        <div className="mb-8 h-1 w-16 rounded-full bg-[#fd3661]"></div>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl dark:text-slate-400">
          Somos um hub de inovação e soluções digitais focado em transformar ideias em resultados tangíveis. Nossa missão é entregar tecnologia de ponta com design centrado no usuário, impulsionando o crescimento sustentável de negócios no ambiente digital moderno.
        </p>
      </section>

      {/* Solutions Section */}
      <section className="w-full border-y border-slate-100 bg-white py-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl dark:text-white">
                Nossas Soluções
              </h2>
              <p className="max-w-md text-slate-500 dark:text-slate-400">
                Tecnologia e estratégia unidas para resolver os desafios do seu negócio.
              </p>
            </div>
            <button className="group flex items-center gap-1 text-sm font-bold text-[#fd3661] hover:text-red-600">
              Ver todas as soluções
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fd3661] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fd3661]/10 text-[#fd3661]">
                <Lightbulb className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Consultoria Digital</h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Estratégias personalizadas baseadas em dados para acelerar a transformação digital e otimizar processos do seu negócio.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#fd3661] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fd3661] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fd3661]/10 text-[#fd3661]">
                <Code className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Desenvolvimento Web</h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Criação de sites, e-commerces e aplicações web robustas, escaláveis e focadas em alta performance e SEO.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#fd3661] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fd3661] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fd3661]/10 text-[#fd3661]">
                <Brush className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Design UX/UI</h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Interfaces intuitivas e experiências de usuário memoráveis que encantam clientes e aumentam taxas de conversão.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#fd3661] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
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
              Pronto para inovar seu negócio?
            </h2>
            <p className="max-w-xl text-sm text-slate-400 md:text-base">
              Nossa equipe de especialistas está pronta para ajudar sua empresa a alcançar novos patamares com tecnologia e inovação.
            </p>
          </div>
          <button className="group flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-8 text-base font-bold text-white shadow-xl shadow-[#fd3661]/20 transition-all hover:bg-red-600 hover:shadow-[#fd3661]/40 active:scale-95">
            Fale com um Especialista
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
}
