const faqItems = [
  {
    question: 'Como saber qual serviço contratar primeiro?',
    answer: 'O diagnóstico inicial identifica o gargalo prioritário antes de indicar site, SEO, tráfego, mensuração ou outra frente.'
  },
  {
    question: 'A Cout Solutions garante primeira posição ou quantidade de vendas?',
    answer: 'Não. A Cout Solutions compromete-se com escopo, implementação, mensuração e transparência, sem prometer resultados que dependem de fatores externos.'
  },
  {
    question: 'Quem executa e acompanha os projetos?',
    answer: 'A direção estratégica é conduzida por Philipe Coutinho. Parceiros podem apoiar etapas específicas, mas objetivos, validação e comunicação permanecem centralizados.'
  },
  {
    question: 'O domínio, os dados e os ativos ficam com o cliente?',
    answer: 'A titularidade e os acessos são definidos no escopo. Como princípio, domínio, contas, dados e ativos produzidos para o projeto permanecem organizados e acessíveis ao contratante.'
  },
  {
    question: 'A Cout Solutions atende somente empresas de Niterói?',
    answer: 'Não. A empresa tem origem em Niterói, mas o atendimento é digital e pode contemplar empresas de outras regiões do Brasil conforme o escopo.'
  }
];

export { faqItems };

export default function HomeFaq() {
  return (
    <section className="bg-white px-6 py-16 lg:px-10 lg:py-20" aria-labelledby="home-faq-title">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <span className="section-badge">Redução de risco</span>
          <h2 id="home-faq-title" className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">O essencial antes da contratação.</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">Escopo, responsabilidade, propriedade dos ativos e limites de promessa explicados de forma objetiva.</p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqItems.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold tracking-[-0.02em] text-slate-950 marker:hidden sm:text-lg">
                {item.question}
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 text-xl font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-3xl pr-10 text-sm leading-relaxed text-slate-600 sm:text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
