import { useEffect } from 'react';
import { ArrowRight, ExternalLink, RefreshCw } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { createJsonLdScript } from '../lib/seoMeta';

type ArticleEnhancement = {
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image: string;
  category: string;
  keywords: string[];
  internalLinks: Array<{ label: string; path: string; description: string }>;
  references: Array<{ label: string; url: string }>;
};

const articleEnhancements: Record<string, ArticleEnhancement> = {
  'futuro-do-seo-em-niteroi': {
    title: 'O Futuro do SEO em Niterói: como as buscas locais estão mudando (e o que fazer agora)',
    description: 'As buscas locais estão mudando em Niterói. Veja como o SEO evoluiu e o que fazer para ampliar a presença da empresa no Google.',
    datePublished: '2026-03-15',
    dateModified: '2026-07-30',
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1200&q=80',
    category: 'SEO local',
    keywords: ['SEO em Niterói', 'SEO local', 'Google Business Profile', 'Search Console', 'Marketing digital em Niterói'],
    internalLinks: [
      { label: 'SEO em Niterói para empresas', path: '/seo-em-niteroi', description: 'Página comercial dedicada à presença orgânica e às buscas locais.' },
      { label: 'Serviço de SEO e presença no Google', path: '/servicos/seo', description: 'Conheça a estrutura técnica, editorial e comercial do serviço.' },
      { label: 'Agência de marketing em Niterói', path: '/agencia-de-marketing-em-niteroi', description: 'Entenda como site, busca, mídia e automação são conectados.' },
      { label: 'Como escolher uma agência em Niterói', path: '/insights/como-escolher-agencia-de-marketing-em-niteroi', description: 'Critérios objetivos para avaliar estratégia, execução e mensuração.' }
    ],
    references: [
      { label: 'Google Search Central — Guia de SEO para iniciantes', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br' },
      { label: 'Google Search Console — Relatório de desempenho', url: 'https://support.google.com/webmasters/answer/7576553?hl=pt-BR' },
      { label: 'Google Business Profile — Diretrizes para representar empresas', url: 'https://support.google.com/business/answer/3038177?hl=pt-BR' }
    ]
  },
  'ia-para-pequenos-negocios': {
    title: 'IA para Pequenos Negócios: como a automação inteligente está reduzindo custos e atraindo mais clientes',
    description: 'Veja como pequenas empresas podem aplicar inteligência artificial e automação em atendimento, conteúdo, dados e processos com revisão humana.',
    datePublished: '2026-03-12',
    dateModified: '2026-07-30',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    category: 'Inteligência artificial',
    keywords: ['IA para pequenos negócios', 'Automação com IA', 'Atendimento automatizado', 'Qualificação de leads', 'Inteligência artificial para empresas'],
    internalLinks: [
      { label: 'Automação com inteligência artificial', path: '/servicos/automacao-com-ia', description: 'Aplicações de IA conectadas a processos, atendimento e integrações.' },
      { label: 'Inteligência artificial nos negócios', path: '/insights/inteligencia-artificial-nos-negocios', description: 'Como começar por um problema mensurável e evoluir com método.' },
      { label: 'Como medir oportunidades geradas pelo site', path: '/insights/como-medir-site-gera-oportunidades', description: 'Separe cliques, contatos confirmados, qualificação e resultado comercial.' },
      { label: 'Case de rastreamento da origem dos leads', path: '/cases/funil-digital-rastreamento-origem', description: 'Arquitetura para preservar origem e encaminhar contatos corretamente.' }
    ],
    references: [
      { label: 'NIST — AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { label: 'OECD — Princípios para inteligência artificial', url: 'https://oecd.ai/en/ai-principles' },
      { label: 'Google Analytics — Eventos recomendados para geração de leads', url: 'https://support.google.com/analytics/answer/9267735?hl=pt-BR' }
    ]
  },
  'inteligencia-artificial-nos-negocios': {
    title: 'Inteligência Artificial nos Negócios: como usar agora e sair na frente da concorrência em Niterói',
    description: 'Entenda como aplicar inteligência artificial em marketing, atendimento, análise e processos empresariais sem automatizar problemas mal definidos.',
    datePublished: '2026-03-10',
    dateModified: '2026-07-30',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    category: 'Inteligência artificial',
    keywords: ['Inteligência artificial nos negócios', 'Automação empresarial', 'IA em marketing', 'IA em Niterói', 'Processos com inteligência artificial'],
    internalLinks: [
      { label: 'Automação com IA para empresas', path: '/servicos/automacao-com-ia', description: 'Mapeamento de processos, integrações, controle e revisão humana.' },
      { label: 'IA para pequenos negócios', path: '/insights/ia-para-pequenos-negocios', description: 'Aplicações acessíveis para rotinas de atendimento, conteúdo e análise.' },
      { label: 'Criação de sites profissionais', path: '/servicos/criacao-de-sites', description: 'Sites preparados para comunicar valor, medir ações e integrar ferramentas.' },
      { label: 'SEO e presença no Google', path: '/servicos/seo', description: 'Estrutura para transformar conteúdo e intenção de busca em oportunidade.' }
    ],
    references: [
      { label: 'NIST — AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { label: 'OECD — Inteligência artificial', url: 'https://www.oecd.org/en/topics/artificial-intelligence.html' },
      { label: 'Google Search Central — Recursos de IA e seu site', url: 'https://developers.google.com/search/docs/appearance/ai-features?hl=pt-br' }
    ]
  }
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}

export default function LegacyArticleEnhancements() {
  const location = useLocation();
  const slug = location.pathname.startsWith('/insights/') ? location.pathname.replace('/insights/', '') : '';
  const article = articleEnhancements[slug];

  useEffect(() => {
    if (!article || !slug) return;

    const canonicalUrl = `https://www.coutsolutions.com.br/insights/${slug}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${canonicalUrl}#article`,
          headline: article.title,
          description: article.description,
          image: article.image,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          articleSection: article.category,
          keywords: article.keywords,
          inLanguage: 'pt-BR',
          isAccessibleForFree: true,
          author: {
            '@type': 'Person',
            '@id': 'https://www.coutsolutions.com.br/#philipe-coutinho',
            name: 'Philipe Coutinho',
            url: 'https://www.coutsolutions.com.br/autor/philipe-coutinho'
          },
          publisher: {
            '@type': 'Organization',
            '@id': 'https://www.coutsolutions.com.br/#organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/'
          },
          citation: article.references.map((reference) => reference.url),
          mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: article.title,
          description: article.description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://www.coutsolutions.com.br/insights' },
            { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
          ]
        }
      ]
    };

    return createJsonLdScript(`json-ld-legacy-article-${slug}`, schema);
  }, [article, slug]);

  if (!article) return null;

  return (
    <aside className="mx-auto w-full max-w-4xl px-6 pb-24 lg:px-10" aria-label="Recursos complementares do artigo">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
          <RefreshCw className="h-4 w-4 text-[#fd3661]" />
          <span>Revisão editorial</span>
          <span aria-hidden="true">•</span>
          <time dateTime={article.dateModified}>Atualizado em {formatDate(article.dateModified)}</time>
          <span aria-hidden="true">•</span>
          <Link to="/autor/philipe-coutinho" className="transition-colors hover:text-[#fd3661]">Por Philipe Coutinho</Link>
        </div>

        <h2 className="mt-6 text-2xl font-bold tracking-[-0.03em] text-slate-950">Continue aprofundando o tema</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {article.internalLinks.map((link) => (
            <Link key={link.path} to={link.path} className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#fd3661]/40 hover:shadow-lg">
              <span className="flex items-center justify-between gap-3 font-bold text-slate-950 group-hover:text-[#fd3661]">
                {link.label}
                <ArrowRight className="h-4 w-4 flex-shrink-0" />
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-slate-600">{link.description}</span>
            </Link>
          ))}
        </div>

        <div className="mt-9 border-t border-slate-200 pt-7">
          <h2 className="text-xl font-bold text-slate-950">Fontes externas e documentação oficial</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Referências para aprofundamento técnico. Os links externos não comprovam resultados particulares da Cout Solutions.</p>
          <ul className="mt-5 space-y-3">
            {article.references.map((reference) => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noopener noreferrer external" className="group inline-flex items-start gap-2 font-semibold leading-relaxed text-slate-800 hover:text-[#fd3661]">
                  <ExternalLink className="mt-1 h-4 w-4 flex-shrink-0" />
                  <span>{reference.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
