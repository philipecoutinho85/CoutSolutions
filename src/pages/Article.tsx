import { useEffect } from 'react';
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
    category: 'SEO',
    image: undefined,
    metaTitle: undefined,
    metaDescription: undefined
  },
  'ia-negocios': {
    title: 'IA para Pequenos Negócios',
    content: `
      <p>A inteligência artificial não é apenas para gigantes. Como uma agência digital em Niterói, ajudamos pequenos negócios a implementar automações que economizam tempo e dinheiro.</p>
      <p>A agência digital Cout Solutions é pioneira no uso de IA para otimização de processos locais. Desde chatbots até análise preditiva de vendas, a IA está transformando o mercado de Niterói.</p>
      <p>Nossa agência digital em Niterói oferece consultoria especializada para integrar essas tecnologias ao seu dia a dia.</p>
    `,
    date: '10 Mar, 2024',
    category: 'Inteligência Artificial',
    image: undefined,
    metaTitle: undefined,
    metaDescription: undefined
  },
  'inteligencia-artificial-negocios': {
    title: 'Inteligência artificial nos negócios: como usar agora e sair na frente da concorrência',
    content: `
      <p>Se existe um assunto que dominou o mundo dos negócios nos últimos dois anos, é a inteligência artificial. Mas boa parte da conversa ainda gira em torno de expectativas exageradas ou medos igualmente exagerados. A realidade é mais simples, mais acessível e cheia de oportunidade para quem decide agir.</p>
      <p>Em 2025, a inteligência artificial deixou de ser promessa de futuro e se tornou ferramenta de presente. Empresas que adotaram IA de forma estratégica estão colhendo vantagem competitiva real. As que esperaram estão correndo para recuperar o terreno perdido.</p>
      <h2>O que realmente mudou</h2>
      <p>A grande virada não foi tecnológica. Foi cultural. A discussão passou de "a IA vai substituir empregos?" para "como usar IA para fazer mais com o que já temos?". Essa mudança transformou a forma como negócios de todos os tamanhos adotam a tecnologia.</p>
      <p>Três movimentos merecem atenção. O primeiro é a democratização das ferramentas: plataformas que custavam dezenas de milhares de reais por ano hoje são acessíveis por algumas centenas mensais. O segundo é a integração nativa nos sistemas existentes, o que reduziu drasticamente a barreira de adoção. O terceiro é a personalização em escala, cada cliente recebe comunicação relevante no momento certo sem intervenção manual.</p>
      <h2>Onde a IA está gerando mais resultado</h2>
      <p>Marketing e vendas são as áreas de maior impacto imediato. Campanhas de anúncios otimizadas por IA performam em média 40% melhor do que campanhas geridas manualmente. O motivo é direto: a IA processa volumes de dados que nenhuma pessoa conseguiria analisar em tempo real e toma decisões de otimização a cada hora.</p>
      <p>Atendimento ao cliente é a segunda área de maior transformação. Assistentes virtuais treinados para o negócio resolvem entre 60% e 80% das demandas sem intervenção humana, disponíveis 24 horas por dia com tempo de resposta de segundos.</p>
      <p>Produção de conteúdo é a terceira. Times de marketing que antes publicavam 4 artigos por mês agora publicam 16. O volume aumentou sem que o custo acompanhasse.</p>
      <h2>O que sua empresa deve fazer agora</h2>
      <p>A armadilha mais comum é tentar implementar IA em tudo de uma vez. O caminho certo é identificar onde está o maior gargalo de eficiência e resolver esse problema primeiro.</p>
      <p>Se o problema é captação de leads, comece pelos anúncios inteligentes. Se é atendimento, comece pelo chatbot. Se é conteúdo, comece pelas ferramentas de geração e revisão de texto. Uma vitória concreta em uma área cria o aprendizado e a confiança para expandir.</p>
      <p>O que não é mais opção é continuar esperando. As empresas que dominam IA hoje têm entre 12 e 18 meses de vantagem sobre as que ainda estão avaliando. Esse gap só aumenta com o tempo.</p>
    `,
    date: '10 Mar, 2026',
    category: 'Inteligência Artificial',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    metaTitle: 'Inteligência artificial nos negócios: guia prático para empresas em 2025',
    metaDescription: 'Saiba como aplicar inteligência artificial no seu negócio agora. Ferramentas acessíveis, resultados reais e por que esperar está custando clientes para sua empresa.'
  }
};

export default function Article() {
  const { id } = useParams();
  const article = articles[id as keyof typeof articles];

  useEffect(() => {
    if (article) {
      document.title = article.metaTitle || `${article.title} | Cout Solutions`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', article.metaDescription || article.title);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = article.metaDescription || article.title;
        document.head.appendChild(meta);
      }
    }
  }, [article]);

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
          src={article.image || `https://picsum.photos/seed/${id}/1200/675`} 
          alt={article.title}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-a:text-[#fd3661] dark:prose-invert" dangerouslySetInnerHTML={{ __html: article.content }} />
    </article>
  );
}
