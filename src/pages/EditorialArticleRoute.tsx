import { Navigate, useParams } from 'react-router-dom';
import EditorialArticlePage from '../components/EditorialArticlePage';
import type { EditorialArticle } from '../components/EditorialArticlePage';
import { getEditorialArticle } from '../data/editorialArticles.mjs';
import { leadQualificationArticle } from '../data/leadQualificationArticle.mjs';
import { enhanceLeadQualificationArticle } from '../data/leadQualificationEnhancements.mjs';
import { applyArticleVisualOverride } from '../data/articleVisualOverrides.mjs';

export default function EditorialArticleRoute() {
  const { id = '' } = useParams();
  const sourceArticle = id === leadQualificationArticle.slug
    ? enhanceLeadQualificationArticle(leadQualificationArticle)
    : getEditorialArticle(id);
  const article = applyArticleVisualOverride(sourceArticle) as EditorialArticle | null;

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return <EditorialArticlePage article={article} />;
}
