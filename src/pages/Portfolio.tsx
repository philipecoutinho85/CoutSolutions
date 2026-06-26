import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';

const projects = [
  {
    title: 'Raiz Token',
    description: 'Plataforma inovadora criada para democratizar acessos, tokenização de ativos e transparência financeira em projetos de crowdfunding.',
    image: '/raiz-token.svg',
    category: 'INOVAÇÃO & IMPACTO',
    badge: 'Crowdfunding com governança',
    headline: 'Uma nova forma de aproximar pessoas, impacto social e transparência.',
    overview: 'A Raiz Token nasceu para resolver um problema clássico do financiamento coletivo: confiança. O projeto combina experiência digital, governança, curadoria e uma lógica simbólica de tokens para tornar apoios mais claros, rastreáveis e compreensíveis.',
    enchantment: 'Mais do que uma plataforma, a Raiz Token foi pensada como um ecossistema de credibilidade: cada projeto precisa transmitir segurança, propósito e responsabilidade para que o usuário sinta que está participando de algo sério.',
    highlights: [
      'Arquitetura digital para crowdfunding de impacto',
      'Sistema de tokens simbólicos com lógica clara para o usuário',
      'Foco em transparência, prestação de contas e confiança',
      'Experiência pensada para reduzir fricção e aumentar credibilidade'
    ],
    result: 'Um projeto proprietário que demonstra capacidade de unir marketing, produto digital, tecnologia, posicionamento e narrativa de impacto em uma solução com potencial de escala.'
  },
  {
    title: 'Find Bar',
    description: 'Aplicativo interativo criado para transformar descobertas, experiência mobile e curadoria digital em bares e restaurantes.',
    image: '/find-bar.svg',
    category: 'APP & EXPERIÊNCIA DIGITAL',
    badge: 'Descoberta local e experiência mobile',
    headline: 'Um app para transformar a forma como pessoas descobrem bares, eventos e experiências locais.',
    overview: 'O Find Bar foi concebido como uma experiência digital voltada para descoberta, socialização e curadoria. A ideia central é conectar pessoas a bares, eventos, cardápios e ambientes de forma mais simples, visual e interativa.',
    enchantment: 'O diferencial está na sensação de descoberta: o usuário não apenas pesquisa um lugar, ele encontra uma possibilidade de experiência. A jornada foi pensada para ser leve, mobile-first e próxima do comportamento real de quem decide onde sair.',
    highlights: [
      'Conceito de aplicativo mobile orientado à descoberta local',
      'Experiência pensada para bares, restaurantes e eventos',
      'Potencial para listagens, destaque premium e relacionamento com estabelecimentos',
      'Interface com foco em decisão rápida, visual e contextual'
    ],
    result: 'Um projeto que demonstra visão de produto, design de experiência, estratégia de monetização e capacidade de transformar comportamento social em oportunidade digital.'
  },
  {
    title: 'Axis Growth',
    description: 'Plataforma estratégica criada para impulsionar crescimento, inteligência comercial e eficiência operacional em assessorias de investimento.',
    image: '/axis-growth.svg',
    category: 'FINTECH & GROWTH PLATFORM',
    badge: 'Inteligência comercial para assessorias',
    headline: 'Uma plataforma estratégica para transformar dados, metas e operação em crescimento comercial.',
    overview: 'Axis Growth foi pensada para assessorias de investimento que precisam organizar inteligência comercial, performance, acompanhamento e eficiência operacional em um ambiente mais estratégico.',
    enchantment: 'O projeto combina lógica de crescimento, leitura de dados e visão de gestão. A proposta é sair do improviso operacional e criar uma camada de inteligência para apoiar decisões comerciais com mais clareza.',
    highlights: [
      'Estrutura voltada para growth, performance e gestão comercial',
      'Conceito de plataforma para assessorias de investimento',
      'Foco em eficiência operacional, dados e acompanhamento de metas',
      'Design de produto orientado à tomada de decisão'
    ],
    result: 'Um projeto que reforça a capacidade da Cout Solutions de pensar soluções complexas para mercados regulados, competitivos e orientados a performance.'
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="w-full bg-slate-50 py-24 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 text-center lg:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fd3661]">Portfólio</span>
          <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-5xl dark:text-white">Projetos de Impacto</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            Conheça projetos que traduzem nossa capacidade de unir estratégia, tecnologia, design e visão de negócio em soluções digitais proprietárias.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900 dark:border dark:border-slate-800">
              <div className="aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={`Projeto ${project.title} desenvolvido pela Cout Solutions`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">{project.category}</span>
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{project.description}</p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Ver detalhes do projeto ${project.title}`}
                  className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors hover:text-[#fd3661] dark:text-slate-300 dark:hover:text-[#fd3661]"
                >
                  Ver Detalhes <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-950 dark:border dark:border-slate-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 sm:px-7">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold uppercase tracking-[0.22em] text-[#fd3661]">{selectedProject.category}</p>
                <h3 id="portfolio-modal-title" className="truncate text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="bg-black p-6 sm:p-8 lg:flex lg:items-center">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <img
                      src={selectedProject.image}
                      alt={`Identidade visual do projeto ${selectedProject.title}`}
                      className="h-full w-full object-cover"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#fd3661]">
                    <Sparkles className="h-4 w-4" />
                    {selectedProject.badge}
                  </div>

                  <h4 className="text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {selectedProject.headline}
                  </h4>

                  <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {selectedProject.overview}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#fd3661]/20 bg-[#fd3661]/5 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#fd3661]">Por que encanta</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {selectedProject.enchantment}
                    </p>
                  </div>

                  <div className="mt-7">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-900 dark:text-white">Destaques do projeto</p>
                    <div className="mt-4 grid gap-3">
                      {selectedProject.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-900">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 rounded-2xl bg-slate-900 p-5 text-white">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#fd3661]">Resultado estratégico</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{selectedProject.result}</p>
                  </div>

                  <a
                    href="/#contact"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-red-600 sm:w-auto"
                    onClick={() => setSelectedProject(null)}
                  >
                    Quero criar um projeto com esse nível <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
