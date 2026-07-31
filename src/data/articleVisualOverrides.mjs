const ARTICLE_VISUAL_OVERRIDES = {
  'como-medir-site-gera-oportunidades': {
    image: '/images/articles/art-01-medicao-oportunidades.webp',
    imageAlt: 'Profissional analisando em um notebook um painel de métricas, funil de conversão e origem de oportunidades comerciais'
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
