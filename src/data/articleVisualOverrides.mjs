const ARTICLE_VISUAL_OVERRIDES = {
  'como-medir-site-gera-oportunidades': {
    image: 'https://raw.githubusercontent.com/philipecoutinho85/CoutSolutions/f543c3a467cb4124fcb2be347e8db2f54ecf5370/public/images/articles/art-01-medicao-oportunidades.webp',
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
