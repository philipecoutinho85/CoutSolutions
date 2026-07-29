const faqItems = [
  {
    question: 'Quais serviços a Cout Solutions oferece?',
    answer: 'A Cout Solutions atua com criação de sites e landing pages, SEO e SEO local, tráfego pago, geração e estruturação de leads, automação com inteligência artificial, desenvolvimento de aplicativos e soluções em nuvem e integrações.'
  },
  {
    question: 'A Cout Solutions atende somente empresas de Niterói?',
    answer: 'Não. A empresa tem origem em Niterói e mantém páginas específicas para mercados locais, mas o atendimento é digital e pode atender empresas de outras regiões do Brasil.'
  },
  {
    question: 'Como saber qual serviço contratar primeiro?',
    answer: 'O diagnóstico inicial avalia presença no Google, site, comunicação, tráfego, dados, processos e automações para identificar o gargalo prioritário antes de recomendar uma solução.'
  },
  {
    question: 'A inteligência artificial substitui a estratégia?',
    answer: 'Não. A Cout Solutions utiliza IA como ferramenta de análise, produtividade e automação. O diagnóstico, a arquitetura da solução, a validação e as decisões estratégicas continuam sendo tratados com critério humano.'
  },
  {
    question: 'Os cases publicados apresentam resultados comprovados?',
    answer: 'Os cases reais são anonimizados e descrevem arquitetura, entregas, evidências disponíveis e limitações. Projetos fictícios são identificados como conceituais e não recebem métricas inventadas.'
  }
];

export { faqItems };

export default function HomeFaq() {
  return (
    <section className="bg-white px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="home-faq-title">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Perguntas frequentes</span>
          <h2 id="home-faq-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Respostas diretas antes da primeira conversa.</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">Informações objetivas sobre atuação, serviços, atendimento digital, inteligência artificial e critérios de comprovação.</p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqItems.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold tracking-[-0.02em] text-slate-950 marker:hidden">
                {item.question}
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 text-xl font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl pr-12 leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
