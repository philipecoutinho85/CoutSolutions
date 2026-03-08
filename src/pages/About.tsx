import { ArrowRight, Brush, Code, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="flex w-full flex-col items-center">
      {/* Hero / About Section */}
      <section className="flex w-full max-w-[960px] flex-col items-center px-6 py-16 text-center md:py-24">
        <span className="mb-4 text-sm font-bold uppercase tracking-widest text-[#e63946]">
          Quem Somos
        </span>
        <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
          Sobre a CoutSolutions
        </h2>
        <div className="mb-8 h-1 w-16 rounded-full bg-[#e63946]"></div>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
          Somos um hub de inovação e soluções digitais focado em transformar ideias em resultados tangíveis. Nossa missão é entregar tecnologia de ponta com design centrado no usuário, impulsionando o crescimento sustentável de negócios no ambiente digital moderno.
        </p>
      </section>

      {/* Solutions Section */}
      <section className="w-full border-y border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl">
                Nossas Soluções
              </h2>
              <p className="max-w-md text-slate-500">
                Tecnologia e estratégia unidas para resolver os desafios do seu negócio.
              </p>
            </div>
            <button className="group flex items-center gap-1 text-sm font-bold text-[#e63946] hover:text-red-600">
              Ver todas as soluções
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#e63946] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#e63946]/10 text-[#e63946]">
                <Lightbulb className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900">Consultoria Digital</h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  Estratégias personalizadas baseadas em dados para acelerar a transformação digital e otimizar processos do seu negócio.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#e63946] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#e63946] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#e63946]/10 text-[#e63946]">
                <Code className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900">Desenvolvimento Web</h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  Criação de sites, e-commerces e aplicações web robustas, escaláveis e focadas em alta performance e SEO.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#e63946] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-lg">
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#e63946] transition-all duration-500 ease-out group-hover:w-full"></div>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#e63946]/10 text-[#e63946]">
                <Brush className="h-7 w-7" />
              </div>
              <div className="flex flex-grow flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900">Design UX/UI</h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  Interfaces intuitivas e experiências de usuário memoráveis que encantam clientes e aumentam taxas de conversão.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-sm font-bold text-[#e63946] transition-all group-hover:gap-3">
                  Saiba mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[960px] px-6 py-20 text-center">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 md:text-3xl">
          Pronto para inovar seu negócio?
        </h2>
        <button className="inline-flex h-12 items-center justify-center rounded-lg bg-[#e63946] px-8 text-base font-bold text-white shadow-lg shadow-[#e63946]/20 transition-colors hover:bg-red-600">
          Fale com um especialista
        </button>
      </section>
    </div>
  );
}
