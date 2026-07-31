import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Clock, LayoutTemplate, Tag, type LucideIcon } from 'lucide-react';

type Post = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image?: string;
  icon?: LucideIcon;
};

const posts: Post[] = [
  {
    id: 'como-medir-site-gera-oportunidades',
    title: 'Como medir se um site realmente gera oportunidades comerciais',
    excerpt: 'Da impressão no Google ao lead confirmado: eventos, origem, UTMs, qualificação e indicadores que não confundem clique com resultado.',
    date: '28 JUL, 2026',
    category: 'MENSURAÇÃO E CONVERSÃO',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    icon: BarChart3
  },
  {
    id: 'site-institucional-ou-landing-page',
    title: 'Site institucional ou landing page: qual é melhor para gerar leads?',
    excerpt: 'Compare os dois formatos por objetivo, origem do tráfego, SEO, confiança, mensuração e qualidade dos contatos.',
    date: '28 JUL, 2026',
    category: 'SITES E CONVERSÃO',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=85',
    icon: LayoutTemplate
  },
  {
    id: 'como-escolher-agencia-de-marketing-em-niteroi',
    title: 'Como escolher uma agência de marketing em Niterói: o que avaliar antes de contratar',
    excerpt: 'Critérios objetivos para avaliar portfólio, proposta, estratégia e alinhamento antes de fechar com uma agência de marketing em Niterói.',
    date: '24 JUN, 2026',
    category: 'MARKETING DIGITAL',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'futuro-do-seo-em-niteroi',
    title: 'O Futuro do SEO em Niterói',
    excerpt: 'Como as buscas locais estão mudando e por que empresas de Niterói precisam estruturar site, conteúdo e presença orgânica com mais estratégia.',
    date: '15 MAR, 2026',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'ia-para-pequenos-negocios',
    title: 'IA para Pequenos Negócios',
    excerpt: 'Como pequenas empresas podem usar inteligência artificial para ganhar produtividade, organizar atendimento e melhorar a geração de oportunidades.',
    date: '12 MAR, 2026',
    category: 'INTELIGÊNCIA ARTIFICIAL',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'inteligencia-artificial-nos-negocios',
    title: 'Inteligência artificial nos negócios: como usar agora e sair na frente da concorrência',
    excerpt: 'Entenda onde a IA gera impacto real em marketing, atendimento, conteúdo, dados e processos comerciais, sem cair no uso superficial de ferramentas.',
    date: '10 MAR, 2026',
    category: 'INTELIGÊNCIA ARTIFICIAL',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'marketing-de-referencia-saiba-como-planejar-a-sua-estrategia',
    title: 'Marketing de referência: como planejar uma estratégia que gera indicações qualificadas',
    excerpt: 'Como transformar recomendações, reputação e relacionamento em uma fonte mais previsível de oportunidades comerciais.',
    date: '08 MAR, 2026',
    category: 'MARKETING ESTRATÉGICO',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'o-poder-do-marketing-digital',
    title: 'O poder do marketing digital para empresas que querem crescer com estratégia',
    excerpt: 'Por que presença digital precisa unir posicionamento, site, SEO, tráfego, automação e dados para gerar oportunidades reais.',
    date: '05 MAR, 2026',
    category: 'MARKETING DIGITAL',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function Insights() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-16 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#fd3661]">Conteúdo estratégico</span>
        <h1 className="mt-4 text-4xl font-black text-slate-900 md:text-6xl dark:text-white">Insights & Estratégias</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">
          Conteúdos sobre marketing digital, SEO, inteligência artificial e presença digital para empresas que querem crescer com mais estrutura.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {posts.map((post) => {
          const Icon = post.icon;
          return (
            <Link key={post.id} to={`/insights/${post.id}`} className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-50 transition-all hover:bg-slate-100 hover:shadow-xl hover:shadow-[#fd3661]/10 dark:bg-slate-900 dark:hover:bg-slate-800">
              <div className="flex flex-col">
                <div className="aspect-video w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {post.image ? (
                    <img src={post.image} alt={`Capa do artigo ${post.title}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-950">
                      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#fd3661]/25 blur-3xl" />
                      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-blue-500/15 blur-3xl" />
                      {Icon && <Icon className="relative h-16 w-16 text-[#fd3661]" aria-hidden="true" />}
                    </div>
                  )}
                </div>

                <div className="flex flex-col p-8">
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    <span className="inline-flex h-6 min-w-0 max-w-full items-center justify-center gap-1 rounded-full bg-slate-200/50 px-3 transition-colors group-hover:bg-[#fd3661]/10 group-hover:text-[#fd3661] dark:bg-slate-800">
                      <Tag className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{post.category}</span>
                    </span>
                    <span className="inline-flex h-6 flex-shrink-0 items-center justify-center gap-1 whitespace-nowrap"><Clock className="h-3 w-3" /> {post.date}</span>
                  </div>

                  <h2 className="mb-3 min-h-[3.375rem] line-clamp-2 text-xl font-bold leading-[1.35] text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white dark:group-hover:text-[#fd3661]">{post.title}</h2>
                  <p className="min-h-[4.5rem] line-clamp-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{post.excerpt}</p>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-2 px-8 pb-8 text-sm font-bold text-[#fd3661]">
                Ler artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
