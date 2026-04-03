import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag } from 'lucide-react';

const posts = [
  {
    id: 'seo-futuro',
    title: 'O Futuro do SEO em Niterói',
    excerpt: 'Como as buscas locais estão mudando e como sua agência digital pode se preparar.',
    date: '15 Mar, 2024',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ia-negocios',
    title: 'IA para Pequenos Negócios',
    excerpt: 'Descubra como a automação pode reduzir custos na sua agência digital em Niterói.',
    date: '10 Mar, 2024',
    category: 'Inteligência Artificial',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'inteligencia-artificial-negocios',
    title: 'Inteligência artificial nos negócios: como usar agora e sair na frente da concorrência',
    excerpt: 'Saiba como aplicar inteligência artificial no seu negócio agora. Ferramentas acessíveis, resultados reais e por que esperar está custando clientes para sua empresa.',
    date: '10 Mar, 2026',
    category: 'Inteligência Artificial',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'marketing-digital-com-inteligencia-artificial-niteroi',
    title: 'Marketing Digital com Inteligência Artificial em Niterói: o que mudou para sua empresa em 2025',
    excerpt: 'Saiba como clínicas, advogados e restaurantes em Niterói estão usando IA para atrair mais clientes. Estratégias práticas da Cout Solutions.',
    date: '03 Abr, 2026',
    category: 'Inteligência Artificial',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'por-que-meu-site-nao-aparece-no-google',
    title: 'Por que seu site não aparece no Google? Os 5 motivos mais comuns (e como resolver cada um)',
    excerpt: 'Seu site existe mas ninguém te acha no Google? Veja os 5 motivos mais comuns e o que fazer para mudar isso sem precisar refazer tudo.',
    date: '03 Abr, 2026',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Insights() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-black text-slate-900 md:text-6xl dark:text-white">Insights & Estratégias</h1>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">O que há de mais novo em tecnologia e marketing digital.</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} to={`/article/${post.id}`} className="group flex flex-col gap-4">
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <img
                src={post.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'}
                alt={post.title}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> {post.category}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.date}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white dark:group-hover:text-[#fd3661]">{post.title}</h2>
            <p className="text-slate-500 dark:text-slate-400">{post.excerpt}</p>
            <div className="mt-2 flex items-center gap-2 text-sm font-bold text-[#fd3661]">
              Ler Artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
