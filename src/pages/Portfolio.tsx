import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Raiz Token',
    description: 'Startup de crowdfunding com tokenização que transforma apoio a projetos em uma experiência mais transparente, acessível e conectada ao impacto real.',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=800&q=80',
    category: 'INOVAÇÃO & IMPACTO'
  },
  {
    title: 'FindBar',
    description: 'Aplicativo de descoberta para bares e restaurantes que une geolocalização, experiência mobile e curadoria digital para transformar a forma como pessoas encontram onde sair.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    category: 'APP & EXPERIÊNCIA DIGITAL'
  },
  {
    title: 'Plataforma de Expansão Financeira',
    description: 'Sistema digital desenvolvido para estruturar crescimento comercial, gestão estratégica e performance operacional em operações do mercado financeiro.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    category: 'FINTECH & GROWTH PLATFORM'
  }
];

export default function Portfolio() {
  return (
    <section className="w-full bg-slate-50 py-24 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 text-center lg:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fd3661]">Portfólio</span>
          <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-5xl dark:text-white">Projetos de Impacto</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            Conheça alguns dos resultados que entregamos para empresas que buscam excelência digital.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-slate-900 dark:border dark:border-slate-800">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fd3661]">{project.category}</span>
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{project.description}</p>
                <button className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#fd3661] dark:text-slate-300 dark:hover:text-[#fd3661]">
                  Ver Detalhes <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
