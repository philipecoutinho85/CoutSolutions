const ARTICLE_VISUAL_OVERRIDES = {
  'como-medir-site-gera-oportunidades': {
    image: 'https://images.unsplash.com/photo-1781246435700-afec19012b45?auto=format&fit=crop&fm=jpg&q=82&w=1600',
    imageAlt: 'Notebook exibindo gráficos e indicadores de desempenho em uma mesa de trabalho iluminada pela luz natural'
  },
  'como-qualificar-leads': {
    image: 'https://www.coutsolutions.com.br/images/articles/como-qualificar-leads-capa.jpg?v=20260806-2',
    imageAlt: 'Profissional de roupa social sentado em um escritório diante do notebook enquanto fala ao celular durante a qualificação de um lead'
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
