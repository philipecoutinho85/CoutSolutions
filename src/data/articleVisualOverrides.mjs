const SALES_GROWTH_COVER = 'https://images.unsplash.com/photo-1758599543152-a73184816eba?auto=format&fit=crop&fm=jpg&q=88&w=1600';

const SALES_GROWTH_SECTION_IMAGES = {
  'Antes de buscar mais tráfego, descubra onde a venda está sendo perdida': {
    image: 'https://images.unsplash.com/photo-1758518727929-4506fc031e1c?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Equipe executiva reunida para revisar documentos, indicadores e decisões comerciais'
  },
  'O site precisa transformar intenção em próximo passo': {
    image: 'https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Equipe reunida em sala de conferência analisando dados e etapas do processo comercial'
  },
  'Nutrição de leads: nem todo bom contato está pronto para comprar hoje': {
    image: 'https://images.unsplash.com/photo-1758518727077-ffb66ffccced?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Profissionais conduzindo uma conversa consultiva para amadurecer uma oportunidade comercial'
  },
  'Mensuração: conecte marketing ao resultado comercial': {
    image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Equipe trabalhando em ambiente corporativo com tecnologia e análise de desempenho'
  }
};

const ARTICLE_VISUAL_OVERRIDES = {
  'como-medir-site-gera-oportunidades': {
    image: 'https://images.unsplash.com/photo-1781246435700-afec19012b45?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Notebook exibindo gráficos e indicadores de desempenho em uma mesa de trabalho iluminada pela luz natural'
  },
  'como-qualificar-leads': {
    image: 'https://images.pexels.com/photos/36766672/pexels-photo-36766672/free-photo-of-businessman-working-on-laptop-in-office-setting.jpeg?auto=compress&dpr=1&h=750&w=1260',
    imageAlt: 'Homem de roupa social em um escritório, sentado diante do notebook e falando ao celular durante uma conversa de qualificação de lead'
  },
  'como-vender-mais': {
    image: SALES_GROWTH_COVER,
    imageAlt: 'Profissionais concluindo um acordo comercial com um aperto de mãos diante de um edifício corporativo'
  },
  'marca-dagua-claude-anthropic': {
    image: '/images/articles/marca-dagua-claude-anthropic-cout-solutions.svg',
    imageAlt: 'Arte editorial escura com notebook, documento do Claude, lupa, selo de marca d’água e painel de proveniência digital'
  }
};

export function applyArticleVisualOverride(article) {
  if (!article) return article;

  const override = ARTICLE_VISUAL_OVERRIDES[article.slug];
  const baseArticle = override ? { ...article, ...override } : article;

  if (article.slug !== 'como-vender-mais') return baseArticle;

  return {
    ...baseArticle,
    sections: baseArticle.sections.map((section) => {
      const visual = SALES_GROWTH_SECTION_IMAGES[section.title];
      return visual ? { ...section, ...visual } : section;
    })
  };
}

export function applyArticleVisualOverrides(articles) {
  return articles.map(applyArticleVisualOverride);
}
