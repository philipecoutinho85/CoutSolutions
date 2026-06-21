import { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Search as SearchIcon } from 'lucide-react';
import { applySeoMeta } from '../lib/seoMeta';

const allContent = [
  { id: 'home', title: 'Início', path: '/', type: 'Página', content: 'Inovação que Estrutura o Futuro Digital. Hub de soluções digitais.' },
  { id: 'about', title: 'Sobre Nós', path: '/#about', type: 'Página', content: 'Somos um hub de inovação e soluções digitais focado em transformar ideias em resultados tangíveis.' },
  { id: 'services', title: 'Serviços', path: '/#services', type: 'Página', content: 'Desenvolvimento Web, Design UX/UI, IA e Automação, Consultoria Digital.' },
  { id: 'portfolio', title: 'Portfólio', path: '/#portfolio', type: 'Página', content: 'Projetos de sucesso, casos de estudo e clientes satisfeitos.' },
  { id: 'insights', title: 'Insights', path: '/insights', type: 'Página', content: 'O que há de mais novo em tecnologia e marketing digital.' },
  { id: 'seo-futuro', title: 'O Futuro do SEO em Niterói', path: '/insights/futuro-do-seo-em-niteroi', type: 'Artigo', content: 'Como as buscas locais estão mudando e como sua agência digital pode se preparar.' },
  { id: 'ia-negocios', title: 'IA para Pequenos Negócios', path: '/insights/ia-para-pequenos-negocios', type: 'Artigo', content: 'Descubra como a automação pode reduzir custos na sua agência digital em Niterói.' },
  { id: 'inteligencia-artificial-negocios', title: 'Inteligência artificial nos negócios: como usar agora e sair na frente da concorrência', path: '/insights/inteligencia-artificial-nos-negocios', type: 'Artigo', content: 'Saiba como aplicar inteligência artificial no seu negócio agora. Ferramentas acessíveis, resultados reais e por que esperar está custando clientes para sua empresa.' },
];

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  useEffect(() => {
    return applySeoMeta({
      title: query ? `Busca por ${query} | Cout Solutions` : 'Busca | Cout Solutions',
      description: 'Página de resultados de busca interna da Cout Solutions.',
      canonicalUrl: 'https://www.coutsolutions.com.br/search',
      robots: 'noindex, follow'
    });
  }, [query]);

  const results = allContent.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-24 lg:px-10 min-h-[70vh]">
      <div className="mb-12">
        <h1 className="text-3xl font-black text-slate-900 md:text-5xl dark:text-white">
          Resultados da Busca
        </h1>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
          Mostrando resultados para: <span className="font-bold text-slate-900 dark:text-white">"{query}"</span>
        </p>
      </div>

      {results.length > 0 ? (
        <div className="flex flex-col gap-6">
          {results.map((result) => (
            <Link 
              key={result.id} 
              to={result.path}
              className="group flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all hover:border-[#fd3661]/30 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-[#fd3661]/30 dark:hover:bg-slate-900"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fd3661]">
                {result.type}
              </div>
              <h2 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white dark:group-hover:text-[#fd3661]">
                {result.title}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {result.content}
              </p>
              <div className="mt-2 flex items-center gap-2 text-sm font-bold text-[#fd3661]">
                Acessar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-100 bg-slate-50 py-20 text-center dark:border-slate-800 dark:bg-slate-900/50">
          <SearchIcon className="mb-4 h-12 w-12 text-slate-300 dark:text-slate-600" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Nenhum resultado encontrado</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Tente buscar por outros termos ou navegue pelo menu principal.
          </p>
        </div>
      )}
    </div>
  );
}
