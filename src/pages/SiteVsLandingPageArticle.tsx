import EditorialArticlePage, { type EditorialArticle } from '../components/EditorialArticlePage';
import { editorialArticles } from '../data/editorialArticles.mjs';
import { applyArticleVisualOverride } from '../data/articleVisualOverrides.mjs';

const article = applyArticleVisualOverride(
  editorialArticles['site-institucional-ou-landing-page']
) as EditorialArticle;

export default function SiteVsLandingPageArticle() {
  return <EditorialArticlePage article={article} />;
}
