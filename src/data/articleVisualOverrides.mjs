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
    image: '/images/articles/como-vender-mais-capa-final.jpg',
    imageAlt: 'Profissional assinando um acordo comercial em reunião corporativa, representando a conclusão de uma venda'
  }
};

export function applyArticleVisualOverride(article) {
  if (!article) return article;

  const override = ARTICLE_VISUAL_OVERRIDES[article.slug];
  return override ? { ...article, ...override } : article;
}

export function applyArticleVisualOverrides(articles) {
  return articles.map(applyArticleVisualOverride);
}
