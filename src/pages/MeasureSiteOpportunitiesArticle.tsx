import EditorialArticlePage, { type EditorialArticle } from '../components/EditorialArticlePage';
import { editorialArticles } from '../data/editorialArticles.mjs';
import { applyArticleVisualOverride } from '../data/articleVisualOverrides.mjs';

const article = applyArticleVisualOverride(
  editorialArticles['como-medir-site-gera-oportunidades']
) as EditorialArticle;

export default function MeasureSiteOpportunitiesArticle() {
  return <EditorialArticlePage article={article} />;
}
