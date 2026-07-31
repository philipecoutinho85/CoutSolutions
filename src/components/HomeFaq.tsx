const faqItems = [
  {
    question: 'Quais serviços a Cout Solutions oferece?',
    answer: 'A estrutura principal reúne sites e landing pages, SEO, tráfego pago e mensuração de leads. Automação com inteligência artificial, aplicativos e soluções em nuvem entram como capacidades complementares quando existe justificativa operacional.'
  },
  {
    question: 'Como saber qual serviço contratar primeiro?',
    answer: 'O diagnóstico inicial avalia oferta, site, presença no Google, tráfego, dados e atendimento. A recomendação parte do gargalo prioritário e pode indicar que a empresa ainda não precisa contratar todos os serviços.'
  },
  {
    question: 'O diagnóstico inicial é uma proposta comercial disfarçada?',
    answer: 'Não. A primeira leitura organiza o contexto, aponta gargalos percebidos e verifica se existe encaixe. Uma proposta só é apresentada quando há problema, escopo e responsabilidade minimamente claros.'
  },
  {
    question: 'A Cout Solutions garante primeira posição ou quantidade de vendas?',
    answer: 'Não. Busca orgânica, mídia e conversão dependem de concorrência, investimento, oferta, atendimento e fatores externos. A Cout Solutions compromete-se com escopo, implementação, mensuração e transparência — não com promessas que não controla.'
  },
  {
    question: 'Quem executa e acompanha os projetos?',
    answer: 'A direção estratégica é conduzida por Philipe Coutinho. Conforme o escopo, ferramentas e parceiros podem apoiar etapas específicas, mas objetivos, decisões, validação e comunicação permanecem centralizados.'
  },
  {
    question: 'O domínio, os dados e os ativos ficam com o cliente?',
    answer: 'A titularidade e os acessos são definidos no escopo. Como princípio, domínio, contas, dados e ativos produzidos para o projeto devem permanecer organizados e acessíveis ao contratante, respeitando licenças e serviços de terceiros.'
  },
  {
    question: 'É obrigatório investir em anúncios?',
    answer: 'Não. O diagnóstico pode indicar SEO, melhoria de páginas, mensuração ou organização do atendimento antes de ampliar mídia. Tráfego pago é recomendado quando existe objetivo, página, rastreamento e capacidade de tratar os contatos.'
  },
  {
    question: 'A Cout Solutions atende somente empresas de Niterói?',
    answer: 'Não. A empresa tem origem em Niterói, mas o atendimento é digital e pode contemplar empresas de outras regiões do Brasil. A viabilidade depende do problema, do escopo e do encaixe operacional.'
  },
  {
    question: 'Como os resultados são acompanhados?',
    answer: 'Os indicadores dependem do projeto, mas podem incluir origem dos acessos, eventos, formulários, contatos, custo de aquisição, consultas de busca e qualidade percebida pelo atendimento. Atividade isolada, como clique ou impressão, não é tratada automaticamente como resultado comercial.'
  },
  {
    question: 'Os cases e depoimentos publicados são reais?',
    answer: 'Os cases reais são anonimizados e descrevem arquitetura, entregas, evidências disponíveis e limitações. Projetos fictícios são identificados como conceituais. Depoimentos publicados preservam a grafia original e não recebem cargos, empresas ou resultados que não tenham sido autorizados.'
  }
];

export { faqItems };

export default function HomeFaq() {
  return (
    <section className="bg-white px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="home-faq-title">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <span className="section-badge">Redução de risco</span>
          <h2 id="home-faq-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Respostas que precisam estar claras antes da contratação.</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">Escopo, responsabilidade, propriedade dos ativos, mensuração e limites de promessa explicados sem depender da primeira reunião.</p>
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
