import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, Share2 } from 'lucide-react';

const articles = {
  'seo-futuro': {
    title: 'O Futuro do SEO em Niterói',
    content: `
      <p>A agência digital de hoje precisa entender que o SEO local é a chave para o sucesso em Niterói. Com o aumento das buscas "perto de mim", estar otimizado para a região é fundamental.</p>
      <p>Nossa agência digital em Niterói utiliza técnicas avançadas para garantir que sua empresa seja encontrada por quem realmente importa. O SEO orgânico não é apenas sobre palavras-chave, mas sobre autoridade local.</p>
      <p>Como uma agência digital focada em resultados, a Cout Solutions entende as nuances do mercado de Niterói e como posicionar sua marca no topo.</p>
    `,
    date: '15 Mar, 2024',
    category: 'SEO'
  },
  'ia-negocios': {
    title: 'IA para Pequenos Negócios',
    content: `
      <p>A inteligência artificial não é apenas para gigantes. Como uma agência digital em Niterói, ajudamos pequenos negócios a implementar automações que economizam tempo e dinheiro.</p>
      <p>A agência digital Cout Solutions é pioneira no uso de IA para otimização de processos locais. Desde chatbots até análise preditiva de vendas, a IA está transformando o mercado de Niterói.</p>
      <p>Nossa agência digital em Niterói oferece consultoria especializada para integrar essas tecnologias ao seu dia a dia.</p>
    `,
    date: '10 Mar, 2024',
    category: 'Inteligência Artificial'
  },
  'marketing-performance': {
    title: 'Marketing de Performance',
    content: `
      <p>Resultados reais exigem tráfego qualificado. Nossa agência digital em Niterói foca em métricas que importam: leads e vendas.</p>
      <p>Como uma agência digital focada em dados, otimizamos cada centavo investido para garantir o ROI. O mercado de Niterói é competitivo, e o marketing de performance é o que separa os líderes dos seguidores.</p>
      <p>Confie na agência digital em Niterói que entrega números, não apenas promessas.</p>
    `,
    date: '05 Mar, 2024',
    category: 'Marketing'
  }
};

export default function Article() {
  const { id } = useParams();
  const article = articles[id as keyof typeof articles];

  if (!article) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Artigo não encontrado</h1>
        <Link to="/insights" className="text-[#fd3661] hover:underline">Voltar para Insights</Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
      <Link to="/insights" className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">
        <ArrowLeft className="h-4 w-4" /> Voltar para Insights
      </Link>

      <div className="mb-12 flex flex-col gap-6">
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> {article.category}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.date}</span>
        </div>
        <h1 className="text-4xl font-black leading-tight text-slate-900 md:text-6xl dark:text-white">{article.title}</h1>
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800"></div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900 dark:text-white">Equipe Cout Solutions</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Especialistas em Niterói</span>
          </div>
          <button className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-[#fd3661] hover:text-white transition-colors dark:bg-slate-800 dark:text-slate-300">
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="aspect-video overflow-hidden rounded-3xl bg-slate-100 mb-12 dark:bg-slate-800">
        <img 
          src={`https://picsum.photos/seed/${id}/1200/675`} 
          alt={article.title}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-a:text-[#fd3661] dark:prose-invert" dangerouslySetInnerHTML={{ __html: article.content }} />
    </article>
  );
}
