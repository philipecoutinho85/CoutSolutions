import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag } from 'lucide-react';

const posts = [
  {
    id: 'seo-futuro',
    title: 'O Futuro do SEO em Niterói',
    excerpt: 'Como as buscas locais estão mudando e como sua agência digital pode se preparar.',
    date: '15 Mar, 2024',
    category: 'SEO'
  },
  {
    id: 'ia-negocios',
    title: 'IA para Pequenos Negócios',
    excerpt: 'Descubra como a automação pode reduzir custos na sua agência digital em Niterói.',
    date: '10 Mar, 2024',
    category: 'Inteligência Artificial'
  },
  {
    id: 'marketing-performance',
    title: 'Marketing de Performance',
    excerpt: 'Estratégias de tráfego pago para escalar sua agência digital em Niterói.',
    date: '05 Mar, 2024',
    category: 'Marketing'
  }
];

export default function Insights() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-black text-slate-900 md:text-6xl dark:text-white">Insights & Estratégia</h1>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">O que há de mais novo em tecnologia e marketing digital.</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} to={`/article/${post.id}`} className="group flex flex-col gap-4">
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <img 
                src={`https://picsum.photos/seed/${post.id}/800/450`} 
                alt={post.title}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> {post.category}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.date}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 transition-colors group-hover:text-[#e63946] dark:text-white dark:group-hover:text-[#e63946]">{post.title}</h2>
            <p className="text-slate-500 dark:text-slate-400">{post.excerpt}</p>
            <div className="mt-2 flex items-center gap-2 text-sm font-bold text-[#e63946]">
              Ler Artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
